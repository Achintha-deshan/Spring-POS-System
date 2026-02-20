package edu.lk.ijse.posbackend.dto;

import lombok.Data;

@Data
public class OrderDetailDTO {

    private String itemId;
    private int qty;
    private double price;
}
