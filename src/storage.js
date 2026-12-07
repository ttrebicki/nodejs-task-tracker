import fs from "node:fs/promises";
import { UserError } from "./errors.js";

const FILE_PATH = "tasks.json";

/**
 * @typedef {Object} Task
 * @property {number} id
 * @property {string} description
 * @property {"todo" | "in-progress" | "done"} status
 * @property {string} createdAt
 * @property {string} updatedAt
 */

/** @returns {Promise<{ tasks: Task[], nextId: number }>} */
export async function loadData() {
  try {
    return JSON.parse(await fs.readFile(FILE_PATH, "utf-8"));
  } catch (error) {
    if (error.code === "ENOENT") return { tasks: [], nextId: 1 };
    if (error instanceof SyntaxError) {
      throw new UserError(
        `Failed to parse ${FILE_PATH}. Please ensure it contains valid JSON.`,
        {
          cause: error,
        },
      );
    }
    throw error;
  }
}

export async function saveData(json) {
  await fs.writeFile(FILE_PATH, JSON.stringify(json, null, 2), "utf-8");
}
