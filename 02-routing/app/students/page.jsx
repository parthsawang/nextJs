import { Suspense } from "react";
import { connection } from "next/server";
import { getStudents } from "../api/students/data";

async function StudentsList() {
  await connection();
  const students = await getStudents();

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Students ({students.length})</h1>
      <ul>
        {students.map((s) => (
          <li key={s.student_id}>
            {s.roll_no}: {s.first_name} {s.last_name}, {s.branch}, Section {s.section}
          </li>
        ))}
      </ul>
    </>
  );
}

export default function StudentsPage() {
  return (
    <main className="p-6">
      <Suspense
        fallback={
          <>
            <h1 className="text-2xl font-bold mb-4">Students</h1>
            <p>Loading students...</p>
          </>
        }
      >
        <StudentsList />
      </Suspense>
    </main>
  );
}