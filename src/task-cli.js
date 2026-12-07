#!/usr/bin/env node

import {
  listTasks,
  addTask,
  updateTask,
  deleteTask,
  markInProgress,
  markDone,
} from "./commands.js";
import { fail } from "./helpers.js";
import { UserError } from "./errors.js";

const USAGE =
  "Usage: task-cli <add|update|delete|list|mark-in-progress|mark-done> [arguments]";

async function main() {
  const [, , action, ...args] = process.argv;

  if (!action) return fail(USAGE);

  switch (action) {
    case "list":
      return listTasks(args[0]);
    case "add":
      return addTask(args);
    case "update":
      return updateTask(args);
    case "delete":
      return deleteTask(args);
    case "mark-in-progress":
      return markInProgress(args);
    case "mark-done":
      return markDone(args);
    default:
      return fail(`Invalid action "${action}". ${USAGE}`);
  }
}

try {
  await main();
} catch (error) {
  console.error(error instanceof UserError ? error.message : error);
  process.exitCode = 1;
}
