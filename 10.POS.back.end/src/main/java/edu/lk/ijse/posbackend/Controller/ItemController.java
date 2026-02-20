package edu.lk.ijse.posbackend.Controller;

import edu.lk.ijse.posbackend.Service.ItemService;
import edu.lk.ijse.posbackend.dto.ItemDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("api/v1/item")
public class ItemController {

    @Autowired
    private ItemService itemService;

    // Save Item
    @PostMapping
    public void saveItem(@RequestBody ItemDTO itemDTO) {
        itemService.saveItem(itemDTO);
    }

    // Get All Items
    @GetMapping
    public List<ItemDTO> getItems() {
        return itemService.getItems();
    }

    // Delete Item
    @DeleteMapping("/{id}")
    public void deleteItem(@PathVariable String id) {
        itemService.deleteItemById(id);
    }

    // Update Item
    @PutMapping("/{id}")
    public void updateItem(@PathVariable String id,
                           @RequestBody ItemDTO itemDTO) {

        itemDTO.setItemId(id);
        itemService.updateItem(itemDTO);
    }
}
