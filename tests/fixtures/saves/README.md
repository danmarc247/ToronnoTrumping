# Historical save samples

Keep these JSON files unchanged as regression inputs. They contain synthetic progress written by each build's own GameStore.saveToStorage, without player data. Build 121 predates build stamps. Its filename identifies the writer.

| Build | Git revision | Scenario |
| --- | --- | --- |
| 121 | 314c16a | Night before schema stamping |
| 122 | a4a1f88 | First stamped night save |
| 125 | 7c3cbc7 | Last pre-animation night save |
| 217 | 5a37f63 | Post-ending daylight |

Before changing the save format, add a sample from the outgoing build with representative progress and register its revision here. Extend saveCompatibility.test.ts to verify the new fields after primary and slot round trips. Never regenerate older samples with a newer serializer.
