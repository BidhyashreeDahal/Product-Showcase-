import Link from "next/link";
import { useState } from "react";

export default function ProductList({ products }) {
  const ITEMS_PER_PAGE = 6;

  const [page, setPage] = useState(1);

  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  const currentProducts = products.slice(startIndex, endIndex);
  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {currentProducts.map((p) => (
          <div
            key={p.id}
            style={{
              padding: "20px",
              background: "white",
              borderRadius: "10px",
            }}
          >
            <h2>{p.title}</h2>
            <p>By: {p.author}</p>
            <Link href={`/products/${p.id}`}>View Details →</Link>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div style={{ marginTop: "20px" }}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            style={{
              margin: "5px",
              padding: "10px",
              borderRadius: "6px",
              background: page === i + 1 ? "black" : "lightgray",
              color: page === i + 1 ? "white" : "black",
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
