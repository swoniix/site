import Link from "next/link";
import Main from "./main/page";

export default function Home() {
  return (
    <div>
      <header className="header">
        <h1 className="logo">Link</h1>
        <nav className="menu">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/price">Price</Link>
          <Link href="/contacts">Contacts</Link>
        </nav>
      </header>
      <Main />
    </div>
  );
}