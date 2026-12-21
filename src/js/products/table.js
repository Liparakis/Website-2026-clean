/**
 * Shows the products as a table with search, filter, sorting and pages.
 * Eight products per page.
 */
class ProductTable {
    static PageSize = 8;

    constructor(store) {
        this.Store = store;
        this.Filter = new ProductFilter();
        this.CurrentPage = 1;

        this.Rows = Page.GetElement('product-rows');
        this.SearchField = Page.GetInput('search');
        this.CategoryField = Page.GetSelect('category-filter');
        this.PreviousButton = Page.GetButton('prev');
        this.NextButton = Page.GetButton('next');
        this.SortButtons = document.querySelector('thead').querySelectorAll('button');
    }

    Start(editor) {
        this.Editor = editor;

        this.SearchField.oninput    = () => this.ShowPage(1);
        this.CategoryField.onchange = () => this.ShowPage(1);
        this.PreviousButton.onclick = () => this.ShowPage(this.CurrentPage - 1);
        this.NextButton.onclick     = () => this.ShowPage(this.CurrentPage + 1);

        for (const button of this.SortButtons) {
            button.onclick = () => {
                this.Filter.SortBy(button.dataset.sort);
                this.ShowPage(1);
            };
        }

        this.Refresh();
    }

    ClearFilters() {
        this.SearchField.value = '';
        this.CategoryField.value = '';
        this.CurrentPage = 1;
    }

    /**
     * Redraws the table after the products change.
     * Rebuilds the category list and keeps the selected category if it still exists.
     */
    Refresh(page = this.CurrentPage, selected = this.CategoryField.value) {
        this.CategoryField.replaceChildren(new Option('Όλες οι κατηγορίες', ''));

        const categories = this.Store.GetCategories();
        for (const category of categories) {
            this.CategoryField.append(new Option(category, category));
        }

        if (categories.includes(selected)) {
            this.CategoryField.value = selected;
        }

        this.ShowPage(page);
    }

    /**
     * Draws one page of the filtered and sorted products.
     */
    ShowPage(pageNumber) {
        const products = this.Filter.GetMatchingProducts(
            this.Store.Products,
            this.SearchField.value,
            this.CategoryField.value
        );

        const pageCount = Math.max(1, Math.ceil(products.length / ProductTable.PageSize));

        // deleting the last row can remove a whole page, so stay inside the range
        this.CurrentPage = Math.max(1, Math.min(pageNumber, pageCount));

        this.DrawRows(products);
        this.UpdatePageControls(products.length, pageCount);
        this.UpdateSortArrows();
    }

    DrawRows(products) {
        const start = (this.CurrentPage - 1) * ProductTable.PageSize;
        const page = products.slice(start, start + ProductTable.PageSize);

        this.Rows.replaceChildren();

        for (const product of page) {
            this.Rows.append(ProductRow.Create(product, this.Editor));
        }
    }

    UpdatePageControls(productCount, pageCount) {
        Page.GetElement('empty').hidden = productCount > 0;
        Page.GetElement('pager').hidden = pageCount === 1;
        Page.GetElement('page').textContent = this.CurrentPage + ' / ' + pageCount;

        this.PreviousButton.disabled = this.CurrentPage === 1;
        this.NextButton.disabled = this.CurrentPage === pageCount;
    }

    UpdateSortArrows() {
        for (const button of this.SortButtons) {
            const column = button.getAttribute('data-sort');
            let direction = 'none';

            if (column === this.Filter.SortColumn) {
                direction = this.Filter.Ascending ? 'ascending' : 'descending';
            }

            button.closest('th').setAttribute('aria-sort', direction);
        }
    }
}
