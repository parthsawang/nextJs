import { getStudents, isAuthorized } from "../data";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(request))
    return Response.json({ success: false, error: "Invalid or missing API key" }, { status: 401 });

  const { id } = await params;
  const student = (await getStudents()).find((s) => s.student_id === id);
  return student
    ? Response.json({ success: true, data: student })
    : Response.json({ success: false, error: "Student not found" }, { status: 404 });
}