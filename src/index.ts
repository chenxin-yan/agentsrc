// Keep explicit resource management available across supported Node versions.
import "core-js/actual/async-disposable-stack/index.js";
import { execute } from "crustjs";

import { createApp } from "#cli.ts";
import { Ui } from "#ui.ts";

const app = createApp(process.argv.slice(2));

await Ui.withLedger(async () => {
  const code = await execute(app);
  Ui.finishChanges(code === 0 ? undefined : "Command failed.");
});
