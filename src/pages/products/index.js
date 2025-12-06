import ProductList from "../../components/ProductList";
import { getProducts } from "../../lib/contentful";

export async function getStaticProps() {
  // We fetch first 10 products. For demo, static, but you can change
  const products = await getProducts();

  return {
    props: {
      products,
    },
    revalidate: 10, // SSG regeneration
  };
}

export default function ProductsPage({ products }) {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>
      <ProductList products={products} />
    </div>
  );
}
