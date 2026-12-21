/**
 * One product of the shop.
 * The id stays the same when the product is edited or loaded from storage.
 */
class Product {
    constructor(name, category, price, stock, id = crypto.randomUUID()) {
        this.id = id;
        this.name = name.trim();
        this.category = category.trim();
        this.price = Number(price);
        this.stock = Number(stock);
    }

    /**
     * Turns a saved record back into a Product.
     */
    static FromRecord(record) {
        return new Product(record.name, record.category, record.price, record.stock, record.id);
    }
}
