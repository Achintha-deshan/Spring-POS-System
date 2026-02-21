package edu.lk.ijse.posbackend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OrderDetailDTO {

    @NotBlank(message = "Item ID cannot be blank")
    private String itemId;

    @Positive(message = "Quantity must be positive")
    private int qty;

    @Positive(message = "Price must be positive")
    private double price;
}
