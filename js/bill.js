document.addEventListener("DOMContentLoaded", () => {

    const bills = JSON.parse(localStorage.getItem("bills")) || [];
    const customers = JSON.parse(localStorage.getItem("customers")) || [];

    if (bills.length === 0) {
        document.getElementById("billItems").innerHTML = `
            <tr>
                <td colspan="4" style="text-align:center;">
                    No bill found
                </td>
            </tr>
        `;

        return;
    }

    // Get latest bill
    const bill = bills[bills.length - 1];

    // Bill number
    document.getElementById("billNumber").textContent =
        "DS-" + String(bill.id).slice(-6);

    // Date
    const billDate = new Date(bill.date);

    document.getElementById("billDate").textContent =
        billDate.toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });


    // Customer
    if (bill.customerId) {

        const customer = customers.find(
            c => String(c.id) === String(bill.customerId)
        );

        if (customer) {

            document.getElementById("customerName").textContent =
                customer.name || "Customer";

            document.getElementById("customerMobile").textContent =
                customer.mobile || "-";
        }
    }


    // Items
    const itemsContainer = document.getElementById("billItems");

    itemsContainer.innerHTML = "";


    if (bill.items && bill.items.length > 0) {

        bill.items.forEach(item => {

            const quantity =
                item.quantity ?? item.qty ?? 0;

            const price =
                item.price ?? 0;

            const itemTotal =
                item.total ?? (quantity * price);

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${item.name || "Product"}</td>

                <td>
                    ${quantity}
                    ${item.unit ? item.unit : ""}
                </td>

                <td>
                    ₹${Number(price).toFixed(2)}
                </td>

                <td>
                    ₹${Number(itemTotal).toFixed(2)}
                </td>
            `;

            itemsContainer.appendChild(row);

        });

    }


    // Summary
    document.getElementById("subtotal").textContent =
        Number(bill.subtotal || 0).toFixed(2);

    document.getElementById("discount").textContent =
        Number(bill.discount || 0).toFixed(2);

    document.getElementById("total").textContent =
        Number(bill.total || 0).toFixed(2);


    // Payment
    document.getElementById("paymentMethod").textContent =
        formatPaymentMethod(bill.paymentMethod);

    document.getElementById("paidAmount").textContent =
        Number(bill.paidAmount || 0).toFixed(2);

    document.getElementById("udhaarAmount").textContent =
        Number(bill.udhaarAmount || 0).toFixed(2);

});


function formatPaymentMethod(method) {

    if (!method) {
        return "-";
    }

    switch (method.toLowerCase()) {

        case "cash":
            return "Cash";

        case "upi":
            return "UPI";

        case "udhaar":
            return "Udhaar";

        case "partial":
            return "Partial Payment";

        default:
            return method;
    }
}