// Use a parcel image for products outside the sample list
class ProductImages {
    static GetImagePath(name) {
        const sample = SampleProducts.find(item => item.name === name);
        const image = sample?.image ?? 'parcel';
        return 'src/assets/products/' + image + '.svg';
    }
}
