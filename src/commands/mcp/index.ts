import { defineCommand } from "crustjs";

import { createAddCommand } from "#commands/mcp/add.ts";
import { AuthCommand } from "#commands/mcp/auth.ts";
import { createInstallCommand } from "#commands/mcp/install.ts";
import { ListCommand } from "#commands/mcp/list.ts";
import { RemoveCommand } from "#commands/mcp/remove.ts";
import { UpdateCommand } from "#commands/mcp/update.ts";

export function createMcpCommand(argv: Array<string>) {
  // An empty tail still requests a local command when the caller supplied `--`.
  const hasSeparator = argv.includes("--");

  return defineCommand("mcp", { description: "Manage MCP servers" }, (command) =>
    command.add(
      createInstallCommand(hasSeparator),
      createAddCommand(hasSeparator),
      AuthCommand,
      UpdateCommand,
      ListCommand,
      RemoveCommand
    )
  );
}
