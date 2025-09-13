const products = [
    { name: "T-Shirt", category: "Clothing" },
    { name: "Jeans", category: "Clothing" },
    { name: "Headphones", category: "Electronics" },
    { name: "Smartphone", category: "Electronics" },
    { name: "Novel", category: "Books" },
    { name: "Cookbook", category: "Books" }
];

const productList = document.getElementById("productList");
const categorySelect = document.getElementById("category");

function displayProducts(filter) {
    productList.innerHTML = ""; 

    const filteredProducts = products.filter(product =>
        filter === "All" ? true : product.category === filter
    );

    filteredProducts.forEach(product => {
        const div = document.createElement("div");
        div.classList.add("product");
        div.textContent = product.name;
        productList.appendChild(div);
    });
}

displayProducts("All");

categorySelect.addEventListener("change", () => {
    displayProducts(categorySelect.value);
});