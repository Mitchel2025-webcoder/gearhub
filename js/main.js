async function loadProducts() {
    const response = await fetch("data/products.json");
    if (!response.ok) {
        throw new Error("Could not load products");
    }
    const data = await response.json();
    return data;
}

try {
    const products = await loadProducts();
    console.log(products);
} catch (error) {
    console.error(error);
}