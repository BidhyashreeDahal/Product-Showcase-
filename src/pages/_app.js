import "../styles/globals.css";
import { ProductProvider } from "../components/ProductContext";

function MyApp({ Component, pageProps }) {
  return (
    <ProductProvider>
      <Component {...pageProps} />
    </ProductProvider>
  );
}

export default MyApp;
