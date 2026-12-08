// ===============================
// LOGIN CHECK
// ===============================

if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "index.html";
}


// ===============================
// CUSTOMER DATA
// ===============================

let customers =
    JSON.parse(localStorage.getItem("customers")) || [];


// ===============================
// PAGE LOAD
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    displayCustomers();

    document
        .getElementById("customerForm")
        .addEventListener("submit", saveCustomer);

});


// ===============================
// LOGOUT
// ===============================

function logout() {

    localStorage.removeItem("isLoggedIn");

    window.location.href = "index.html";
}


// ===============================
// OPEN MODAL
// ===============================

function openCustomerModal() {

    document.getElementById("customerModal").style.display =
        "flex";

    document.getElementById("customerModalTitle").innerText =
        "Add Customer";

    document.getElementById("customerForm").reset();

    document.getElementById("editCustomerId").value = "";

    document.getElementById("customerUdhaar").value = 0;
}


// ===============================
// CLOSE MODAL
// ===============================

function closeCustomerModal() {

    document.getElementById("customerModal").style.display =
        "none";
}


// ===============================
// SAVE CUSTOMER
// ===============================

function saveCustomer(event) {

    event.preventDefault();


    const name =
        document.getElementById("customerName")
        .value
        .trim();

    const mobile =
        document.getElementById("customerMobile")
        .value
        .trim();

    const udhaar =
        Number(
            document.getElementById("customerUdhaar").value
        );


    const editId =
        document.getElementById("editCustomerId").value;


    // VALIDATION

    if (!name || !mobile) {

        alert("Please fill all customer details.");

        return;
    }


    if (!/^[0-9]{10}$/.test(mobile)) {

        alert("Please enter a valid 10 digit mobile number.");

        return;
    }


    // EDIT

    if (editId) {

        const index = customers.findIndex(
            customer =>
                String(customer.id) === String(editId)
        );


        if (index !== -1) {

            customers[index].name = name;

            customers[index].mobile = mobile;

            customers[index].udhaar = udhaar;

        }

    }


    // ADD

    else {

        const newCustomer = {

            id: Date.now(),

            name: name,

            mobile: mobile,

            udhaar: udhaar

        };


        customers.push(newCustomer);

    }


    // SAVE

    localStorage.setItem(
        "customers",
        JSON.stringify(customers)
    );


    closeCustomerModal();

    displayCustomers();

    alert("Customer saved successfully! ✅");
}


// ===============================
// DISPLAY CUSTOMERS
// ===============================

function displayCustomers() {

    const tableBody =
        document.getElementById("customerTableBody");


    const search =
        document.getElementById("searchCustomer")
        .value
        .toLowerCase();


    const filteredCustomers =
        customers.filter(customer =>

            customer.name
                .toLowerCase()
                .includes(search)

            ||

            customer.mobile.includes(search)

        );


    tableBody.innerHTML = "";


    document.getElementById("customerCount").innerText =
        filteredCustomers.length + " Customers";


    document.getElementById("totalCustomers").innerText =
        customers.length;


    // TOTAL UDHAAR

    let totalUdhaar = 0;


    customers.forEach(customer => {

        totalUdhaar += Number(customer.udhaar || 0);

    });


    document.getElementById("totalUdhaar").innerText =
        "₹" + totalUdhaar;


    // EMPTY

    if (filteredCustomers.length === 0) {

        tableBody.innerHTML = `

            <tr>

                <td colspan="5" class="empty-table">

                    No customers found.

                </td>

            </tr>

        `;

        return;
    }


    // DISPLAY

    filteredCustomers.forEach(customer => {

        const udhaar =
            Number(customer.udhaar || 0);


        let status;

        let statusClass;


        if (udhaar > 0) {

            status = "Pending";

            statusClass = "low";

        } else {

            status = "Clear";

            statusClass = "available";

        }


        tableBody.innerHTML += `

            <tr>

                <td>
                    <strong>
                        ${customer.name}
                    </strong>
                </td>

                <td>
                    ${customer.mobile}
                </td>

                <td>
                    ₹${udhaar}
                </td>

                <td>

                    <span
                        class="status ${statusClass}">
                        ${status}
                    </span>

                </td>

                <td>

                    <button
                        class="edit-btn"
                        onclick="editCustomer(${customer.id})">
                        ✏️
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteCustomer(${customer.id})">
                        🗑️
                    </button>

                </td>

            </tr>

        `;

    });

}


// ===============================
// EDIT CUSTOMER
// ===============================

function editCustomer(id) {

    const customer =
        customers.find(
            customer => customer.id === id
        );


    if (!customer) {
        return;
    }


    document.getElementById("customerModal").style.display =
        "flex";


    document.getElementById("customerModalTitle").innerText =
        "Edit Customer";


    document.getElementById("editCustomerId").value =
        customer.id;


    document.getElementById("customerName").value =
        customer.name;


    document.getElementById("customerMobile").value =
        customer.mobile;


    document.getElementById("customerUdhaar").value =
        customer.udhaar;

}


// ===============================
// DELETE CUSTOMER
// ===============================

function deleteCustomer(id) {

    const customer =
        customers.find(
            customer => customer.id === id
        );


    if (!customer) {
        return;
    }


    if (
        !confirm(
            `Delete "${customer.name}"?`
        )
    ) {
        return;
    }


    customers =
        customers.filter(
            customer => customer.id !== id
        );


    localStorage.setItem(
        "customers",
        JSON.stringify(customers)
    );


    displayCustomers();
}