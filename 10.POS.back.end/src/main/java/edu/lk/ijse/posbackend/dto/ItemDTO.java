package edu.lk.ijse.posbackend.dto;

public class ItemDTO {

    private String itemId;
    private String itemName;
    private int qty;
    private double buyPrice;
    private double sellPrice;

    public ItemDTO() {
    }

    public ItemDTO(String itemId, String itemName, int qty, double buyPrice, double sellPrice) {
        this.itemId = itemId;
        this.itemName = itemName;
        this.qty = qty;
        this.buyPrice = buyPrice;
        this.sellPrice = sellPrice;
    }

    public String getItemId() {
        return itemId;
    }

    public void setItemId(String itemId) {
        this.itemId = itemId;
    }

    public String getItemName() {
        return itemName;
    }

    public void setItemName(String itemName) {
        this.itemName = itemName;
    }

    public int getQty() {
        return qty;
    }

    public void setQty(int qty) {
        this.qty = qty;
    }

    public double getBuyPrice() {
        return buyPrice;
    }

    public void setBuyPrice(double buyPrice) {
        this.buyPrice = buyPrice;
    }

    public double getSellPrice() {
        return sellPrice;
    }

    public void setSellPrice(double sellPrice) {
        this.sellPrice = sellPrice;
    }
}
