// Save the inventory and deleted products in local storage
class ProductStore {
    constructor() {
        this.Removed = JSON.parse(localStorage.getItem('removedProducts')) ?? [];
        const saved = localStorage.getItem('products');
        const records = saved === null ? SampleProducts : JSON.parse(saved);
        this.Products = records.map(Product.FromRecord);

        if (saved === null) {
            this.Save();
        }
    }

    Save() {
        localStorage.setItem('products', JSON.stringify(this.Products));
        localStorage.setItem('removedProducts', JSON.stringify(this.Removed));
    }

    Add(product) {
        this.Products.push(product);
        this.Save();
    }

    FindIndex(product) {
        return this.Products.findIndex(item => item.id === product.id);
    }

    Update(product) {
        const index = this.FindIndex(product);
        this.Products[index] = product;
        this.Save();
    }

    Remove(product) {
        const index = this.FindIndex(product);
        this.Removed.push({ product, index });
        this.Products.splice(index, 1);
        this.Save();
    }

    // Only the most recent deletion can be undone from the message
    UndoDelete() {
        const entry = this.Removed.pop();
        this.Products.splice(entry.index, 0, entry.product);
        this.Save();
    }

    RestoreAll() {
        for (const entry of this.Removed) {
            this.Products.push(Product.FromRecord(entry.product));
        }

        this.Removed = [];
        this.Save();
    }

    GetCategories() {
        const names = new Set(this.Products.map(product => product.category));
        return Array.from(names).sort((a, b) => a.localeCompare(b, 'el'));
    }
}
