/**
 * Adds, edits, deletes and restores products.
 * One dialog is used for both adding and editing, only the title and button text change.
 */
class ProductEditor {
    constructor(store, table) {
        this.Store = store;
        this.Table = table;
        /** @type {Product|null} */
        this.CurrentProduct = null;

        this.Dialog = document.querySelector('dialog');
        this.Form = document.forms.namedItem('product-form');
        this.Title = Page.GetElement('editor-title');
        this.SaveButton = Page.GetButton('product-submit');
        this.Notice = new ProductNotice();
        this.RestoreButton = Page.GetButton('restore-all');
        this.RestoreButton.disabled = this.Store.Removed.length === 0;
        this.RestoreButton.onclick = () => this.RestoreAll();

        Page.GetButton('add').onclick = () => this.Open();
        Page.GetButton('product-cancel').onclick = () => this.Dialog.close();
        this.Form.onsubmit = event => this.Save(event);
    }

    Open(product = null) {
        this.CurrentProduct = product;
        this.Form.reset();

        if (product === null) {
            this.Title.textContent = 'Νέο προϊόν';
            this.SaveButton.textContent = 'Προσθήκη';
        } else {
            this.Title.textContent = 'Επεξεργασία';
            this.SaveButton.textContent = 'Αποθήκευση';

            for (const input of this.Form.querySelectorAll('input')) {
                input.value = product[input.name];
            }
        }

        this.Dialog.showModal();
    }

    /**
     * Builds a Product from the form fields.
     * When editing the old id is cached so the store can replace the right product.
     */
    ReadProduct() {
        const fields = new FormData(this.Form);
        return new Product(
            String(fields.get('name')),
            String(fields.get('category')),
            Number(fields.get('price')),
            Number(fields.get('stock')),
            this.CurrentProduct?.id
        );
    }

    Save(event) {
        event.preventDefault();

        const product = this.ReadProduct();

        if (this.CurrentProduct === null) {
            this.Store.Add(product);
            this.Notice.Show('Το προϊόν προστέθηκε.');
        } else {
            this.Store.Update(product);
            this.Notice.Show('Το προϊόν ενημερώθηκε.');
        }

        this.Dialog.close();
        this.Table.Refresh();
    }

    /**
     * Deletes a product after a confirmation and shows a message with undo.
     * The undo brings the product back on the same page and category.
     */
    Delete(product) {
        const confirmed = confirm('Διαγραφή «' + product.name + '»;');

        if (!confirmed) {
            return;
        }

        // save the current view before the row or its category disappears
        const page = this.Table.CurrentPage;
        const category = this.Table.CategoryField.value;
        this.Store.Remove(product);
        this.RestoreButton.disabled = false;

        this.Table.Refresh();
        this.Notice.Show('Το προϊόν διαγράφηκε.', () => {
            this.Store.UndoDelete();
            this.RestoreButton.disabled = this.Store.Removed.length === 0;
            this.Table.Refresh(page, category);
            this.Notice.Show('Η διαγραφή αναιρέθηκε.');
        });
    }

    /**
     * Brings back every deleted product.
     * The filters are cleared so the restored products are not hidden.
     */
    RestoreAll() {
        this.Store.RestoreAll();
        this.RestoreButton.disabled = true;

        this.Table.ClearFilters();
        this.Table.Refresh();
        this.Notice.Show('Όλα τα προϊόντα επανήλθαν.');
    }
}
