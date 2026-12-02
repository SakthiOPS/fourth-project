// Variable to store the price of the selected product
let currentProductPrice = 0;

// Wait for the HTML to load completely
document.addEventListener('DOMContentLoaded', () => {

    // 1. LOGIN FORM LOGIC
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Hide Login, Show Dashboard
            document.getElementById('loginContainer').style.display = 'none';
            const dashboard = document.getElementById('dashboardSection');
            if (dashboard) {
                dashboard.classList.remove('id-hidden');
                dashboard.style.display = 'block';
            }
        });
    }

    // 2. ORDER FORM LOGIC
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const payAmount = parseInt(document.getElementById('payAmount').value);

            // Validation
            if (payAmount >= currentProductPrice) {
                alert("✅ Order Success! Your order has been placed successfully.");
                location.reload(); // Refresh to reset
            } else {
                alert("❌ Order Rejected! Insufficient amount paid.");
            }
        });
    }
});

// 3. TAB NAVIGATION LOGIC
function showTab(tabId) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.style.display = 'none';
    });

    // Show the targeted tab
    const target = document.getElementById(tabId);
    if (target) {
        target.style.display = 'block';
    }

    // Hide Checkout if user switches back to other tabs
    document.getElementById('checkoutForm').style.display = 'none';
}

// 4. CHECKOUT NAVIGATION LOGIC
function showCheckout(productName, price) {
    currentProductPrice = price;

    // Hide all contents to show only the form
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.style.display = 'none';
    });

    // Show Checkout Form
    const checkout = document.getElementById('checkoutForm');
    if (checkout) {
        checkout.style.display = 'block';
    }

    console.log("Ordering: " + productName + " | Price: " + price);
}