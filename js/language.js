const translations = {

    en: {

        dashboard: "Dashboard",
        newBill: "New Bill",
        products: "Products",
        customers: "Customers",
        inventory: "Inventory",
        reports: "Reports",

        manageProducts: "Products",
        searchProducts: "Search products...",
        productName: "Product Name",
        category: "Category",
        price: "Price",
        unit: "Unit",
        stock: "Stock",
        actions: "Actions",
        lowStockLimit: "Low Stock Limit",
        cancel: "Cancel",
        saveProduct: "Save Product",

        manageCustomers: "Customers",
        addCustomer: "Add Customer",
        totalCustomers: "Total Customers",
        totalUdhaar: "Total Pending Udhaar",
        searchCustomers: "Search customer...",
        customerName: "Customer Name",
        mobile: "Mobile",
        udhaar: "Udhaar",

        addProduct: "Add Product",
        product: "Product",
        quantity: "Quantity",
        add: "Add",
        billItems: "Bill Items",
        noItems: "No items added yet",
        billSummary: "Bill Summary",
        subtotal: "Subtotal",
        discount: "Discount",
        total: "Total",
        payment: "Payment",
        cash: "Cash",
        upi: "UPI",
        partial: "Partial",
        paidAmount: "Paid Amount",
        clear: "Clear",
        generateBill: "Generate Bill",
        selectCustomer: "Select Customer",
        customerDetails: "Customer Details",
        createBillDescription:
            "Create a quick bill for your customer"

    },


    mr: {

        dashboard: "डॅशबोर्ड",
        newBill: "नवीन बिल",
        products: "उत्पादने",
        customers: "ग्राहक",
        inventory: "इन्व्हेंटरी",
        reports: "रिपोर्ट्स",

        manageProducts: "उत्पादने",
        searchProducts: "उत्पादन शोधा...",
        productName: "उत्पादनाचे नाव",
        category: "श्रेणी",
        price: "किंमत",
        unit: "युनिट",
        stock: "स्टॉक",
        actions: "कृती",
        lowStockLimit: "कमी स्टॉक मर्यादा",
        cancel: "रद्द करा",
        saveProduct: "उत्पादन जतन करा",

        manageCustomers: "ग्राहक",
        addCustomer: "ग्राहक जोडा",
        totalCustomers: "एकूण ग्राहक",
        totalUdhaar: "एकूण प्रलंबित उधार",
        searchCustomers: "ग्राहक शोधा...",
        customerName: "ग्राहकाचे नाव",
        mobile: "मोबाईल",
        udhaar: "उधार",

        addProduct: "उत्पादन जोडा",
        product: "उत्पादन",
        quantity: "प्रमाण",
        add: "जोडा",
        billItems: "बिलमधील वस्तू",
        noItems: "अजून कोणतीही वस्तू जोडलेली नाही",
        billSummary: "बिल सारांश",
        subtotal: "एकूण",
        discount: "सूट",
        total: "एकूण रक्कम",
        payment: "पेमेंट",
        cash: "रोख",
        upi: "UPI",
        partial: "अंशतः",
        paidAmount: "भरलेली रक्कम",
        clear: "साफ करा",
        generateBill: "बिल तयार करा",
        selectCustomer: "ग्राहक निवडा",
        customerDetails: "ग्राहकाची माहिती",
        createBillDescription:
            "ग्राहकासाठी नवीन बिल तयार करा"

    },


    hi: {

        dashboard: "डैशबोर्ड",
        newBill: "नया बिल",
        products: "उत्पाद",
        customers: "ग्राहक",
        inventory: "इन्वेंटरी",
        reports: "रिपोर्ट्स",

        manageProducts: "उत्पाद",
        searchProducts: "उत्पाद खोजें...",
        productName: "उत्पाद का नाम",
        category: "श्रेणी",
        price: "कीमत",
        unit: "इकाई",
        stock: "स्टॉक",
        actions: "कार्य",
        lowStockLimit: "कम स्टॉक सीमा",
        cancel: "रद्द करें",
        saveProduct: "उत्पाद सेव करें",

        manageCustomers: "ग्राहक",
        addCustomer: "ग्राहक जोड़ें",
        totalCustomers: "कुल ग्राहक",
        totalUdhaar: "कुल लंबित उधार",
        searchCustomers: "ग्राहक खोजें...",
        customerName: "ग्राहक का नाम",
        mobile: "मोबाइल",
        udhaar: "उधार",

        addProduct: "उत्पाद जोड़ें",
        product: "उत्पाद",
        quantity: "मात्रा",
        add: "जोड़ें",
        billItems: "बिल की वस्तुएं",
        noItems: "अभी कोई वस्तु नहीं जोड़ी गई",
        billSummary: "बिल सारांश",
        subtotal: "उप-योग",
        discount: "छूट",
        total: "कुल राशि",
        payment: "भुगतान",
        cash: "नकद",
        upi: "UPI",
        partial: "आंशिक",
        paidAmount: "भुगतान की गई राशि",
        clear: "साफ करें",
        generateBill: "बिल बनाएं",
        selectCustomer: "ग्राहक चुनें",
        customerDetails: "ग्राहक विवरण",
        createBillDescription:
            "ग्राहक के लिए नया बिल बनाएं"

    }

};



/* =====================================
   CHANGE LANGUAGE
===================================== */

function changeLanguage(language) {

    localStorage.setItem(
        "selectedLanguage",
        language
    );

    applyLanguage();

}



/* =====================================
   APPLY LANGUAGE
===================================== */

function applyLanguage() {

    const language =
        localStorage.getItem(
            "selectedLanguage"
        ) || "en";


    const data =
        translations[language] ||
        translations.en;


    /* TEXT */

    document
        .querySelectorAll("[data-i18n]")
        .forEach(function (element) {

            const key =
                element.getAttribute(
                    "data-i18n"
                );


            if (data[key]) {

                element.textContent =
                    data[key];

            }

        });



    /* PLACEHOLDER */

    document
        .querySelectorAll(
            "[data-i18n-placeholder]"
        )
        .forEach(function (element) {

            const key =
                element.getAttribute(
                    "data-i18n-placeholder"
                );


            if (data[key]) {

                element.placeholder =
                    data[key];

            }

        });



    /* SELECT LANGUAGE */

    const selector =
        document.getElementById(
            "languageSelector"
        );


    if (selector) {

        selector.value =
            language;

    }

}



/* =====================================
   RUN ON PAGE LOAD
===================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        applyLanguage();

    }
);