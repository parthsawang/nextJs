import Link from 'next/link'

export default function Home() {
  return (
    <>
      <h1>Welcome to my home</h1>
      <nav>
        <Link href="/"> Home </Link>
        <Link href="/about"> about</Link>  {} 
      <Link href= '/services'>services</Link>
      </nav>
    </>
  );
}
