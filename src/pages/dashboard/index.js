import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch logged-in user
  useEffect(() => {
    async function loadUser() {
      const res = await fetch("/api/auth/me");
      const data = await res.json();

      if (!data.authenticated) {
        router.push("/login");
        return;
      }

      setUser(data.user);
      setLoading(false);
    }

    loadUser();
  }, []);

  if (loading) return <p style={{ padding: 20 }}>Loading user...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      <p><strong>Logged in as:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>

      {/* RBAC UI */}
      <div style={{ marginTop: "30px" }}>
        <h2>Actions</h2>

        {(user.role === "admin" || user.role === "author") && (
          <>
            <Link href="/dashboard/create">
              <button style={{ marginRight: "10px" }}>Create Product</button>
            </Link>
          </>
        )}

        {user.role === "admin" && (
          <p style={{ marginTop: "10px", color: "red" }}>
            Admin can delete any product.
          </p>
        )}
      </div>

      <div style={{ marginTop: "40px" }}>
        <h2>Your Products</h2>
        <p>Later we will load products from Contentful here with Edit/Delete buttons.</p>
      </div>
    </div>
  );
}
