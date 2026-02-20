package edu.lk.ijse.posbackend.Controller;

import edu.lk.ijse.posbackend.Entity.Customer;
import edu.lk.ijse.posbackend.Service.CustomerService;
import edu.lk.ijse.posbackend.dto.CustomerDTO;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("api/v1/customer")
public class CustomerController {

    @Autowired
    private CustomerService customerService;
    @PostMapping
    public void  saveCustomer(@RequestBody @Valid CustomerDTO customerDTO) {
        customerService.saveCustomer(customerDTO);

    }
    @GetMapping
    private List<CustomerDTO> getCustomers() {
        return customerService.getCustomers();
    }

    @DeleteMapping("/{id}")
    public void deleteCustomer(@PathVariable String id) {
        customerService.deleteCustomerById(id);
    }

    @PutMapping("/{id}")
    public void updateCustomer(@PathVariable String id,
                               @RequestBody CustomerDTO customerDTO) {

        customerDTO.setId(id);
        customerService.updateCustomer(customerDTO);
    }

    @GetMapping("/{id}")
    public CustomerDTO getCustomerById(@PathVariable String id) {
        return customerService.getCustomerById(id);
    }





}
