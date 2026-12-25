import students from "./third_year_students.json";

export default function StudentsPage() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Students ({students.length})</h1>
      <ul>
        {students.map((s) => (
          <li key={s.student_id}>
            {s.roll_no}: {s.first_name} {s.last_name}, {s.branch}, Section {s.section}
          </li>
        ))}
      </ul>
    </main>
  );
}