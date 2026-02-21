package edu.lk.ijse.posbackend.Controller;

import edu.lk.ijse.posbackend.Service.OrderService;
import edu.lk.ijse.posbackend.dto.OrderDTO;
import edu.lk.ijse.posbackend.util.APIResponse;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("api/v1/order")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping
    public ResponseEntity<APIResponse<String>> placeOrder(
            @RequestBody @Valid OrderDTO orderDTO) {
        orderService.placeOrder(orderDTO);
        return new ResponseEntity<>(
                new APIResponse<>(201, "Order Placed Successfully", null),
                HttpStatus.CREATED
        );
    }

    @GetMapping
    public ResponseEntity<APIResponse<List<OrderDTO>>> getAllOrders() {
        List<OrderDTO> orders = orderService.getAllOrders();
        return new ResponseEntity<>(
                new APIResponse<>(200, "All Orders Fetched", orders),
                HttpStatus.OK
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<APIResponse<String>> deleteOrder(@PathVariable Long id) {
        orderService.deleteOrder(id);
        return new ResponseEntity<>(
                new APIResponse<>(200, "Order Deleted Successfully", null),
                HttpStatus.OK
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<APIResponse<String>> updateOrder(
            @PathVariable Long id,
            @RequestBody @Valid OrderDTO orderDTO) {

        orderDTO.setOrderId(id);
        orderService.updateOrder(orderDTO);

        return new ResponseEntity<>(
                new APIResponse<>(200, "Order Updated Successfully", null),
                HttpStatus.OK
        );
    }
}