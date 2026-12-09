export async function loadProducts() {
  const response = await fetch("./data/products.json");
  if (!response.ok) {
    throw new Error(`Product request failed: ${response.status}`);
  }
  const products = await response.json();
  return products;
}
