import bpy
import bmesh
import os
import sys
import math
from mathutils import Vector

def parse_args():
    argv = sys.argv
    if "--" in argv:
        argv = argv[argv.index("--") + 1:]
    else:
        argv = []
    args = {}
    i = 0
    while i < len(argv):
        if argv[i].startswith("--") and i + 1 < len(argv):
            args[argv[i][2:]] = argv[i + 1]
            i += 2
        else:
            i += 1
    return args

def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def remove_non_render_junk():
    for obj in list(bpy.data.objects):
        if obj.type in {"CAMERA", "LIGHT", "SPEAKER", "LIGHT_PROBE"}:
            bpy.data.objects.remove(obj, do_unlink=True)

def count_mesh_tris(objs):
    depsgraph = bpy.context.evaluated_depsgraph_get()
    total = 0
    for obj in objs:
        if obj.type != "MESH":
            continue
        eval_obj = obj.evaluated_get(depsgraph)
        mesh = eval_obj.to_mesh()
        try:
            mesh.calc_loop_triangles()
            total += len(mesh.loop_triangles)
        finally:
            eval_obj.to_mesh_clear()
    return total

def downscale_images(max_tex, search_dir=None):
    # Try resolving missing image paths from search_dir if provided
    if search_dir and os.path.isdir(search_dir):
        files_map = {}
        for root, _, files in os.walk(search_dir):
            for f in files:
                files_map[f.lower()] = os.path.join(root, f)
        for img in bpy.data.images:
            if img.source != 'FILE':
                continue
            abs_p = bpy.path.abspath(img.filepath) if img.filepath else ""
            if not abs_p or not os.path.isfile(abs_p):
                base = os.path.basename(abs_p.replace("\\", "/")).lower()
                if base in files_map:
                    img.filepath = files_map[base]
                    try:
                        img.reload()
                    except Exception:
                        pass

    resized = 0
    for img in bpy.data.images:
        if img.name == "Render Result" or img.name == "Viewer Node":
            continue
        try:
            w, h = img.size[0], img.size[1]
        except Exception:
            continue
        if w <= 0 or h <= 0:
            continue
        if max(w, h) > max_tex:
            scale = max_tex / float(max(w, h))
            nw = max(32, int(round(w * scale)))
            nh = max(32, int(round(h * scale)))
            try:
                img.scale(nw, nh)
                img.pack()
                resized += 1
            except Exception as e:
                print(f"  [warn] could not resize {img.name}: {e}")
        else:
            try:
                if not img.packed_file and img.filepath and os.path.isfile(bpy.path.abspath(img.filepath)):
                    img.pack()
            except Exception:
                pass
    return resized

def _apply_evaluated_modifiers(mesh_objs):
    """Bake active modifiers (including AutoDecimate and Geometry Nodes) onto mesh data."""
    depsgraph = bpy.context.evaluated_depsgraph_get()
    for obj in mesh_objs:
        if obj.type != "MESH" or not obj.data or not obj.modifiers:
            continue
        if obj.data.users > 1:
            obj.data = obj.data.copy()
        has_armature = any(m.type == "ARMATURE" for m in obj.modifiers)
        if has_armature or obj.data.shape_keys:
            # Preserve armature deformation / shape keys; only apply AutoDecimate* modifiers
            try:
                bpy.context.view_layer.objects.active = obj
                for mod in list(obj.modifiers):
                    if mod.name.startswith("AutoDecimate") or mod.name.startswith("AutoPlanar"):
                        bpy.ops.object.modifier_apply(modifier=mod.name)
            except Exception as e:
                print(f"  [warn] modifier apply skipped on {obj.name}: {e}")
            continue
        try:
            eval_obj = obj.evaluated_get(depsgraph)
            new_mesh = bpy.data.meshes.new_from_object(
                eval_obj, preserve_all_data_layers=True, depsgraph=depsgraph
            )
            old_mesh = obj.data
            obj.modifiers.clear()
            obj.data = new_mesh
            if old_mesh.users == 0:
                bpy.data.meshes.remove(old_mesh)
        except Exception as e:
            print(f"  [warn] evaluated bake failed on {obj.name}: {e}")


def _clean_mesh_topology(mesh_objs, merge_dist=0.0005, dissolve_dist=0.0001, scale_mult=0.0):
    """Weld close/duplicate vertices, dissolve degenerate geometry, and strip wire edges/loose verts."""
    for obj in mesh_objs:
        if obj.type != "MESH" or not obj.data or obj.data.shape_keys:
            continue
        if obj.data.users > 1:
            obj.data = obj.data.copy()
        dist = merge_dist
        if scale_mult > 0.0 and obj.data.vertices:
            xs = [v.co.x for v in obj.data.vertices]
            ys = [v.co.y for v in obj.data.vertices]
            zs = [v.co.z for v in obj.data.vertices]
            max_dim = max(max(xs) - min(xs), max(ys) - min(ys), max(zs) - min(zs), 1e-4)
            dist = max(merge_dist, max_dim * scale_mult)
        bm = bmesh.new()
        try:
            bm.from_mesh(obj.data)
            bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=dist)
            bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=max(dissolve_dist, dist * 0.2))
            wire_edges = [e for e in bm.edges if e.is_wire]
            if wire_edges:
                bmesh.ops.delete(bm, geom=wire_edges, context='EDGES')
            loose_verts = [v for v in bm.verts if not v.link_faces]
            if loose_verts:
                bmesh.ops.delete(bm, geom=loose_verts, context='VERTS')
            bm.to_mesh(obj.data)
            obj.data.validate(verbose=False)
            obj.data.update()
        except Exception as e:
            print(f"  [warn] topology clean failed on {obj.name}: {e}")
        finally:
            bm.free()


def _add_collapse_pass(mesh_objs, target_tris, current_tris, min_polys, mod_name, min_ratio=0.005):
    ratio = max(min_ratio, min(0.95, float(target_tris) / float(max(1, current_tris))))
    for obj in mesh_objs:
        if obj.type != "MESH" or not obj.data:
            continue
        if len(obj.data.polygons) < min_polys:
            continue
        try:
            mod = obj.modifiers.new(name=mod_name, type="DECIMATE")
            mod.decimate_type = 'COLLAPSE'
            mod.ratio = ratio
            mod.use_collapse_triangulate = True
        except Exception as e:
            print(f"  [warn] decimate failed on {obj.name}: {e}")
    return ratio


def decimate_if_high_poly(mesh_objs, max_tris):
    before = count_mesh_tris(mesh_objs)
    if before <= max_tris or before == 0:
        print(f"  [poly] {before} tris <= budget {max_tris} -> ALREADY LOW POLY, keeping untouched!")
        return before, before

    ratio = _add_collapse_pass(mesh_objs, max_tris, before, min_polys=120, mod_name="AutoDecimate", min_ratio=0.001)
    print(f"  [poly] HIGH POLY detected: {before} tris > budget {max_tris} -> pass 1 ratio {ratio:.4f}")

    after = count_mesh_tris(mesh_objs)

    # Pass 2: for ultra-high-poly meshes (> 50k tris after pass 1), weld/clean & run second collapse pass
    if after > 50000:
        print(f"  [poly] Ultra-high-poly after pass 1 ({after} tris > 50,000) -> cleaning & running pass 2")
        _apply_evaluated_modifiers(mesh_objs)
        _clean_mesh_topology(mesh_objs, merge_dist=0.0005, dissolve_dist=0.0001)
        after_clean = count_mesh_tris(mesh_objs)
        if after_clean > max_tris:
            ratio2 = _add_collapse_pass(
                mesh_objs, max_tris, after_clean, min_polys=60, mod_name="AutoDecimate2", min_ratio=0.005
            )
            print(f"  [poly] Pass 2 ratio {ratio2:.4f} from {after_clean} tris")
        after = count_mesh_tris(mesh_objs)

        # Follow-up collapse pass if pass 2 still stalled above budget (e.g. wire/split-edge cleanup unlocked more collapses)
        if after > max(int(max_tris * 1.25), 15000):
            _apply_evaluated_modifiers(mesh_objs)
            _clean_mesh_topology(mesh_objs, merge_dist=0.0005, dissolve_dist=0.0001)
            after_clean2 = count_mesh_tris(mesh_objs)
            if after_clean2 > max_tris:
                ratio3 = _add_collapse_pass(
                    mesh_objs, max_tris, after_clean2, min_polys=60, mod_name="AutoDecimate3", min_ratio=0.01
                )
                print(f"  [poly] Pass 3 collapse ratio {ratio3:.4f} from {after_clean2} tris")
            after = count_mesh_tris(mesh_objs)

        # Fallback for extreme high-genus filigree meshes where manifold collapse hits a topological floor
        if after > max(int(max_tris * 1.4), 25000):
            print(f"  [poly] Topological floor detected ({after} tris) -> progressive filigree weld + planar/collapse")
            _apply_evaluated_modifiers(mesh_objs)
            for step_mult in (0.005, 0.010, 0.015):
                _clean_mesh_topology(mesh_objs, merge_dist=0.0005, dissolve_dist=0.0001, scale_mult=step_mult)
                cur = count_mesh_tris(mesh_objs)
                print(f"  [poly] Filigree weld mult={step_mult:.3f} -> {cur} tris")
                if cur <= int(max_tris * 1.35):
                    break
            cur = count_mesh_tris(mesh_objs)
            if cur > max_tris:
                for obj in mesh_objs:
                    if obj.type != "MESH" or not obj.data or len(obj.data.polygons) < 60:
                        continue
                    try:
                        mp = obj.modifiers.new(name="AutoPlanar", type="DECIMATE")
                        mp.decimate_type = 'DISSOLVE'
                        mp.angle_limit = math.radians(8.0)
                    except Exception:
                        pass
                _add_collapse_pass(
                    mesh_objs, max_tris, cur, min_polys=60, mod_name="AutoDecimateFinal", min_ratio=0.05
                )
            after = count_mesh_tris(mesh_objs)

    print(f"  [poly] Result: {before} -> {after} tris")
    return before, after

def center_and_ground(objs):
    # Only recenter/ground static (un-rigged) groups; leave rigged armatures' origin intact
    has_armature = any(o.type == "ARMATURE" for o in objs)
    if has_armature:
        return
    min_v = Vector((1e9, 1e9, 1e9))
    max_v = Vector((-1e9, -1e9, -1e9))
    found = False
    for obj in objs:
        if obj.type != "MESH":
            continue
        for corner in obj.bound_box:
            wc = obj.matrix_world @ Vector(corner)
            min_v.x = min(min_v.x, wc.x)
            min_v.y = min(min_v.y, wc.y)
            min_v.z = min(min_v.z, wc.z)
            max_v.x = max(max_v.x, wc.x)
            max_v.y = max(max_v.y, wc.y)
            max_v.z = max(max_v.z, wc.z)
            found = True
    if not found:
        return
    cx = (min_v.x + max_v.x) * 0.5
    cy = (min_v.y + max_v.y) * 0.5
    cz = min_v.z
    # Move only top-level objects (those without parents in objs)
    obj_set = set(objs)
    for obj in objs:
        if obj.parent is None or obj.parent not in obj_set:
            obj.location.x -= cx
            obj.location.y -= cy
            obj.location.z -= cz

def export_glb(out_path, selected_only=False):
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    kwargs = {
        "filepath": out_path,
        "export_format": "GLB",
        "use_selection": selected_only,
        "export_apply": True,
        "export_materials": "EXPORT",
        "export_animations": True,
    }
    # Use JPEG textures for massive size savings when supported by this Blender version
    try:
        bpy.ops.export_scene.gltf(**kwargs, export_image_format="JPEG", export_jpeg_quality=78)
    except TypeError:
        try:
            bpy.ops.export_scene.gltf(**kwargs, export_image_format="AUTO")
        except TypeError:
            bpy.ops.export_scene.gltf(**kwargs)
    size_kb = os.path.getsize(out_path) / 1024.0
    print(f"  [export] Wrote {out_path} ({size_kb:.1f} KB)")

def load_input(inp):
    ext = os.path.splitext(inp)[1].lower()
    if ext == ".blend":
        bpy.ops.wm.open_mainfile(filepath=inp)
    elif ext in {".glb", ".gltf"}:
        clear_scene()
        bpy.ops.import_scene.gltf(filepath=inp)
    elif ext == ".fbx":
        clear_scene()
        bpy.ops.import_scene.fbx(filepath=inp)
    elif ext == ".obj":
        clear_scene()
        if hasattr(bpy.ops.wm, "obj_import"):
            bpy.ops.wm.obj_import(filepath=inp)
        else:
            bpy.ops.import_scene.obj(filepath=inp)
    else:
        raise ValueError(f"Unsupported format: {ext}")
    remove_non_render_junk()

def main():
    args = parse_args()
    inp = args["input"]
    out = args["output"]
    max_tris = int(args.get("max_tris", "5500"))
    max_tex = int(args.get("max_tex", "512"))
    split_prefix = args.get("split_prefix", "")
    max_splits = int(args.get("max_splits", "4"))

    print(f"=== Converting: {inp} ===")
    load_input(inp)
    resized = downscale_images(max_tex, search_dir=os.path.dirname(inp))
    print(f"  [tex] Downscaled {resized} oversized images to <= {max_tex}px")

    all_meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    print(f"  [scene] Found {len(all_meshes)} mesh objects")

    if split_prefix:
        # Split distinct building meshes/roots in multi-building FBX packs!
        roots = [o for o in bpy.data.objects if o.parent is None and (o.type == "MESH" or any(c.type == "MESH" for c in o.children_recursive))]
        if len(roots) == 1 and roots[0].type != "MESH":
            roots = [c for c in roots[0].children if c.type == "MESH" or any(gc.type == "MESH" for gc in c.children_recursive)]
        print(f"  [split] Found {len(roots)} distinct building sub-assets")
        for idx, r in enumerate(roots[:max_splits]):
            sub_objs = [r] + list(r.children_recursive)
            sub_meshes = [o for o in sub_objs if o.type == "MESH"]
            if not sub_meshes:
                continue
            decimate_if_high_poly(sub_meshes, max_tris)
            center_and_ground(sub_objs)
            bpy.ops.object.select_all(action='DESELECT')
            for o in sub_objs:
                o.select_set(True)
            out_file = os.path.join(out, f"{split_prefix}_{idx + 1}.glb")
            export_glb(out_file, selected_only=True)
    else:
        decimate_if_high_poly(all_meshes, max_tris)
        center_and_ground(list(bpy.data.objects))
        export_glb(out, selected_only=False)

if __name__ == "__main__":
    main()
