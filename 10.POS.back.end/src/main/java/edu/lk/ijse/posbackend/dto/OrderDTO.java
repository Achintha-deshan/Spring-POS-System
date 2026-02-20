package edu.lk.ijse.posbackend.dto;

import lombok.Data;
import java.util.List;

@Data
public class OrderDTO {

    private String orderId;
    private String customerId;
    private String paymentType;
    private List<OrderDetailDTO> orderDetails;
    private double total;
}
