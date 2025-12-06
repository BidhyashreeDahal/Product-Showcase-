import { createClient } from "contentful";

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_DELIVERY_TOKEN,
});

// Normalize product fields
function formatProduct(entry) {
  if (!entry) return null;

  return {
    id: entry.sys.id,
    title: entry.fields.title || "",
    description: entry.fields.description || "",
    author: entry.fields.author || "",
    image: entry.fields.image
      ? "https:" + entry.fields.image.fields.file.url
      : null,
  };
}

// Fetch all products
export async function getProducts() {
  const res = await client.getEntries({
    content_type: "product", // your content type ID
    limit: 1000,
  });

  return res.items.map(formatProduct);
}

// Fetch single product by ID
export async function getProductById(id) {
  try {
    const entry = await client.getEntry(id);
    return formatProduct(entry);
  } catch (err) {
    return null;
  }
}

