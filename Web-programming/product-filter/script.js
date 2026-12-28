// Product list
const products = [
    { id: "E01", name: "Laptop", category: "Electronics", price: 850 },
    { id: "E02", name: "Phone", category: "Electronics", price: 500  },
    { id: "E03", name: "Monitor", category: "Electronics", price: 300},
    { id: "E04", name: "Mouse", category: "Electronics", price: 30},
    { id: "C01", name: "Hoodie", category: "Clothing", price: 20},
    { id: "C02", name: "Jeans", category: "Clothing", price: 35},
    { id: "C03", name: "Shirt", category: "Clothing", price: 15},
    { id: "C04", name: "T-shirt", category: "Clothing", price: 8},
    { id: "S01", name: "Serum", category: "Skincare", price: 15},
    { id: "S02", name: "Face Cream", category: "Skincare", price: 10},
    { id: "S03", name: "Toner", category: "Skincare", price: 12},
    { id: "S04", name: "Cleanser", category: "Skincare", price: 9},
     
];

// Get DOM elements
const searchInput = document.getElementById("searchName");
const categorySelect = document.getElementById("filterCategory");
const sortSelect = document.getElementById("sortBy");
const productsTable = document.getElementById("products");
const productBody = document.getElementById("productBody");


// Function to render products into the table
function renderProducts(list) {
    productBody.innerHTML = "";
    
    list.forEach((product) => {
        const row = document.createElement("tr");
        row.innerHTML = `
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>${product.price} €</td>
        `;
        productBody.appendChild(row);
    });
}

// Function to filter and sort products
function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categorySelect.value;
    const sortOrder = sortSelect.value;

    const filtered = products.filter((product) => {
        return (
            (product.name.toLowerCase().includes(searchText) ||
              product.id.toLowerCase().includes(searchText)) &&
            (selectedCategory === "" || product.category === selectedCategory)
        );
    });

    // Sort by price
    if (sortOrder === "price-low-high") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-high-low") {
        filtered.sort((a, b) => b.price - a.price);
    }

    // Render the filtered list
    renderProducts(filtered);

}

// Event listeners
searchInput.addEventListener("input", filterProducts);
categorySelect.addEventListener("change", filterProducts);
sortSelect.addEventListener("change", filterProducts);

// Initial render
renderProducts(products);




