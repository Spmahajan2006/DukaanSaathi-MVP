// ===============================
// LOGIN CHECK
// ===============================

if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "index.html";
}


// ===============================
// DATA
// ===============================

let products =
    JSON.parse(localStorage.getItem("products")) || [];

let customers =
    JSON.parse(localStorage.getItem("customers")) || [];

let bills =
    JSON.parse(localStorage.getItem("bills")) || [];

let currentBill = [];


// ===============================
// PAGE LOAD
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    loadProducts();

    loadCustomers();

    setupPaymentMethod();

    displayBill();

});


// ===============================
// LOGOUT
// ===============================

function logout() {

    localStorage.removeItem("isLoggedIn");

    window.location.href = "index.html";
}


// ===============================
// LOAD PRODUCTS
// ===============================

function loadProducts() {

    const select =
        document.getElementById("productSelect");

    select.innerHTML = `
        <option value="">
            Select Product
        </option>
    `;


    products.forEach(product => {

        if (product.stock > 0) {

            select.innerHTML += `

                <option value="${product.id}">

                    ${product.name}
                    — ₹${product.price}
                    (${product.stock} ${product.unit})

                </option>

            `;

        }

    });

}


// ===============================
// LOAD CUSTOMERS
// ===============================

function loadCustomers() {

    const select =
        document.getElementById("customerSelect");


    customers.forEach(customer => {

        select.innerHTML += `

            <option value="${customer.id}">

                ${customer.name}
                — ₹${customer.udhaar || 0} due

            </option>

        `;

    });

}


// ===============================
// ADD TO BILL
// ===============================

function addToBill() {

    const productId =
        Number(
            document.getElementById("productSelect").value
        );

    const quantity =
        Number(
            document.getElementById("productQuantity").value
        );


    if (!productId) {

        alert("Please select a product.");

        return;
    }


    if (quantity <= 0) {

        alert("Quantity must be at least 1.");

        return;
    }


    const product =
        products.find(
            product => product.id === productId
        );


    if (!product) {
        return;
    }


    // Check stock

    if (quantity > product.stock) {

        alert(
            `Only ${product.stock} ${product.unit} available.`
        );

        return;
    }


    // Check if already in bill

    const existing =
        currentBill.find(
            item => item.productId === productId
        );


    if (existing) {

        if (
            existing.quantity + quantity >
            product.stock
        ) {

            alert("Not enough stock available.");

            return;
        }


        existing.quantity += quantity;

        existing.total =
            existing.quantity * product.price;

    }

    else {

        currentBill.push({

            productId: product.id,

            name: product.name,

            price: product.price,

            quantity: quantity,

            unit: product.unit,

            total: product.price * quantity

        });

    }


    displayBill();

}


// ===============================
// DISPLAY BILL
// ===============================

function displayBill() {

    const tbody =
        document.getElementById("billItemsBody");


    tbody.innerHTML = "";


    if (currentBill.length === 0) {

        tbody.innerHTML = `

            <tr>

                <td
                    colspan="5"
                    class="empty-table"
                >
                    No products added
                </td>

            </tr>

        `;

        calculateTotal();

        return;
    }


    currentBill.forEach((item, index) => {

        tbody.innerHTML += `

            <tr>

                <td>
                    ${item.name}
                </td>

                <td>
                    ₹${item.price}
                </td>

                <td>
                    ${item.quantity}
                </td>

                <td>
                    ₹${item.total}
                </td>

                <td>

                    <button
                        class="delete-btn"
                        onclick="removeFromBill(${index})"
                    >
                        ✕
                    </button>

                </td>

            </tr>

        `;

    });


    calculateTotal();

}


// ===============================
// REMOVE ITEM
// ===============================

function removeFromBill(index) {

    currentBill.splice(index, 1);

    displayBill();

}


// ===============================
// CALCULATE TOTAL
// ===============================

function calculateTotal() {

    let subtotal = 0;


    currentBill.forEach(item => {

        subtotal += item.total;

    });


    const discount =
        Number(
            document.getElementById("discount").value
        ) || 0;


    const total =
        Math.max(0, subtotal - discount);


    document.getElementById("subtotal").innerText =
        "₹" + subtotal;


    document.getElementById("grandTotal").innerText =
        "₹" + total;


    calculateBalance();

}


// ===============================
// PAYMENT METHOD
// ===============================

function setupPaymentMethod() {

    const radios =
        document.querySelectorAll(
            'input[name="paymentMethod"]'
        );


    radios.forEach(radio => {

        radio.addEventListener(
            "change",
            function () {

                const box =
                    document.getElementById(
                        "partialPaymentBox"
                    );


                if (this.value === "Partial") {

                    box.style.display = "block";

                }

                else {

                    box.style.display = "none";

                }

            }
        );

    });

}


// ===============================
// CALCULATE BALANCE
// ===============================

function calculateBalance() {

    const totalText =
        document.getElementById("grandTotal")
        .innerText
        .replace("₹", "");


    const total =
        Number(totalText) || 0;


    const paid =
        Number(
            document.getElementById("amountPaid").value
        ) || 0;


    const remaining =
        Math.max(0, total - paid);


    document.getElementById("remainingAmount").innerText =
        "₹" + remaining;

}


// ===============================
// GENERATE BILL
// ===============================

function generateBill() {

    if (currentBill.length === 0) {

        alert("Please add at least one product.");

        return;
    }


    const customerId =
        Number(
            document.getElementById("customerSelect").value
        ) || null;


    const paymentMethod =
        document.querySelector(
            'input[name="paymentMethod"]:checked'
        ).value;


    const subtotal =
        currentBill.reduce(
            (sum, item) => sum + item.total,
            0
        );


    const discount =
        Number(
            document.getElementById("discount").value
        ) || 0;


    const total =
        Math.max(0, subtotal - discount);


    let paidAmount = total;

    let udhaarAmount = 0;


    // PAYMENT LOGIC

    if (paymentMethod === "Udhaar") {

        paidAmount = 0;

        udhaarAmount = total;

    }


    else if (paymentMethod === "Partial") {

        paidAmount =
            Number(
                document.getElementById("amountPaid").value
            ) || 0;


        if (paidAmount > total) {

            alert(
                "Paid amount cannot be greater than total."
            );

            return;
        }


        udhaarAmount =
            total - paidAmount;

    }


    // UDHAAR REQUIRES CUSTOMER

    if (
        udhaarAmount > 0 &&
        !customerId
    ) {

        alert(
            "Please select a customer for Udhaar."
        );

        return;
    }


    // =========================
    // UPDATE STOCK
    // =========================

    currentBill.forEach(item => {

        const product =
            products.find(
                product =>
                    product.id === item.productId
            );


        if (product) {

            product.stock -= item.quantity;

        }

    });


    // =========================
    // UPDATE CUSTOMER UDHAAR
    // =========================

    if (udhaarAmount > 0) {

        const customer =
            customers.find(
                customer =>
                    customer.id === customerId
            );


        if (customer) {

            customer.udhaar =
                Number(customer.udhaar || 0)
                + udhaarAmount;

        }

    }


    // =========================
    // CREATE BILL
    // =========================

    const newBill = {

        id: Date.now(),

        date: new Date().toISOString(),

        customerId: customerId,

        items: currentBill,

        subtotal: subtotal,

        discount: discount,

        total: total,

        paymentMethod: paymentMethod,

        paidAmount: paidAmount,

        udhaarAmount: udhaarAmount

    };


    bills.push(newBill);


    // =========================
    // SAVE EVERYTHING
    // =========================

    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );


    localStorage.setItem(
        "customers",
        JSON.stringify(customers)
    );


    localStorage.setItem(
        "bills",
        JSON.stringify(bills)
    );


    // =========================
    // SUCCESS
    // =========================

    alert(
        `Bill generated successfully! 🎉\n\nTotal: ₹${total}`
    );


    // RESET

    currentBill = [];

    document.getElementById("discount").value = 0;

    document.getElementById("amountPaid").value = 0;

    document.getElementById("customerSelect").value = "";

    document.getElementById("productSelect").value = "";

    document.getElementById("productQuantity").value = 1;


    loadProducts();

    loadCustomers();

    displayBill();

}