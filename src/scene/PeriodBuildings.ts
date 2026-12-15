import type {createArchitecture} from './GothicArchitecture';

// Late Victorian terraces, bay-and-gable houses and garment lofts. Reuse
// the townhouses' atlas so dawn and sightline fading work on the whole block.
export function buildPeriodLot(architecture: ReturnType<typeof createArchitecture>,
                               index: number, size: number, height: number) {
  const fronts = ['terrace', 'bay', 'works', 'terrace', 'attic', 'bay', 'hall'];
  const id = 'ward_' + fronts[index % fronts.length] + '_' + index;
  const building = architecture.build(id, size - .65, size - 1.8, height, 'south', false);
  // Allow for projecting bays, front steps and chimney caps in the collider.
  building.position.z = -.35;
  return building;
}
