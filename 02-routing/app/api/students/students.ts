import { getStudents, isAuthorized } from "./data";

export async function GET(request: Request) {
  if (!isAuthorized(request))
    return Response.json({ success: false, error: "Invalid or missing API key" }, { status: 401 });

  let data = await getStudents();
  const params = new URL(request.url).searchParams;
  for (const field of ["section", "branch", "department", "classroom", "roll_no"]) {
    const want = params.get(field)?.toLowerCase();
    if (want) data = data.filter((s) => String(s[field]).toLowerCase() === want);
  }
  return Response.json({ success: true, count: data.length, data });
}