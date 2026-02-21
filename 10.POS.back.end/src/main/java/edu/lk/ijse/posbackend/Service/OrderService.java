package edu.lk.ijse.posbackend.Service;

import edu.lk.ijse.posbackend.dto.OrderDTO;
import java.util.List;

public interface OrderService {
    void placeOrder(OrderDTO orderDTO);
    List<OrderDTO> getAllOrders();
    OrderDTO getOrderById(Long orderId);
    void deleteOrder(Long orderId);
    void updateOrder(OrderDTO orderDTO);
    List<OrderDTO> getOrdersByCustomer(String customerId);
}