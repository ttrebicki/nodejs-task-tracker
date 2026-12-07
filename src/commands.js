import { loadData, saveData } from "./storage.js";
import { now, fail, expectSingleId, findTask } from "./helpers.js";

const STATUSES = ["todo", "in-progress", "done"];

export async function listTasks(status) {
  if (status && !STATUSES.includes(status)) {
    return fail(
      `Invalid status "${status}". Allowed statuses are: ${STATUSES.join(", ")}`,
    );
  }

  const json = await loadData();
  const visible = status
    ? json.tasks.filter((task) => task.status === status)
    : json.tasks;

  if (visible.length === 0) {
    console.log("No tasks to display.");
    return;
  }
  visible.forEach((task) => {
    console.log(`- id: ${task.id}, [${task.status}] ${task.description}`);
  });
}

export async function addTask(args) {
  if (args.length === 0) {
    return fail(
      "No task description provided. Please specify a description for the task.",
    );
  }
  if (args.length > 1) {
    return fail(
      "Too many arguments provided. Please provide only a single task description.",
    );
  }

  const description = args[0].join(" ").trim();

  if (description === "") {
    return fail(
      "Task description cannot be empty. Please provide a valid description.",
    );
  }

  const json = await loadData();
  const id = json.nextId++;
  const timestamp = now();

  json.tasks.push({
    id,
    description,
    status: "todo",
    createdAt: timestamp,
    updatedAt: timestamp,
  });
  await saveData(json);
  console.log(`Task added successfully (ID: ${id})`);
}

export async function updateTask(args) {
  if (args.length < 2) {
    return fail(
      "Insufficient arguments provided. Please specify the task ID and the new description.",
    );
  }

  const description = args.slice(1).join(" ").trim();

  if (description === "") {
    return fail(
      "Task description cannot be empty. Please provide a valid description.",
    );
  }

  const json = await loadData();
  const task = findTask(json.tasks, args[0]);
  if (!task) return;

  task.description = description;
  task.updatedAt = now();
  await saveData(json);
  console.log(`Task with ID ${task.id} updated.`);
}

export async function deleteTask(args) {
  if (!expectSingleId(args, "remove")) return;

  const json = await loadData();
  const task = findTask(json.tasks, args[0]);
  if (!task) return;

  json.tasks.splice(json.tasks.indexOf(task), 1);
  await saveData(json);
  console.log(`Task with ID ${task.id} removed.`);
}

export async function markInProgress(args) {
  if (!expectSingleId(args, "mark as in progress")) return;

  const json = await loadData();
  const task = findTask(json.tasks, args[0]);
  if (!task) return;

  task.status = "in-progress";
  task.updatedAt = now();
  await saveData(json);
  console.log(`Task with ID ${task.id} marked as in progress.`);
}

export async function markDone(args) {
  if (!expectSingleId(args, "mark as done")) return;

  const json = await loadData();
  const task = findTask(json.tasks, args[0]);
  if (!task) return;

  task.status = "done";
  task.updatedAt = now();
  await saveData(json);
  console.log(`Task with ID ${task.id} marked as done.`);
}
