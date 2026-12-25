import { readFile } from "fs/promises";
import path from "path";

export type Student = Record<string, string | number>;

export async function getStudents(): Promise<Student[]> {
  const file = path.join(
    process.cwd(),
    "app",
    "students",
    "third_year_students.json"
  );

  const text = await readFile(file, "utf8");

  return JSON.parse(text);
}

export function isAuthorized(request: Request) {
  const key = process.env.API_KEY;
  return !!key && request.headers.get("x-api-key") === key;
}