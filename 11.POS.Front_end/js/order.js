const customerApi = "http://localhost:8080/api/v1/customer";
const itemApi = "http://localhost:8080/api/v1/item";
const orderApi = "http://localhost:8080/api/v1/order";

let cart = [];

$(document).ready(function() {
    loadItems();
    loadAllOrders();
});

function loadAllOrders() {
    $.ajax({
        url: orderApi,
        method: "GET",
        success: function(response) {
            const orders = response.data;
            const tbody = $("#orderHistoryTable tbody");
            tbody.empty();

            if (!orders || orders.length === 0) {
                tbody.append(`<tr><td colspan="5">No orders found</td></tr>`);
                return;
            }

            orders.forEach(order => {
                const itemsList = order.orderDetails && order.orderDetails.length > 0
                    ? order.orderDetails.map(i => i.itemId).join(", ")
                    : "N/A";

                const totalQty = order.orderDetails && order.orderDetails.length > 0
                    ? order.orderDetails.reduce((sum, i) => sum + i.qty, 0)
                    : 0;

                tbody.append(`
                    <tr>
                        <td>${order.orderId}</td>
                        <td>${order.customerId}</td>
                        <td>${itemsList}</td>
                        <td>${totalQty}</td>
                        <td>${order.total.toFixed(2)}</td>
                    </tr>
                `);
            });
        },
        error: function(xhr) {
            console.error("Error loading all orders:", xhr);
        }
    });
}

function loadItems() {
    $.ajax({
        url: itemApi,
        method: "GET",
        success: function(response) {
            const items = response.data;
            const select = $("#selectItem");
            select.empty();
            select.append('<option value="">-- Select Item --</option>');

            items.forEach(item => {
                select.append(`
                    <option value="${item.itemId}" 
                        data-name="${item.itemName}" 
                        data-price="${item.sellPrice}" 
                        data-qty="${item.qty}">
                        ${item.itemName}
                    </option>
                `);
            });
        },
        error: function(xhr) {
            console.error("Error loading items:", xhr);
        }
    });
}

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

$("#searchBtn").click(function() {
    const id = $("#searchCustomer").val();
    if (!id) {
        alert("Enter Customer ID!");
        return;
    }

    $.ajax({
        url: `${customerApi}/${id}`,
        method: "GET",
        success: function(response) {
            const cust = response.data;
            $("#cusid").text(cust.id);
            $("#cusname").text(cust.name);
            $("#cusaddress").text(cust.address);
        },
        error: function(xhr) {
            alert("Customer not found!");
            $("#cusid").text("");
            $("#cusname").text("");
            $("#cusaddress").text("");
        }
    });
});

$("#addToCartBtn").click(function() {
    const selected = $("#selectItem option:selected");
    const qty = parseInt($("#orderQty").val());

    if (!selected.val()) {
        alert("Select an item!");
        return;
    }
    if (!qty || qty <= 0) {
        alert("Enter valid quantity!");
        return;
    }

    const availableQty = parseInt(selected.data("qty"));
    if (qty > availableQty) {
        alert("Qty exceeds stock!");
        return;
    }

    const existing = cart.find(i => i.id === selected.val());
    if (existing) {
        if((existing.qty + qty) > availableQty) {
            alert("Total cart qty exceeds stock!");
            return;
        }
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
    clearItemFields();
});

function renderCart() {
    const tbody = $("#cartTable");
    tbody.empty();

    let total = 0;
    cart.forEach((item, index) => {
        const rowTotal = item.qty * item.price;
        total += rowTotal;

        tbody.append(`
            <tr>
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.qty}</td>
                <td>${item.price.toFixed(2)}</td>
                <td>${rowTotal.toFixed(2)}</td>
            </tr>
        `);
    });

    $("#grandTotal").text(total.toFixed(2));
}

$("#placeOrderBtn").click(function() {
    const customerId = $("#cusid").text();
    if (!customerId) {
        alert("Please select/search a customer first!");
        return;
    }
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    const orderDTO = {
        customerId: customerId,
        total: parseFloat($("#grandTotal").text()),
        orderDetails: cart.map(i => ({
            itemId: i.id,
            qty: i.qty,
            price: i.price
        }))
    };

    $.ajax({
        url: orderApi,
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(orderDTO),
        success: function(res) {
            alert(res.message || "Order Placed Successfully!");
            cart = [];
            renderCart();
            resetOrderPage();
            loadItems();
            loadAllOrders();
        },
        error: function(xhr) {
            if (xhr.responseJSON && xhr.responseJSON.message) {
                alert("Order Failed: " + xhr.responseJSON.message);
            } else {
                alert("Failed to place order!");
            }
        }
    });
});

function clearItemFields() {
    $("#orderQty").val("");
    $("#selectItem").val("");
    $("#itemName").text("");
    $("#availableQty").text("");
    $("#itemPrice").text("");
}

function resetOrderPage() {
    $("#cusid").text("");
    $("#cusname").text("");
    $("#cusaddress").text("");
    $("#searchCustomer").val("");
    clearItemFields();
}