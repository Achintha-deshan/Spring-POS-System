const apiUrl = "http://localhost:8080/api/v1/item";

$(document).ready(function() {
    loadItems();
});

function loadItems(){
    $.ajax({
        url: apiUrl,
        method: "GET",
        success: function (response){
            const tbody = $("table tbody");
            tbody.empty();
            let items = response.data;

            items.forEach(i => {
                const row = `<tr>
                                <td>${i.itemId}</td>
                                <td>${i.itemName}</td>
                                <td>${i.qty}</td>
                                <td>${i.buyPrice}</td>
                                <td>${i.sellPrice}</td>
                            </tr>`;
                tbody.append(row);
            });
        },
        error: function (xhr){
            console.log("Error loading items:", xhr);
            if (xhr.responseJSON && xhr.responseJSON.message) {
                alert("Error: " + xhr.responseJSON.message);
            }
        }
    });
}

$("#addBtn").click(function (){
    const item = {
        itemId: $("#itemid").val(),
        itemName: $("#itemname").val(),
        qty: parseInt($("#itemqty").val()),
        buyPrice: parseFloat($("#itembuyprice").val()),
        sellPrice: parseFloat($("#itemsellprice").val())
    };

    $.ajax({
        url: apiUrl,
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(item),
        success: function(res) {
            alert(res.message || "Item Added Successfully!");
            loadItems();
            clearForm();
        },
        error: function(xhr) {
            console.error("Error adding item:", xhr);
            if (xhr.responseJSON && xhr.responseJSON.data) {
                alert("Validation Error: " + xhr.responseJSON.data);
            } else {
                alert("Failed to add item. Please check your inputs.");
            }
        }
    });
});

$("#updateBtn").click(function () {
    const id = $("#itemid").val();

    if (!id) {
        alert("Please select an item first!");
        return;
    }

    const item = {
        itemId: id,
        itemName: $("#itemname").val(),
        qty: parseInt($("#itemqty").val()),
        buyPrice: parseFloat($("#itembuyprice").val()),
        sellPrice: parseFloat($("#itemsellprice").val())
    };

    $.ajax({
        url: apiUrl + "/" + id,
        method: "PUT",
        contentType: "application/json",
        data: JSON.stringify(item),
        success: function (res) {
            alert("Item Updated Successfully!");
            loadItems();
            clearForm();
        },
        error: function (xhr) {
            if (xhr.responseJSON && xhr.responseJSON.data) {
                alert("Update Error: " + xhr.responseJSON.data);
            } else {
                alert("Failed to update item!");
            }
        }
    });
});

$("#deleteBtn").click(function () {
    const selectedId = $("#itemid").val();

    if (!selectedId) {
        alert("Please select an item first!");
        return;
    }

    $.ajax({
        url: apiUrl + "/" + selectedId,
        method: "DELETE",
        success: function(res) {
            alert("Item Deleted Successfully!");
            loadItems();
            clearForm();
        },
        error: function(xhr) {
            alert("Failed to delete item!");
        }
    });
});

$("table tbody").on("click", "tr", function() {
    const selectedRow = $(this);
    const id = selectedRow.find("td:eq(0)").text();
    const name = selectedRow.find("td:eq(1)").text();
    const qty = selectedRow.find("td:eq(2)").text();
    const buy = selectedRow.find("td:eq(3)").text();
    const sell = selectedRow.find("td:eq(4)").text();

    $("#itemid").val(id);
    $("#itemname").val(name);
    $("#itemqty").val(qty);
    $("#itembuyprice").val(buy);
    $("#itemsellprice").val(sell);

    $(this).addClass("selected").siblings().removeClass("selected");
});

function clearForm() {
    $("#itemid").val("");
    $("#itemname").val("");
    $("#itemqty").val("");
    $("#itembuyprice").val("");
    $("#itemsellprice").val("");
}