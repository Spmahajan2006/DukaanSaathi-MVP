// ===============================
// LOGIN CHECK
// ===============================

if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "index.html";
}


// ===============================
// LOAD PRODUCTS
// ===============================

let products =
    JSON.parse(localStorage.getItem("products")) || [];


// ===============================
// PAGE LOAD
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    displayInventory();

    updateInventoryStats();

    displayLowStockAlerts();

});


// ===============================
// LOGOUT
// ===============================

function logout() {

    localStorage.removeItem("isLoggedIn");

    window.location.href = "index.html";
}


// ===============================
// GET PRODUCT STATUS
// ===============================

function getProductStatus(product) {

    if (Number(product.stock) === 0) {

        return "out";

    }

    if (
        Number(product.stock) <=
        Number(product.lowStock || 5)
    ) {

        return "low";

    }

    return "available";
}


// ===============================
// DISPLAY INVENTORY
// ===============================

function displayInventory() {

    const tableBody =
        document.getElementById(
            "inventoryTableBody"
        );


    const search =
        document.getElementById(
            "inventorySearch"
        )
        .value
        .toLowerCase();


    const filter =
        document.getElementById(
            "stockFilter"
        )
        .value;


    let filteredProducts =
        products.filter(product => {

            const matchesSearch =
                product.name
                    .toLowerCase()
                    .includes(search);


            const status =
                getProductStatus(product);


            const matchesFilter =
                filter === "all" ||
                status === filter;


            return (
                matchesSearch &&
                matchesFilter
            );

        });


    tableBody.innerHTML = "";


    document.getElementById(
        "inventoryCount"
    ).innerText =
        filteredProducts.length +
        " Products";


    // NO PRODUCTS

    if (filteredProducts.length === 0) {

        tableBody.innerHTML = `

            <tr>

                <td
                    colspan="7"
                    class="empty-table"
                >
                    No products found.
                </td>

            </tr>

        `;

        return;
    }


    // DISPLAY PRODUCTS

    filteredProducts.forEach(product => {

        const status =
            getProductStatus(product);


        let statusText;
        let statusClass;


        if (status === "out") {

            statusText =
                "Out of Stock";

            statusClass =
                "out";

        }

        else if (status === "low") {

            statusText =
                "Low Stock";

            statusClass =
                "low";

        }

        else {

            statusText =
                "Available";

            statusClass =
                "available";

        }


        tableBody.innerHTML += `

            <tr>

                <td>
                    <strong>
                        ${product.name}
                    </strong>
                </td>

                <td>
                    ${product.category}
                </td>

                <td>
                    ${product.unit}
                </td>

                <td>
                    ₹${product.price}
                </td>

                <td>
                    <strong>
                        ${product.stock}
                    </strong>
                </td>

                <td>
                    ${product.lowStock}
                </td>

                <td>

                    <span
                        class="status ${statusClass}">
                        ${statusText}
                    </span>

                </td>

            </tr>

        `;

    });

}


// ===============================
// UPDATE STATISTICS
// ===============================

function updateInventoryStats() {

    let available = 0;

    let lowStock = 0;

    let outOfStock = 0;


    products.forEach(product => {

        const status =
            getProductStatus(product);


        if (status === "available") {

            available++;

        }

        else if (status === "low") {

            lowStock++;

        }

        else if (status === "out") {

            outOfStock++;

        }

    });


    document.getElementById(
        "totalProducts"
    ).innerText =
        products.length;


    document.getElementById(
        "availableProducts"
    ).innerText =
        available;


    document.getElementById(
        "lowStockProducts"
    ).innerText =
        lowStock;


    document.getElementById(
        "outOfStockProducts"
    ).innerText =
        outOfStock;

}


// ===============================
// LOW STOCK ALERTS
// ===============================

function displayLowStockAlerts() {

    const container =
        document.getElementById(
            "lowStockAlertList"
        );


    const lowStockProducts =
        products.filter(product =>
            Number(product.stock) <=
            Number(product.lowStock || 5)
        );


    container.innerHTML = "";


    if (lowStockProducts.length === 0) {

        container.innerHTML = `

            <p class="empty-state">
                ✅ All products have sufficient stock.
            </p>

        `;

        return;
    }


    lowStockProducts.forEach(product => {

        const isOut =
            Number(product.stock) === 0;


        container.innerHTML += `

            <div class="stock-alert-item">

                <div>

                    <strong>
                        ${product.name}
                    </strong>

                    <p>
                        ${isOut
                            ? "Out of stock"
                            : product.stock +
                              " " +
                              product.unit +
                              " remaining"
                        }
                    </p>

                </div>


                <span
                    class="status ${
                        isOut ? "out" : "low"
                    }">

                    ${
                        isOut
                        ? "Restock Now"
                        : "Low Stock"
                    }

                </span>

            </div>

        `;

    });

}