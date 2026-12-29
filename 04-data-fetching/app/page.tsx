import Link from "next/link";
import students from "@/app/students/page"
export default function Home() {
  return (
   <><h1>
      Home Page
    </h1>
    <Link href="/students">students </Link></>

  );
}
