import { readFile } from "fs/promises";
import path from "path";

export async function getStudents(): Promise<Record<string, any>[]> {
  const file = path.join(process.cwd(), "data", "third_year_students.jsonl");
  const text = await readFile(file, "utf8");
  return text.replace(/^\uFEFF/, "").split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l));
}

export function isAuthorized(request: Request) {
  const key = process.env.API_KEY;
  return !!key && request.headers.get("x-api-key") === key;
}