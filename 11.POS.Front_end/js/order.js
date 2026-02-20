console.log("Load Order JS");

const customerApi = "http://localhost:8080/api/v1/customer";
const itemApi = "http://localhost:8080/api/v1/item";
const orderApi = "http://localhost:8080/api/v1/order";

let cart = [];

// Load all items
function loadItems() {
    $.ajax({
        url: itemApi,
        method: "GET",
        success: function(items) {
            const select = $("#selectItem");
            select.empty();
            select.append('<option value="">-- Select Item --</option>');
            items.forEach(item => {
                // Store item info in data attributes
                select.append(`<option value="${item.itemId}" data-name="${item.itemName}" data-price="${item.sellPrice}" data-qty="${item.qty}">
                    ${item.itemName}
                </option>`);
            });
            // Clear auto-fill fields
            $("#itemName").text("");
            $("#availableQty").text("");
            $("#itemPrice").text("");
        },
        error: function(err) {
            console.error("Error loading items:", err);
        }
    });
}

// Auto-fill item details when selection changes
$("#selectItem").change(function() {
    const selected = $("#selectItem option:selected");
    if (!selected.val()) {
        $("#itemName").text("");
        $("#availableQty").text("");
        $("#itemPrice").text("");
        return;
    }
    $("#itemName").text(selected.data("name"));
    $("#availableQty").text(selected.data("qty"));
    $("#itemPrice").text(selected.data("price"));
});

// Select customer by ID
$("#searchBtn").click(function() {
    const id = $("#searchCustomer").val();
    if (!id) return alert("Enter Customer ID!");

    $.ajax({
        url: `${customerApi}/${id}`,
        method: "GET",
        success: function(cust) {
            $("#cusid").text(cust.id);
            $("#cusname").text(cust.name);
            $("#cusaddress").text(cust.address);
        },
        error: function(err) {
            alert("Customer not found!");
        }
    });
});

// Add item to cart
$("#addToCartBtn").click(function() {
    const selected = $("#selectItem option:selected");
    const qty = parseInt($("#orderQty").val());

    if (!selected.val()) return alert("Select an item!");
    if (!qty || qty <= 0) return alert("Enter valid quantity!");

    const availableQty = parseInt(selected.data("qty"));
    if (qty > availableQty) return alert("Qty exceeds stock!");

    const existing = cart.find(i => i.id === selected.val());
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({
            id: selected.val(),
            name: selected.data("name"),
            qty: qty,
            price: parseFloat(selected.data("price"))
        });
    }

    renderCart();
    $("#orderQty").val("");
    $("#selectItem").val("");
    $("#itemName").text("");
    $("#availableQty").text("");
    $("#itemPrice").text("");
});

// Render cart table
function renderCart() {
    const tbody = $("#cartTable");
    tbody.empty();
    let total = 0;
    cart.forEach(item => {
        const rowTotal = item.qty * item.price;
        total += rowTotal;
        tbody.append(`<tr>
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.qty}</td>
            <td>${item.price}</td>
            <td>${rowTotal}</td>
        </tr>`);
    });
    $("#grandTotal").text(total.toFixed(2));
}

// Place Order
$("#placeOrderBtn").click(function() {
    const customerId = $("#cusid").text();
    if (!customerId) return alert("Select customer!");
    if (cart.length === 0) return alert("Cart is empty!");

    const orderDTO = {
        orderId: "ORD-" + new Date().getTime(),
        customerId: customerId,
        total: cart.reduce((sum, i) => sum + i.qty * i.price, 0),
        orderDetails: cart.map(i => ({ itemId: i.id, qty: i.qty, price: i.price }))
    };

    $.ajax({
        url: orderApi,
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(orderDTO),
        success: function() {
            alert("Order completed!");

            // Clear cart & customer info
            cart = [];
            renderCart();
            $("#cusid").text("");
            $("#cusname").text("");
            $("#cusaddress").text("");

            // Clear item selection
            $("#selectItem").val("");
            $("#itemName").text("");
            $("#availableQty").text("");
            $("#itemPrice").text("");

            // Reload items to reflect updated stock
            loadItems();
        },
        error: function(err) {
            alert("Failed to place order!");
            console.error(err);
        }
    });
});

// Initial load
$(document).ready(function() {
    loadItems();
});
