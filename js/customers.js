let customers = JSON.parse(localStorage.getItem("customers")) || [];



/* =====================================
   PAGE LOAD
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    displayCustomers();


    const searchInput =
        document.getElementById("customerSearch");

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            searchCustomers
        );

    }


    const customerForm =
        document.getElementById("customerForm");

    if (customerForm) {

        customerForm.addEventListener(
            "submit",
            saveCustomer
        );

    }


    const customerModal =
        document.getElementById("customerModal");

    if (customerModal) {

        customerModal.addEventListener(
            "click",
            function (event) {

                if (event.target === customerModal) {

                    closeCustomerModal();

                }

            }
        );

    }


    const paymentModal =
        document.getElementById("paymentModal");

    if (paymentModal) {

        paymentModal.addEventListener(
            "click",
            function (event) {

                if (event.target === paymentModal) {

                    closePaymentModal();

                }

            }
        );

    }

});



/* =====================================
   SAVE TO LOCAL STORAGE
===================================== */

function saveCustomers() {

    localStorage.setItem(
        "customers",
        JSON.stringify(customers)
    );

}



/* =====================================
   DISPLAY CUSTOMERS
===================================== */

function displayCustomers(list = customers) {

    const tableBody =
        document.getElementById(
            "customersTableBody"
        );


    const emptyCustomers =
        document.getElementById(
            "emptyCustomers"
        );


    if (!tableBody) return;


    tableBody.innerHTML = "";


    let totalUdhaar = 0;


    customers.forEach(function (customer) {

        totalUdhaar +=
            Number(customer.udhaar || 0);

    });


    const totalCustomers =
        document.getElementById(
            "totalCustomers"
        );


    const totalUdhaarElement =
        document.getElementById(
            "totalUdhaar"
        );


    if (totalCustomers) {

        totalCustomers.textContent =
            customers.length;

    }


    if (totalUdhaarElement) {

        totalUdhaarElement.textContent =
            "₹" + totalUdhaar.toFixed(2);

    }



    if (list.length === 0) {

        if (emptyCustomers) {

            emptyCustomers.style.display =
                "block";

        }

        return;

    }


    if (emptyCustomers) {

        emptyCustomers.style.display =
            "none";

    }



    list.forEach(function (customer) {

        const row =
            document.createElement("tr");


        const udhaar =
            Number(customer.udhaar || 0);


        let paymentButton = "";


        if (udhaar > 0) {

            paymentButton = `

                <button
                    class="btn-primary"
                    type="button"
                    onclick="openPaymentModal(${customer.id})"
                >
                    💰 Pay
                </button>

            `;

        }


        row.innerHTML = `

            <td>

                <strong>
                    ${escapeHTML(customer.name)}
                </strong>

            </td>


            <td>
                ${escapeHTML(customer.mobile)}
            </td>


            <td>

                <span
                    style="
                        color:${udhaar > 0 ? "#dc2626" : "#16a34a"};
                        font-weight:600;
                    "
                >

                    ₹${udhaar.toFixed(2)}

                </span>

            </td>


            <td>

                <div
                    style="
                        display:flex;
                        gap:7px;
                        flex-wrap:wrap;
                    "
                >

                    ${paymentButton}


                    <button
                        class="btn-secondary"
                        type="button"
                        onclick="editCustomer(${customer.id})"
                    >
                        ✏️ Edit
                    </button>


                    <button
                        class="delete-btn"
                        type="button"
                        onclick="deleteCustomer(${customer.id})"
                    >
                        🗑️
                    </button>

                </div>

            </td>

        `;


        tableBody.appendChild(row);

    });

}



/* =====================================
   SEARCH CUSTOMERS
===================================== */

function searchCustomers() {

    const input =
        document.getElementById(
            "customerSearch"
        );


    if (!input) return;


    const search =
        input.value
            .toLowerCase()
            .trim();


    const filtered =
        customers.filter(function (customer) {

            return (

                customer.name
                    .toLowerCase()
                    .includes(search)

                ||

                customer.mobile
                    .includes(search)

            );

        });


    displayCustomers(filtered);

}



/* =====================================
   OPEN ADD CUSTOMER MODAL
===================================== */

function openCustomerModal() {

    const modal =
        document.getElementById(
            "customerModal"
        );


    const form =
        document.getElementById(
            "customerForm"
        );


    if (!modal || !form) {

        alert(
            "Customer form could not be loaded."
        );

        return;

    }


    form.reset();


    document.getElementById(
        "customerId"
    ).value = "";


    document.getElementById(
        "modalTitle"
    ).textContent =
        "Add Customer";


    modal.style.display =
        "flex";

}



/* =====================================
   CLOSE CUSTOMER MODAL
===================================== */

function closeCustomerModal() {

    const modal =
        document.getElementById(
            "customerModal"
        );


    if (modal) {

        modal.style.display =
            "none";

    }

}



/* =====================================
   SAVE / UPDATE CUSTOMER
===================================== */

function saveCustomer(event) {

    event.preventDefault();


    const id =
        document.getElementById(
            "customerId"
        ).value;


    const name =
        document.getElementById(
            "customerName"
        ).value
        .trim();


    const mobile =
        document.getElementById(
            "customerMobile"
        ).value
        .trim();


    if (!name) {

        alert(
            "Please enter customer name."
        );

        return;

    }


    if (!/^\d{10}$/.test(mobile)) {

        alert(
            "Please enter a valid 10-digit mobile number."
        );

        return;

    }



    /* UPDATE */

    if (id) {

        const customer =
            customers.find(function (c) {

                return String(c.id) ===
                    String(id);

            });


        if (customer) {

            customer.name = name;

            customer.mobile = mobile;

        }

    }


    /* ADD */

    else {

        customers.push({

            id: Date.now(),

            name: name,

            mobile: mobile,

            udhaar: 0

        });

    }


    saveCustomers();

    displayCustomers();

    closeCustomerModal();

}



/* =====================================
   EDIT CUSTOMER
===================================== */

function editCustomer(id) {

    const customer =
        customers.find(function (c) {

            return String(c.id) ===
                String(id);

        });


    if (!customer) return;


    document.getElementById(
        "customerId"
    ).value =
        customer.id;


    document.getElementById(
        "customerName"
    ).value =
        customer.name;


    document.getElementById(
        "customerMobile"
    ).value =
        customer.mobile;


    document.getElementById(
        "modalTitle"
    ).textContent =
        "Edit Customer";


    document.getElementById(
        "customerModal"
    ).style.display =
        "flex";

}



/* =====================================
   DELETE CUSTOMER
===================================== */

function deleteCustomer(id) {

    const customer =
        customers.find(function (c) {

            return String(c.id) ===
                String(id);

        });


    if (!customer) return;


    const udhaar =
        Number(customer.udhaar || 0);


    if (udhaar > 0) {

        alert(
            "This customer has pending Udhaar. Please settle the payment before deleting the customer."
        );

        return;

    }


    const confirmed =
        confirm(
            "Are you sure you want to delete " +
            customer.name +
            "?"
        );


    if (!confirmed) return;


    customers =
        customers.filter(function (c) {

            return String(c.id) !==
                String(id);

        });


    saveCustomers();

    displayCustomers();

}



/* =====================================
   OPEN PAYMENT MODAL
===================================== */

function openPaymentModal(id) {

    const customer =
        customers.find(function (c) {

            return String(c.id) ===
                String(id);

        });


    if (!customer) {

        alert("Customer not found.");

        return;

    }


    const pending =
        Number(customer.udhaar || 0);


    if (pending <= 0) {

        alert(
            "This customer has no pending Udhaar."
        );

        return;

    }


    document.getElementById(
        "paymentCustomerId"
    ).value =
        customer.id;


    document.getElementById(
        "paymentCustomerName"
    ).textContent =
        customer.name;


    document.getElementById(
        "paymentPendingAmount"
    ).textContent =
        "₹" + pending.toFixed(2);


    document.getElementById(
        "paymentAmount"
    ).value = "";


    document.getElementById(
        "paymentModal"
    ).style.display =
        "flex";

}



/* =====================================
   CLOSE PAYMENT MODAL
===================================== */

function closePaymentModal() {

    const modal =
        document.getElementById(
            "paymentModal"
        );


    if (modal) {

        modal.style.display =
            "none";

    }

}



/* =====================================
   SETTLE UDHAAR
===================================== */

function settleUdhaar() {

    const id =
        document.getElementById(
            "paymentCustomerId"
        ).value;


    const payment =
        Number(
            document.getElementById(
                "paymentAmount"
            ).value
        );


    const customer =
        customers.find(function (c) {

            return String(c.id) ===
                String(id);

        });


    if (!customer) {

        alert(
            "Customer not found."
        );

        return;

    }


    const pending =
        Number(customer.udhaar || 0);


    if (!payment || payment <= 0) {

        alert(
            "Please enter a valid payment amount."
        );

        return;

    }


    if (payment > pending) {

        alert(
            "Payment cannot be greater than pending Udhaar of ₹" +
            pending.toFixed(2)
        );

        return;

    }


    /* UPDATE UDHAAR */

    customer.udhaar =
        pending - payment;


    /* FIX FLOATING POINT */

    if (Math.abs(customer.udhaar) < 0.01) {

        customer.udhaar = 0;

    }


    saveCustomers();



    /* PAYMENT HISTORY */

    let payments =
        JSON.parse(
            localStorage.getItem(
                "udhaarPayments"
            )
        ) || [];


    payments.push({

        id: Date.now(),

        customerId:
            customer.id,

        customerName:
            customer.name,

        amount:
            payment,

        date:
            new Date().toISOString(),

        remainingUdhaar:
            customer.udhaar

    });


    localStorage.setItem(
        "udhaarPayments",
        JSON.stringify(payments)
    );


    closePaymentModal();

    displayCustomers();


    alert(
        "Payment recorded successfully!\n\n" +

        "Paid: ₹" +
        payment.toFixed(2) +

        "\nRemaining Udhaar: ₹" +
        customer.udhaar.toFixed(2)
    );

}



/* =====================================
   ESCAPE HTML
===================================== */

function escapeHTML(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}