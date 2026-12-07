# Task Tracker (Node.js)

**Project URL:** https://roadmap.sh/projects/task-tracker

Solution for the [Task Tracker project](https://roadmap.sh/projects/task-tracker) on [roadmap.sh](https://roadmap.sh/).

A command-line app to track what you need to do, what you are working on, and what you have finished. Tasks are stored in a JSON file in the current directory.

## What it should do

The CLI takes the action and its inputs as **positional arguments** and should:

1. Add, update and delete tasks.
2. Mark a task as **in progress** or **done**.
3. List all tasks.
4. List tasks that are **done**.
5. List tasks that are **not done** (`todo`).
6. List tasks that are **in progress**.

### Constraints

- Any language is allowed — this repo uses **Node.js** (no frameworks, **no external libraries**).
- Use the built-in filesystem module (`node:fs`) to read and write the JSON file.
- Store tasks in a JSON file (e.g. `tasks.json`) in the **current directory**.
- Create the JSON file automatically if it does not exist.
- Handle errors and edge cases gracefully (missing arguments, invalid/unknown IDs, unknown commands, corrupted JSON file, etc.).

## Task properties

Each task should have:

| Property      | Description                                         |
| ------------- | --------------------------------------------------- |
| `id`          | Unique identifier                                   |
| `description` | Short description of the task                       |
| `status`      | One of `todo`, `in-progress`, `done`                |
| `createdAt`   | Date and time when the task was created             |
| `updatedAt`   | Date and time when the task was last updated        |

## Example commands

```bash
# Adding a new task
task-cli add "Buy groceries"
# Output: Task added successfully (ID: 1)

# Updating and deleting tasks
task-cli update 1 "Buy groceries and cook dinner"
task-cli delete 1

# Marking a task as in progress or done
task-cli mark-in-progress 1
task-cli mark-done 1

# Listing all tasks
task-cli list

# Listing tasks by status
task-cli list done
task-cli list todo
task-cli list in-progress
```

## Requirements

- [Node.js](https://nodejs.org/) **18 or newer** (ES modules, no extra dependencies).

```bash
node -v
```

## Setup

```bash
npm install
```

To use the `task-cli` command globally (optional):

```bash
npm link
```

To remove the global command later:

```bash
npm rm -g task-tracker
```

## Usage

```bash
node src/task-cli.js add "Buy groceries"
node src/task-cli.js list
```

or:

```bash
npm start -- add "Buy groceries"
```

or (after `npm link`):

```bash
task-cli add "Buy groceries"
```

Tasks are saved to `tasks.json` in the directory you run the command from, so each directory has its own task list.

On invalid input (missing or extra arguments, an unknown command or status, an invalid or unknown ID, a corrupted `tasks.json`) the CLI prints an error to stderr and exits with code 1.

## Project structure

```
src/
├── task-cli.js   # entry point: reads the command and dispatches it
├── commands.js   # one function per command
├── storage.js    # reads and writes tasks.json
├── helpers.js    # shared validation and error helpers
└── errors.js     # UserError for errors shown to the user without a stack trace
```
