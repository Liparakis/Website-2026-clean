/**
 * Finds the image for a product.
 * Sample products have their own icon, any other product gets the parcel.
 */
class ProductImages {
    static GetImagePath(name) {
        const sample = SampleProducts.find(item => item.name === name);
        const image = sample?.image ?? 'parcel';
        return 'src/assets/products/' + image + '.svg';
    }
}
