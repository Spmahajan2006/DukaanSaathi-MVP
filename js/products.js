// ===============================
// LOGIN CHECK
// ===============================

if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "index.html";
}


// ===============================
// PRODUCT DATA
// ===============================

let products = JSON.parse(localStorage.getItem("products")) || [];


// ===============================
// PAGE LOAD
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    displayProducts();

    // Add Product button
    const addButton = document.getElementById("addProductBtn");

    if (addButton) {
        addButton.addEventListener("click", openProductModal);
    }

    // Product form
    const form = document.getElementById("productForm");

    if (form) {
        form.addEventListener("submit", saveProduct);
    }

});


// ===============================
// LOGOUT
// ===============================

function logout() {

    localStorage.removeItem("isLoggedIn");

    window.location.href = "index.html";
}


// ===============================
// OPEN PRODUCT MODAL
// ===============================

function openProductModal() {

    const modal = document.getElementById("productModal");

    if (!modal) {
        alert("Product modal not found!");
        return;
    }

    modal.style.display = "flex";

    document.getElementById("modalTitle").innerText =
        "Add Product";

    document.getElementById("productForm").reset();

    document.getElementById("editProductId").value = "";

    document.getElementById("lowStockLimit").value = 5;
}


// ===============================
// CLOSE MODAL
// ===============================

function closeProductModal() {

    const modal = document.getElementById("productModal");

    if (modal) {
        modal.style.display = "none";
    }
}


// ===============================
// SAVE PRODUCT
// ===============================

function saveProduct(event) {

    event.preventDefault();

    const name =
        document.getElementById("productName").value.trim();

    const category =
        document.getElementById("productCategory").value;

    const unit =
        document.getElementById("productUnit").value;

    const price =
        Number(document.getElementById("productPrice").value);

    const stock =
        Number(document.getElementById("productStock").value);

    const lowStock =
        Number(document.getElementById("lowStockLimit").value);

    const editId =
        document.getElementById("editProductId").value;


    // Validation

    if (!name || !category || !unit) {
        alert("Please fill all product details.");
        return;
    }

    if (price < 0 || stock < 0 || lowStock < 0) {
        alert("Price and stock cannot be negative.");
        return;
    }


    // EDIT

    if (editId) {

        const index = products.findIndex(
            product => String(product.id) === String(editId)
        );

        if (index !== -1) {

            products[index].name = name;
            products[index].category = category;
            products[index].unit = unit;
            products[index].price = price;
            products[index].stock = stock;
            products[index].lowStock = lowStock;

        }

    }

    // ADD

    else {

        const newProduct = {
            id: Date.now(),
            name: name,
            category: category,
            unit: unit,
            price: price,
            stock: stock,
            lowStock: lowStock
        };

        products.push(newProduct);
    }


    // Save

    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );


    // Close modal

    closeProductModal();

    // Refresh table

    displayProducts();

    alert("Product added successfully! ✅");
}


// ===============================
// DISPLAY PRODUCTS
// ===============================

function displayProducts() {

    const tableBody =
        document.getElementById("productTableBody");

    if (!tableBody) {
        return;
    }

    const searchInput =
        document.getElementById("searchProduct");

    const search =
        searchInput
            ? searchInput.value.toLowerCase()
            : "";


    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search)
    );


    tableBody.innerHTML = "";


    const count =
        document.getElementById("productCount");

    if (count) {
        count.innerText =
            filteredProducts.length + " Products";
    }


    if (filteredProducts.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-table">
                    No products found.
                </td>
            </tr>
        `;

        return;
    }


    filteredProducts.forEach(product => {

        let status;
        let statusClass;


        if (product.stock === 0) {

            status = "Out of Stock";
            statusClass = "out";

        } else if (product.stock <= product.lowStock) {

            status = "Low Stock";
            statusClass = "low";

        } else {

            status = "Available";
            statusClass = "available";
        }


        tableBody.innerHTML += `

            <tr>

                <td>
                    <strong>${product.name}</strong>
                </td>

                <td>${product.category}</td>

                <td>${product.unit}</td>

                <td>₹${product.price}</td>

                <td>${product.stock}</td>

                <td>
                    <span class="status ${statusClass}">
                        ${status}
                    </span>
                </td>

                <td>

                    <button
                        class="edit-btn"
                        onclick="editProduct(${product.id})">
                        ✏️
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteProduct(${product.id})">
                        🗑️
                    </button>

                </td>

            </tr>
        `;
    });
}


// ===============================
// EDIT
// ===============================

function editProduct(id) {

    const product = products.find(
        product => product.id === id
    );

    if (!product) {
        return;
    }


    document.getElementById("productModal").style.display =
        "flex";

    document.getElementById("modalTitle").innerText =
        "Edit Product";

    document.getElementById("editProductId").value =
        product.id;

    document.getElementById("productName").value =
        product.name;

    document.getElementById("productCategory").value =
        product.category;

    document.getElementById("productUnit").value =
        product.unit;

    document.getElementById("productPrice").value =
        product.price;

    document.getElementById("productStock").value =
        product.stock;

    document.getElementById("lowStockLimit").value =
        product.lowStock;
}


// ===============================
// DELETE
// ===============================

function deleteProduct(id) {

    const product = products.find(
        product => product.id === id
    );

    if (!product) {
        return;
    }


    if (!confirm(`Delete "${product.name}"?`)) {
        return;
    }


    products = products.filter(
        product => product.id !== id
    );


    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );


    displayProducts();
}