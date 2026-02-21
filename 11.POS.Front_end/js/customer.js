const apiUrl = "http://localhost:8080/api/v1/customer";

$(document).ready(function() {
    loadCustomer();
});

function loadCustomer(){
    $.ajax({
        url: apiUrl,
        method: "GET",
        success: function (response){
            const tbody = $("table tbody");
            tbody.empty();
            let customers = response.data;

            customers.forEach(c => {
                const row = `<tr>
                                <td>${c.id}</td>
                                <td>${c.name}</td>
                                <td>${c.address}</td>
                                <td>${c.phone}</td>
                            </tr>`;
                tbody.append(row);
            });
        },
        error: function (xhr){
            if (xhr.responseJSON && xhr.responseJSON.message) {
                alert("Error: " + xhr.responseJSON.message);
            } else {
                alert("Could not load customers!");
            }
        }
    });
}

$("#addBtn").click(function (){
    const customer = {
        id: $("#customerid").val(),
        name: $("#customername").val(),
        address: $("#customeraddress").val(),
        phone: $("#customerphonenumber").val()
    };

    $.ajax({
        url: apiUrl,
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(customer),
        success: function(res) {
            if (res.status === 201){
                alert(res.message);
            }
            loadCustomer();
            clearForm();
        },
        error: function(xhr) {
            if (xhr.responseJSON && xhr.responseJSON.data) {
                alert("Validation Error: " + xhr.responseJSON.data);
            } else if (xhr.responseJSON && xhr.responseJSON.message) {
                alert("Error: " + xhr.responseJSON.message);
            } else {
                alert("Failed to save customer!");
            }
        }
    });
});

$("#updateBtn").click(function () {
    const id = $("#customerid").val();

    if (!id) {
        alert("Please select a customer first!");
        return;
    }

    const customer = {
        id: id,
        name: $("#customername").val(),
        address: $("#customeraddress").val(),
        phone: $("#customerphonenumber").val()
    };

    $.ajax({
        url: apiUrl + "/" + id,
        method: "PUT",
        contentType: "application/json",
        data: JSON.stringify(customer),
        success: function (res) {
            alert(res.message);
            loadCustomer();
            clearForm();
        },
        error: function (xhr) {
            if (xhr.responseJSON && xhr.responseJSON.data) {
                alert("Update Error: " + xhr.responseJSON.data);
            } else {
                alert("Failed to update customer!");
            }
        }
    });
});

$("#deleteBtn").click(function () {
    const selectedId = $("#customerid").val();

    if (!selectedId) {
        alert("Please select a customer first!");
        return;
    }

    $.ajax({
        url: apiUrl + "/" + selectedId,
        method: "DELETE",
        success: function(res) {
            alert("Customer Deleted Successfully!");
            loadCustomer();
            clearForm();
        },
        error: function(xhr) {
            alert("Failed to delete customer!");
        }
    });
});

$("table tbody").on("click", "tr", function() {
    const id = $(this).find("td:eq(0)").text();
    const name = $(this).find("td:eq(1)").text();
    const address = $(this).find("td:eq(2)").text();
    const phone = $(this).find("td:eq(3)").text();

    $("#customerid").val(id);
    $("#customername").val(name);
    $("#customeraddress").val(address);
    $("#customerphonenumber").val(phone);

    $(this).addClass("selected").siblings().removeClass("selected");
});

function clearForm() {
    $("#customerid").val("");
    $("#customername").val("");
    $("#customeraddress").val("");
    $("#customerphonenumber").val("");
}