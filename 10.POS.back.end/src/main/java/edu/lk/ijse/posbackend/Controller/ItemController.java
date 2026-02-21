package edu.lk.ijse.posbackend.Controller;

import edu.lk.ijse.posbackend.Service.ItemService;
import edu.lk.ijse.posbackend.dto.ItemDTO;
import edu.lk.ijse.posbackend.util.APIResponse;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("api/v1/item")
public class ItemController {

    @Autowired
    private ItemService itemService;

    @PostMapping
    public ResponseEntity<APIResponse<String>> saveItem(
            @RequestBody @Valid ItemDTO itemDTO) {

        itemService.saveItem(itemDTO);

        return new ResponseEntity<>(
                new APIResponse<>(201, "Item Saved Successfully", null),
                HttpStatus.CREATED
        );
    }

    @GetMapping
    public ResponseEntity<APIResponse<List<ItemDTO>>> getItems() {

        return new ResponseEntity<>(
                new APIResponse<>(200, "Success", itemService.getItems()),
                HttpStatus.OK
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<APIResponse<String>> deleteItem(@PathVariable String id) {

        itemService.deleteItemById(id);

        return new ResponseEntity<>(
                new APIResponse<>(200, "Item Deleted Successfully", null),
                HttpStatus.OK
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<APIResponse<String>> updateItem(
            @PathVariable String id,
            @RequestBody @Valid ItemDTO itemDTO) {

        itemDTO.setItemId(id);
        itemService.updateItem(itemDTO);

        return new ResponseEntity<>(
                new APIResponse<>(200, "Item Updated Successfully", null),
                HttpStatus.OK
        );
    }
}
