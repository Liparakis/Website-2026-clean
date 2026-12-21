/**
 * Builds one table row with the image, the product data and its buttons.
 */
class ProductRow {
    static PriceFormat = new Intl.NumberFormat('el-GR', {
        style: 'currency',
        currency: 'EUR'
    });

    static Create(product, editor) {
        const row = document.createElement('tr');
        const image = new Image();

        image.src = ProductImages.GetImagePath(product.name);
        image.alt = '';

        const price = ProductRow.PriceFormat.format(product.price);
        const stock = product.stock > 0 ? product.stock + ' τεμ.' : 'Εξαντλήθηκε';

        row.insertCell().append(image, product.name);
        row.insertCell().textContent = product.category;
        row.insertCell().textContent = price;
        row.insertCell().textContent = stock;

        const editButton = ProductRow.CreateButton('Επεξεργασία', () => editor.Open(product));
        const deleteButton = ProductRow.CreateButton('Διαγραφή', () => editor.Delete(product));

        row.insertCell().append(editButton, deleteButton);

        return row;
    }

    static CreateButton(label, action) {
        const button = document.createElement('button');

        button.textContent = label;
        button.className = 'link';
        button.onclick = action;

        return button;
    }
}
