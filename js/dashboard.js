// ===============================
// LOGIN CHECK
// ===============================

if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "index.html";
}


// ===============================
// LOGOUT
// ===============================

function logout() {

    localStorage.removeItem("isLoggedIn");

    window.location.href = "index.html";
}


// ===============================
// DATA
// ===============================

const bills =
    JSON.parse(localStorage.getItem("bills")) || [];

const products =
    JSON.parse(localStorage.getItem("products")) || [];

const customers =
    JSON.parse(localStorage.getItem("customers")) || [];


// ===============================
// LOAD DASHBOARD
// ===============================

function loadDashboard() {

    let totalSales = 0;

    let pendingUdhaar = 0;


    // SALES

    bills.forEach(bill => {

        totalSales +=
            Number(bill.total || 0);

    });


    // UDHAAR

    customers.forEach(customer => {

        pendingUdhaar +=
            Number(customer.udhaar || 0);

    });


    // LOW STOCK

    const lowStockProducts =
        products.filter(product =>
            Number(product.stock) <=
            Number(product.lowStock || 5)
        );


    // =========================
    // UPDATE CARDS
    // =========================

    document.getElementById("todaySales").innerText =
        "₹" + totalSales;

    document.getElementById("totalBills").innerText =
        bills.length;

    document.getElementById("pendingUdhaar").innerText =
        "₹" + pendingUdhaar;

    document.getElementById("lowStock").innerText =
        lowStockProducts.length;


    // =========================
    // RECENT SALES
    // =========================

    displayRecentSales();


    // =========================
    // LOW STOCK
    // =========================

    displayLowStock(lowStockProducts);


    // =========================
    // INSIGHT
    // =========================

    const insight =
        document.getElementById(
            "businessInsight"
        );


    if (lowStockProducts.length > 0) {

        insight.innerText =
            `${lowStockProducts.length} product(s) need restocking.`;

    }

    else if (bills.length > 0) {

        insight.innerText =
            `You have generated ${bills.length} bill(s) with total sales of ₹${totalSales}.`;

    }

    else {

        insight.innerText =
            "Start creating bills to see your business insights.";

    }

}


// ===============================
// RECENT SALES
// ===============================

function displayRecentSales() {

    const container =
        document.getElementById(
            "recentSales"
        );


    if (bills.length === 0) {

        container.innerHTML = `

            <p class="empty-state">
                No sales recorded yet.
            </p>

        `;

        return;
    }


    const recentBills =
        [...bills].reverse().slice(0, 5);


    container.innerHTML = "";


    recentBills.forEach(bill => {

        const customer =
            customers.find(
                customer =>
                    customer.id === bill.customerId
            );


        const customerName =
            customer
                ? customer.name
                : "Walk-in Customer";


        container.innerHTML += `

            <div class="recent-sale">

                <div>

                    <strong>
                        ${customerName}
                    </strong>

                    <p>
                        ${bill.paymentMethod}
                    </p>

                </div>

                <strong>
                    ₹${bill.total}
                </strong>

            </div>

        `;

    });

}


// ===============================
// LOW STOCK
// ===============================

function displayLowStock(productsList) {

    const container =
        document.getElementById(
            "lowStockList"
        );


    if (productsList.length === 0) {

        container.innerHTML = `

            <p class="empty-state">
                ✅ No low-stock products.
            </p>

        `;

        return;
    }


    container.innerHTML = "";


    productsList.slice(0, 5).forEach(product => {

        container.innerHTML += `

            <div class="recent-sale">

                <div>

                    <strong>
                        ${product.name}
                    </strong>

                    <p>
                        ${product.stock}
                        ${product.unit} remaining
                    </p>

                </div>

                <span class="status low">
                    Low Stock
                </span>

            </div>

        `;

    });

}


loadDashboard();