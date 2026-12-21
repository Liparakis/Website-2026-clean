// Keep the product id when editing or loading saved data
class Product {
    constructor(name, category, price, stock, id = crypto.randomUUID()) {
        this.id = id;
        this.name = name.trim();
        this.category = category.trim();
        this.price = Number(price);
        this.stock = Number(stock);
    }

    static FromRecord(record) {
        return new Product(record.name, record.category, record.price, record.stock, record.id);
    }
}
