/**
 * Filters products by search text and category and sorts them by one column.
 * Choosing the same column twice flips the direction.
 */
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

    /**
     * Compares two products by the current sort column.
     * Numbers by value and text is in Greek alphabetical order.
     * @param {Product} left
     * @param {Product} right
     */
    CompareProducts(left, right) {
        const leftValue = left[this.SortColumn];
        const rightValue = right[this.SortColumn];

        if (typeof leftValue === 'number') {
            return leftValue - rightValue;
        }

        return leftValue.localeCompare(rightValue, 'el');
    }

    /**
     * Returns the products that match the search and category (and sorted).
     * The search looks at both the name and the category.
     */
    GetMatchingProducts(products, search, category) {
        const keyword = search.trim().toLowerCase();
        const matches = products.filter(product => {
            if (category && product.category !== category) {
                return false;
            }

            const text = product.name + ' ' + product.category;
            return text.toLowerCase().includes(keyword);
        });

        // filter() made a copy so sorting it leaves the saved order alone
        const direction = this.Ascending ? 1 : -1;
        return matches.sort((left, right) => direction * this.CompareProducts(left, right));
    }
}
