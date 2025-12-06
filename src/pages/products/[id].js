import ProductDetail from "../../components/ProductDetails.js";
import { getProducts, getProductById } from "../../lib/contentful.js";

export async function getStaticPaths() {
  const products = await getProducts();

  const paths = products.map((p) => ({
    params: { id: p.id },
  }));

  return {
    paths,
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }) {
  const product = await getProductById(params.id);

  if (!product) {
    return { notFound: true };
  }

  return {
    props: { product },
    revalidate: 30,
  };
}

export default function ProductPage({ product }) {
  return <ProductDetail product={product} />;
}
