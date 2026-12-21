// Filter the inventory and sort the matching products
class ProductFilter {
    constructor() {
        this.SortColumn = 'name';
        this.Ascending = true;
    }

    SortBy(column) {
        if (this.SortColumn === column) {
            this.Ascending = !this.Ascending;
            return;
        }

        this.SortColumn = column;
        this.Ascending = true;
    }

    CompareProducts(left, right) {
        const leftValue = left[this.SortColumn];
        const rightValue = right[this.SortColumn];

        if (typeof leftValue === 'number') {
            return leftValue - rightValue;
        }

        return leftValue.localeCompare(rightValue, 'el');
    }

    GetMatchingProducts(products, search, category) {
        const keyword = search.trim().toLowerCase();
        // Sort the filtered copy so the stored order stays the same
        const matches = products.filter(product => {
            if (category && product.category !== category) {
                return false;
            }

            const text = product.name + ' ' + product.category;
            return text.toLowerCase().includes(keyword);
        });

        const direction = this.Ascending ? 1 : -1;
        return matches.sort((left, right) => direction * this.CompareProducts(left, right));
    }
}
