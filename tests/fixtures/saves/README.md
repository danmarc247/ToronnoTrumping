# Historical save samples

Keep these JSON files unchanged as regression inputs. They contain synthetic progress written by each build's own GameStore.saveToStorage, without player data. Build 121 predates build stamps. Its filename identifies the writer.

| Build | Git revision | Scenario |
| --- | --- | --- |
| 121 | 314c16a | Night before schema stamping |
| 122 | a4a1f88 | First stamped night save |
| 125 | 7c3cbc7 | Last pre-animation night save |
| 217 | 5a37f63 | Post-ending daylight |

From build 239 onward, npm postbuild archives a synthetic two-card save with world pickups via `scripts/archive-save.ts`. Track each new JSON file in Git. Its introducing commit identifies the writer. Use `git log --diff-filter=A -- tests/fixtures/saves/build-239.json` to look it up. Existing files are immutable. Test discovery is automatic. Keep separately authored migration cases outside this directory.

## Compatibility contract

- Extend serialized saves with optional fields. Default absent fields to the historical behavior. Preserve existing settings, field names, types, meanings, and stable content IDs.
- Preserve unknown fields through load, save, export, and slot operations. Keep presentation-only state out of saves.
- If an incompatible change is unavoidable, retain the original serialized payload before any write. Apply an explicit versioned migration to a copy, validate it, and test that loading twice does not apply the conversion twice.
- Run the historical fixtures through both primary storage and named slots. Add regression cases for each new default and any migration.
