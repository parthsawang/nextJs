import { getStudents } from "./data";

export async function GET(request: Request) {
  let data = await getStudents();
  const params = new URL(request.url).searchParams;
  for (const field of ["section", "branch", "department", "classroom", "roll_no"]) {
    const want = params.get(field)?.toLowerCase();
    if (want) data = data.filter((s) => String(s[field]).toLowerCase() === want);
  }
  return Response.json(data);
}