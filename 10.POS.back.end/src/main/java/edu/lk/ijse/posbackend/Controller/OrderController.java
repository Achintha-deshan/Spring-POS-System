package edu.lk.ijse.posbackend.Controller;

import edu.lk.ijse.posbackend.Service.OrderService;
import edu.lk.ijse.posbackend.dto.OrderDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("api/v1/order")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping
    public void placeOrder(@RequestBody OrderDTO orderDTO) {
        orderService.placeOrder(orderDTO);
    }

    @GetMapping
    public List<OrderDTO> getAllOrders() {
        return orderService.getAllOrders();
    }

    @GetMapping("/{id}")
    public OrderDTO getOrderById(@PathVariable String id) {
        return orderService.getOrderById(id);
    }

    @DeleteMapping("/{id}")
    public void deleteOrder(@PathVariable String id) {
        orderService.deleteOrder(id);
    }

    @PutMapping("/{id}")
    public void updateOrder(@PathVariable String id,
                            @RequestBody OrderDTO orderDTO) {
        orderDTO.setOrderId(id);
        orderService.updateOrder(orderDTO);
    }
}
