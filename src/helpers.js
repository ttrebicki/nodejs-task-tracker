export function now() {
  return new Date().toISOString();
}

export function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

// Returns true when exactly one ID was given. Otherwise prints an error.
export function expectSingleId(args, purpose) {
  if (args.length === 0) {
    fail(
      `No task ID provided. Please specify the ID of the task to ${purpose}.`,
    );
    return false;
  }
  if (args.length > 1) {
    fail("Too many arguments provided. Please provide only a single task ID.");
    return false;
  }
  return true;
}

const ID_PATTERN = /^\d+$/;

// Returns the matching task, or undefined after printing an error.
export function findTask(tasks, rawId) {
  if (!rawId) {
    fail("No task ID provided. Please specify the ID of the task.");
    return;
  }

  // The pattern allows digits only, so the value is always a whole number.
  // Zero is the one digit string that is not a valid ID.
  if (!ID_PATTERN.test(rawId) || Number(rawId) === 0) {
    fail(`Invalid task ID "${rawId}". Please provide a positive integer ID.`);
    return;
  }

  const id = Number(rawId);
  const task = tasks.find((t) => t.id === id);
  if (!task) fail(`Task with ID ${id} not found.`);
  return task;
}
