let products = JSON.parse(localStorage.getItem("products")) || [];
let customers = JSON.parse(localStorage.getItem("customers")) || [];
let bills = JSON.parse(localStorage.getItem("bills")) || [];

let billItems = [];


/* =========================
   INITIAL LOAD
========================= */

document.addEventListener("DOMContentLoaded", () => {

    loadCustomers();
    loadProducts();

    document
        .getElementById("addItemBtn")
        .addEventListener("click", addItem);

    document
        .getElementById("discount")
        .addEventListener("input", calculateTotal);

    document
        .getElementById("generateBillBtn")
        .addEventListener("click", generateBill);

    document
        .getElementById("clearBillBtn")
        .addEventListener("click", clearBill);

    document
        .getElementById("paidAmount")
        .addEventListener("input", calculateTotal);

    document
        .querySelectorAll('input[name="paymentMethod"]')
        .forEach(radio => {

            radio.addEventListener("change", handlePaymentMethod);

        });

    calculateTotal();

});


/* =========================
   LOAD CUSTOMERS
========================= */

function loadCustomers() {

    const select = document.getElementById("customerSelect");

    select.innerHTML = `
        <option value="">
            Walk-in Customer
        </option>
    `;

    customers.forEach(customer => {

        const option = document.createElement("option");

        option.value = customer.id;

        option.textContent =
            `${customer.name} - ${customer.mobile}`;

        select.appendChild(option);

    });

}


/* =========================
   LOAD PRODUCTS
========================= */

function loadProducts() {

    const select = document.getElementById("productSelect");

    select.innerHTML = `
        <option value="">
            Select Product
        </option>
    `;

    products.forEach(product => {

        if (Number(product.stock) > 0) {

            const option = document.createElement("option");

            option.value = product.id;

            option.textContent =
                `${product.name} - ₹${Number(product.price).toFixed(2)} (${product.stock} ${product.unit})`;

            select.appendChild(option);

        }

    });

}


/* =========================
   ADD ITEM
========================= */

function addItem() {

    const productId =
        document.getElementById("productSelect").value;

    const quantity =
        Number(document.getElementById("quantity").value);

    if (!productId) {

        alert("Please select a product.");

        return;
    }

    if (!quantity || quantity <= 0) {

        alert("Please enter a valid quantity.");

        return;
    }


    const product =
        products.find(p => String(p.id) === String(productId));

    if (!product) {

        alert("Product not found.");

        return;
    }


    const existingItem =
        billItems.find(
            item => String(item.productId) === String(productId)
        );


    const existingQuantity =
        existingItem ? Number(existingItem.quantity) : 0;


    if (existingQuantity + quantity > Number(product.stock)) {

        alert(
            `Only ${product.stock} ${product.unit} available in stock.`
        );

        return;
    }


    if (existingItem) {

        existingItem.quantity =
            existingQuantity + quantity;

        existingItem.total =
            existingItem.quantity * Number(existingItem.price);

    } else {

        billItems.push({

            productId: product.id,

            name: product.name,

            price: Number(product.price),

            quantity: quantity,

            unit: product.unit,

            total:
                Number(product.price) * quantity

        });

    }


    renderBillItems();

    calculateTotal();

    document.getElementById("productSelect").value = "";

    document.getElementById("quantity").value = 1;

}


/* =========================
   RENDER ITEMS
========================= */

function renderBillItems() {

    const container =
        document.getElementById("billItemsContainer");

    if (billItems.length === 0) {

        container.innerHTML = `
            <div class="empty-bill" id="emptyBill">
                🛒
                <p>No items added yet</p>
            </div>
        `;

        return;
    }


    let html = `

        <div style="overflow-x:auto;">

        <table class="bill-table">

            <thead>

                <tr>

                    <th>Product</th>

                    <th>Qty</th>

                    <th>Price</th>

                    <th>Total</th>

                    <th>Action</th>

                </tr>

            </thead>

            <tbody>
    `;


    billItems.forEach((item, index) => {

        html += `

            <tr>

                <td>
                    ${escapeHTML(item.name)}
                </td>

                <td>
                    ${item.quantity} ${escapeHTML(item.unit)}
                </td>

                <td>
                    ₹${item.price.toFixed(2)}
                </td>

                <td>
                    ₹${item.total.toFixed(2)}
                </td>

                <td>

                    <button
                        class="remove-btn"
                        onclick="removeItem(${index})"
                    >
                        ✕
                    </button>

                </td>

            </tr>
        `;

    });


    html += `

            </tbody>

        </table>

        </div>
    `;


    container.innerHTML = html;

}


/* =========================
   REMOVE ITEM
========================= */

function removeItem(index) {

    billItems.splice(index, 1);

    renderBillItems();

    calculateTotal();

}


/* =========================
   CALCULATE TOTAL
========================= */

function calculateTotal() {

    const subtotal =
        billItems.reduce(
            (sum, item) =>
                sum + Number(item.total),
            0
        );


    let discount =
        Number(document.getElementById("discount").value) || 0;


    if (discount < 0) {

        discount = 0;

        document.getElementById("discount").value = 0;

    }


    if (discount > subtotal) {

        discount = subtotal;

        document.getElementById("discount").value =
            subtotal.toFixed(2);

    }


    const total =
        subtotal - discount;


    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("total").textContent =
        total.toFixed(2);


    return {
        subtotal,
        discount,
        total
    };

}


/* =========================
   PAYMENT METHOD
========================= */

function handlePaymentMethod() {

    const method =
        document.querySelector(
            'input[name="paymentMethod"]:checked'
        ).value;


    const partialBox =
        document.getElementById("partialPaymentBox");


    if (method === "Partial") {

        partialBox.style.display = "block";

    } else {

        partialBox.style.display = "none";

        document.getElementById("paidAmount").value = 0;

    }

}


/* =========================
   GENERATE BILL
========================= */

function generateBill() {

    if (billItems.length === 0) {

        alert("Please add at least one product.");

        return;
    }


    const customerId =
        document.getElementById("customerSelect").value;


    const paymentMethod =
        document.querySelector(
            'input[name="paymentMethod"]:checked'
        ).value;


    const {
        subtotal,
        discount,
        total
    } = calculateTotal();


    /* Udhaar requires customer */

    if (
        (paymentMethod === "Udhaar" ||
         paymentMethod === "Partial")
        && !customerId
    ) {

        alert(
            "Please select a customer for Udhaar or Partial payment."
        );

        return;
    }


    let paidAmount = 0;

    let udhaarAmount = 0;


    if (paymentMethod === "Cash") {

        paidAmount = total;

        udhaarAmount = 0;

    }


    else if (paymentMethod === "UPI") {

        paidAmount = total;

        udhaarAmount = 0;

    }


    else if (paymentMethod === "Udhaar") {

        paidAmount = 0;

        udhaarAmount = total;

    }


    else if (paymentMethod === "Partial") {

        paidAmount =
            Number(
                document.getElementById("paidAmount").value
            ) || 0;


        if (paidAmount <= 0) {

            alert("Please enter the paid amount.");

            return;
        }


        if (paidAmount >= total) {

            alert(
                "For Partial payment, paid amount must be less than total."
            );

            return;
        }


        udhaarAmount =
            total - paidAmount;

    }


    /* =========================
       FINAL STOCK VALIDATION
    ========================= */

    for (const item of billItems) {

        const product =
            products.find(
                p => String(p.id) === String(item.productId)
            );


        if (!product) {

            alert(
                `Product "${item.name}" no longer exists.`
            );

            return;
        }


        if (Number(product.stock) < Number(item.quantity)) {

            alert(
                `Not enough stock for ${item.name}.`
            );

            return;
        }

    }


    /* =========================
       UPDATE STOCK
    ========================= */

    billItems.forEach(item => {

        const product =
            products.find(
                p => String(p.id) === String(item.productId)
            );


        product.stock =
            Number(product.stock) -
            Number(item.quantity);

    });


    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );


    /* =========================
       UPDATE CUSTOMER UDHAAR
    ========================= */

    if (customerId && udhaarAmount > 0) {

        const customer =
            customers.find(
                c => String(c.id) === String(customerId)
            );


        if (customer) {

            customer.udhaar =
                Number(customer.udhaar || 0) +
                Number(udhaarAmount);

        }

    }


    localStorage.setItem(
        "customers",
        JSON.stringify(customers)
    );


    /* =========================
       CREATE BILL
    ========================= */

    const bill = {

        id:
            "BILL-" +
            Date.now(),

        date:
            new Date().toISOString(),

        customerId:
            customerId || null,

        items:
            billItems.map(item => ({
                productId: item.productId,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                unit: item.unit,
                total: item.total
            })),

        subtotal:
            subtotal,

        discount:
            discount,

        total:
            total,

        paymentMethod:
            paymentMethod,

        paidAmount:
            paidAmount,

        udhaarAmount:
            udhaarAmount

    };


    bills.push(bill);


    localStorage.setItem(
        "bills",
        JSON.stringify(bills)
    );


    /* =========================
       PREPARE PRINT BILL
    ========================= */

    preparePrintBill(
        bill,
        customerId
    );


    alert(
        `Bill generated successfully!\n\nBill ID: ${bill.id}`
    );


    /* =========================
       RESET
    ========================= */

    clearBill(false);


    /* =========================
       OPTIONAL PRINT
    ========================= */

    setTimeout(() => {

        const printNow =
            confirm(
                "Bill generated successfully.\n\nDo you want to print the bill?"
            );

        if (printNow) {

            window.print();

        }

    }, 200);

}


/* =========================
   PREPARE PRINT BILL
========================= */

function preparePrintBill(bill, customerId) {

    document.getElementById("printBillId").textContent =
        bill.id;


    document.getElementById("printDate").textContent =
        new Date(bill.date).toLocaleString();


    let customerName =
        "Walk-in Customer";


    if (customerId) {

        const customer =
            customers.find(
                c => String(c.id) === String(customerId)
            );


        if (customer) {

            customerName =
                `${customer.name} (${customer.mobile})`;

        }

    }


    document.getElementById("printCustomer").textContent =
        customerName;


    const printItems =
        document.getElementById("printItems");


    printItems.innerHTML = "";


    bill.items.forEach(item => {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>
                ${escapeHTML(item.name)}
            </td>

            <td style="text-align:center;">
                ${item.quantity}
            </td>

            <td style="text-align:center;">
                ₹${item.price.toFixed(2)}
            </td>

            <td style="text-align:right;">
                ₹${item.total.toFixed(2)}
            </td>

        `;


        printItems.appendChild(row);

    });


    document.getElementById("printSubtotal").textContent =
        bill.subtotal.toFixed(2);


    document.getElementById("printDiscount").textContent =
        bill.discount.toFixed(2);


    document.getElementById("printTotal").textContent =
        bill.total.toFixed(2);


    document.getElementById("printPayment").textContent =
        bill.paymentMethod;


    document.getElementById("printUdhaar").textContent =
        bill.udhaarAmount.toFixed(2);

}


/* =========================
   CLEAR BILL
========================= */

function clearBill(showConfirm = true) {

    if (
        showConfirm &&
        billItems.length > 0
    ) {

        const confirmClear =
            confirm(
                "Are you sure you want to clear this bill?"
            );


        if (!confirmClear) {

            return;

        }

    }


    billItems = [];

    document.getElementById("customerSelect").value = "";

    document.getElementById("productSelect").value = "";

    document.getElementById("quantity").value = 1;

    document.getElementById("discount").value = 0;

    document.getElementById("paidAmount").value = 0;

    document.querySelector(
        'input[name="paymentMethod"][value="Cash"]'
    ).checked = true;


    document.getElementById(
        "partialPaymentBox"
    ).style.display = "none";


    renderBillItems();

    calculateTotal();

    loadProducts();

}


/* =========================
   ESCAPE HTML
========================= */

function escapeHTML(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}