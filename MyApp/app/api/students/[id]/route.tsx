import { getStudents } from "../data";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const student = (await getStudents()).find((s) => s.student_id === id);
  return student
    ? Response.json(student)
    : Response.json({ error: "Student not found" }, { status: 404 });
}