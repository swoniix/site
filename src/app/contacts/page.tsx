import Link from "next/link";
export default function Contacts() {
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
      <main className="content">
        <div className="box"></div>

        <div className="text">
          <h1>Contacts</h1>
          <p>Text Text Text</p>
        </div>
      </main>
    </div>
  );
}