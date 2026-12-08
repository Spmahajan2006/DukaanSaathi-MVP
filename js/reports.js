// ===============================
// LOGIN CHECK
// ===============================

if (localStorage.getItem("isLoggedIn") !== "true") {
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
// LOGOUT
// ===============================

function logout() {

    localStorage.removeItem("isLoggedIn");

    window.location.href = "index.html";
}


// ===============================
// LOAD REPORT
// ===============================

function loadReports() {

    let totalSales = 0;

    let cashSales = 0;

    let upiSales = 0;

    let udhaarSales = 0;

    let partialSales = 0;


    bills.forEach(bill => {

        const total =
            Number(bill.total || 0);

        totalSales += total;


        if (bill.paymentMethod === "Cash") {

            cashSales += total;

        }

        else if (bill.paymentMethod === "UPI") {

            upiSales += total;

        }

        else if (bill.paymentMethod === "Udhaar") {

            udhaarSales += total;

        }

        else if (bill.paymentMethod === "Partial") {

            partialSales +=
                Number(bill.paidAmount || 0);

        }

    });


    // =========================
    // MAIN STATS
    // =========================

    document.getElementById("totalSales").innerText =
        "₹" + totalSales;

    document.getElementById("totalBills").innerText =
        bills.length;

    document.getElementById("cashSales").innerText =
        "₹" + cashSales;

    document.getElementById("upiSales").innerText =
        "₹" + upiSales;


    // =========================
    // PAYMENT SUMMARY
    // =========================

    document.getElementById("cashSummary").innerText =
        "₹" + cashSales;

    document.getElementById("upiSummary").innerText =
        "₹" + upiSales;

    document.getElementById("udhaarSummary").innerText =
        "₹" + udhaarSales;

    document.getElementById("partialSummary").innerText =
        "₹" + partialSales;


    // =========================
    // BUSINESS OVERVIEW
    // =========================

    document.getElementById("reportProducts").innerText =
        products.length;

    document.getElementById("reportCustomers").innerText =
        customers.length;


    let pendingUdhaar = 0;


    customers.forEach(customer => {

        pendingUdhaar +=
            Number(customer.udhaar || 0);

    });


    document.getElementById("reportUdhaar").innerText =
        "₹" + pendingUdhaar;


    // =========================
    // BILL HISTORY
    // =========================

    displayBillHistory();

}


// ===============================
// BILL HISTORY
// ===============================

function displayBillHistory() {

    const tableBody =
        document.getElementById(
            "reportTableBody"
        );


    tableBody.innerHTML = "";


    document.getElementById("billCount").innerText =
        bills.length + " Bills";


    if (bills.length === 0) {

        tableBody.innerHTML = `

            <tr>

                <td
                    colspan="6"
                    class="empty-table"
                >
                    No bills generated yet.
                </td>

            </tr>

        `;

        return;
    }


    // Latest bill first

    const sortedBills =
        [...bills].reverse();


    sortedBills.forEach(bill => {

        const customer =
            customers.find(
                customer =>
                    customer.id === bill.customerId
            );


        const customerName =
            customer
                ? customer.name
                : "Walk-in";


        const date =
            new Date(bill.date);


        const formattedDate =
            date.toLocaleDateString("en-IN");


        const itemCount =
            bill.items
                ? bill.items.length
                : 0;


        tableBody.innerHTML += `

            <tr>

                <td>
                    #${String(bill.id).slice(-6)}
                </td>

                <td>
                    ${formattedDate}
                </td>

                <td>
                    ${customerName}
                </td>

                <td>
                    ${itemCount}
                </td>

                <td>
                    ${bill.paymentMethod}
                </td>

                <td>
                    <strong>
                        ₹${bill.total}
                    </strong>
                </td>

            </tr>

        `;

    });

}


loadReports();