/* =========================
   PRODUCT DATABASE
========================== */

let products =
    JSON.parse(localStorage.getItem("products")) || [];


/* =========================
   SAVE PRODUCTS
========================== */

function saveProducts() {

    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );

}


/* =========================
   DISPLAY PRODUCTS
========================== */

function displayProducts(productList = products) {

    const tableBody =
        document.getElementById("productsTableBody");

    const emptyMessage =
        document.getElementById("emptyProducts");


    tableBody.innerHTML = "";


    if (productList.length === 0) {

        emptyMessage.style.display = "block";

        return;

    }


    emptyMessage.style.display = "none";


    productList.forEach(product => {

        const row =
            document.createElement("tr");


        let stockClass = "stock-good";

        let stockText = product.stock;


        const lowStockLimit =
            Number(product.lowStock || 5);


        if (Number(product.stock) === 0) {

            stockClass = "stock-out";

            stockText = "Out of Stock";

        }

        else if (
            Number(product.stock) <= lowStockLimit
        ) {

            stockClass = "stock-low";

        }


        row.innerHTML = `

            <td class="product-name">
                ${escapeHTML(product.name)}
            </td>

            <td>
                ${escapeHTML(product.category || "-")}
            </td>

            <td>
                ₹${Number(product.price).toFixed(2)}
            </td>

            <td>
                ${escapeHTML(product.unit || "pcs")}
            </td>

            <td class="${stockClass}">
                ${stockText}
            </td>

            <td>

                <button
                    class="action-btn edit-btn"
                    onclick="editProduct('${product.id}')"
                >
                    ✏️ Edit
                </button>

                <button
                    class="action-btn delete-btn"
                    onclick="deleteProduct('${product.id}')"
                >
                    🗑️ Delete
                </button>

            </td>
        `;


        tableBody.appendChild(row);

    });

}


/* =========================
   SEARCH PRODUCTS
========================== */

function searchProducts() {

    const searchInput =
        document.getElementById("productSearch");

    const searchText =
        searchInput.value
            .trim()
            .toLowerCase();


    const filteredProducts =
        products.filter(product => {

            return (

                product.name
                    .toLowerCase()
                    .includes(searchText)

                ||

                (product.category || "")
                    .toLowerCase()
                    .includes(searchText)

            );

        });


    displayProducts(filteredProducts);

}


/* =========================
   OPEN MODAL
========================== */

function openProductModal() {

    document.getElementById("productModal")
        .style.display = "flex";


    document.getElementById("productForm")
        .reset();


    document.getElementById("productId")
        .value = "";


    document.getElementById("productLowStock")
        .value = 5;


    document.getElementById("modalTitle")
        .textContent = "Add Product";

}


/* =========================
   CLOSE MODAL
========================== */

function closeProductModal() {

    document.getElementById("productModal")
        .style.display = "none";

}


/* =========================
   ADD / UPDATE PRODUCT
========================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        displayProducts();


        const form =
            document.getElementById("productForm");


        form.addEventListener(
            "submit",
            function(event) {

                event.preventDefault();


                const id =
                    document.getElementById(
                        "productId"
                    ).value;


                const name =
                    document.getElementById(
                        "productName"
                    ).value.trim();


                const category =
                    document.getElementById(
                        "productCategory"
                    ).value;


                const price =
                    Number(
                        document.getElementById(
                            "productPrice"
                        ).value
                    );


                const unit =
                    document.getElementById(
                        "productUnit"
                    ).value;


                const stock =
                    Number(
                        document.getElementById(
                            "productStock"
                        ).value
                    );


                const lowStock =
                    Number(
                        document.getElementById(
                            "productLowStock"
                        ).value
                    );


                if (!name) {

                    alert("Please enter product name.");

                    return;

                }


                if (price < 0 || stock < 0) {

                    alert(
                        "Price and stock cannot be negative."
                    );

                    return;

                }


                if (id) {

                    /* UPDATE */

                    const productIndex =
                        products.findIndex(
                            product =>
                                String(product.id) ===
                                String(id)
                        );


                    if (productIndex !== -1) {

                        products[productIndex] = {

                            ...products[productIndex],

                            name,

                            category,

                            price,

                            unit,

                            stock,

                            lowStock

                        };

                    }

                }

                else {

                    /* ADD */

                    const newProduct = {

                        id:
                            Date.now().toString(),

                        name,

                        category,

                        price,

                        unit,

                        stock,

                        lowStock

                    };


                    products.push(newProduct);

                }


                saveProducts();

                displayProducts();

                closeProductModal();


                alert(
                    id
                        ? "Product updated successfully!"
                        : "Product added successfully!"
                );

            }
        );

    }
);


/* =========================
   EDIT PRODUCT
========================== */

function editProduct(id) {

    const product =
        products.find(
            item =>
                String(item.id) === String(id)
        );


    if (!product) {

        alert("Product not found.");

        return;

    }


    document.getElementById("productId")
        .value = product.id;


    document.getElementById("productName")
        .value = product.name;


    document.getElementById("productCategory")
        .value = product.category || "Other";


    document.getElementById("productPrice")
        .value = product.price;


    document.getElementById("productUnit")
        .value = product.unit || "pcs";


    document.getElementById("productStock")
        .value = product.stock;


    document.getElementById("productLowStock")
        .value =
        product.lowStock || 5;


    document.getElementById("modalTitle")
        .textContent = "Edit Product";


    document.getElementById("productModal")
        .style.display = "flex";

}


/* =========================
   DELETE PRODUCT
========================== */

function deleteProduct(id) {

    const product =
        products.find(
            item =>
                String(item.id) === String(id)
        );


    if (!product) return;


    const confirmed =
        confirm(
            `Delete "${product.name}"?`
        );


    if (!confirmed) return;


    products =
        products.filter(
            item =>
                String(item.id) !== String(id)
        );


    saveProducts();

    displayProducts();

}


/* =========================
   ESCAPE HTML
========================== */

function escapeHTML(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================
   CLOSE MODAL ON BACKDROP
========================== */

window.addEventListener(
    "click",
    function(event) {

        const modal =
            document.getElementById(
                "productModal"
            );


        if (event.target === modal) {

            closeProductModal();

        }

    }
);