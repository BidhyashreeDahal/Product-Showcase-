import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      padding: "16px",
      background: "#f8f8f8",
      borderBottom: "1px solid #ddd",
      display: "flex",
      gap: "20px"
    }}>
      <Link href="/">Home</Link>
      <Link href="/products">Products</Link>
      <Link href="/about">About</Link>
    </nav>
  );
}
