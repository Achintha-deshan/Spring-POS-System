package edu.lk.ijse.posbackend.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.util.List;

@Data
public class OrderDTO {

    private Long orderId;

    @NotBlank(message = "Customer ID cannot be blank")
    private String customerId;

    @NotEmpty(message = "Order details cannot be empty")
    @Valid
    private List<OrderDetailDTO> orderDetails;

    @Positive(message = "Total must be positive")
    private double total;
}
