import axios from "axios";
import { describe, it } from "vitest";

// Requires the server to be running: `cd server && npm run dev`
export const api = axios.create({ baseURL: "http://localhost:3000" });

// --- Exercises -------------------------------------------------------------

// --- Tests -----------------------------------------------------------------

describe("REST API practice", () => {
  it.todo("exercises go here");
});
