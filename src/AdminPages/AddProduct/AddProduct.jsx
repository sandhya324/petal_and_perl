import { useState } from "react";
import { addProduct } from "../../api";

function AddProduct() {

    const [product, setProduct] = useState({
        name: "",
        price: "",
        stock: "",
        category: "",
        description: "",
        image: ""
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setProduct((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Submit product
    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setMessage("");
        setError("");

        try {

            const productData = {
                ...product,
                price: Number(product.price),
                stock: Number(product.stock)
            };

            const data = await addProduct(productData);

            setMessage(data.message);

            // Clear form
            setProduct({
                name: "",
                price: "",
                stock: "",
                category: "",
                description: "",
                image: ""
            });

        } catch (err) {

            setError(err.message);

        } finally {

            setLoading(false);

        }
    };

    const inputStyle = "w-full px-4 py-3 rounded-lg border border-[#E8C7CE] bg-[#FFFCFA] text-[#4A3835] placeholder:text-[#B99A9D] outline-none transition focus:border-[#C9828F] focus:ring-2 focus:ring-[#F5E3E6]";

    return (

        <div className="min-h-[70vh] px-4 py-12 sm:px-6 ml-64">

            <div className="max-w-3xl mx-auto">

                {/* Page Heading */}
                <div className="text-center mb-10">

                    <p className="text-sm uppercase tracking-[0.25em] text-[#B84F70] mb-3">
                        Petal & Purl Admin
                    </p>

                    <h2 className="text-3xl sm:text-4xl font-semibold text-[#4A3835]">
                        Add New Product
                    </h2>

                    <p className="text-[#9F777D] mt-3 text-sm">
                        Add a new handmade creation to your collection.
                    </p>

                    <div className="w-16 h-1 bg-[#C9828F] rounded-full mx-auto mt-5"></div>

                </div>

                {/* Form Card */}
                <div className="bg-white rounded-2xl shadow-md border border-[#F5E3E6] p-6 sm:p-10">

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Product Name */}
                        <div>
                            <label className="block text-sm font-medium text-[#4A3835] mb-2">
                                Product Name *
                            </label>

                            <input
                                type="text"
                                name="name"
                                placeholder="e.g. Strawberry Crochet Keychain"
                                value={product.name}
                                onChange={handleChange}
                                className={inputStyle}
                                required
                            />
                        </div>

                        {/* Price and Stock */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                            <div>
                                <label className="block text-sm font-medium text-[#4A3835] mb-2">
                                    Price (₹) *
                                </label>

                                <input
                                    type="number"
                                    name="price"
                                    placeholder="Enter price"
                                    value={product.price}
                                    onChange={handleChange}
                                    min="0"
                                    step="0.01"
                                    className={inputStyle}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[#4A3835] mb-2">
                                    Available Stock
                                </label>

                                <input
                                    type="number"
                                    name="stock"
                                    placeholder="Enter quantity"
                                    value={product.stock}
                                    onChange={handleChange}
                                    min="0"
                                    step="1"
                                    className={inputStyle}
                                />
                            </div>

                        </div>

                        {/* Category */}
                        <div>
                            <label className="block text-sm font-medium text-[#4A3835] mb-2">
                                Category *
                            </label>

                            <select
                                name="category"
                                value={product.category}
                                onChange={handleChange}
                                className={inputStyle}
                                required
                            >
                                <option value="">Select a category</option>
                                <option value="Bouquets">Bouquets</option>
                                <option value="Keychains">Keychains</option>
                                <option value="Home Decor">Home Decor</option>
                                <option value="Plushies">Plushies</option>
                                <option value="Accessories">Accessories</option>
                            </select>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-medium text-[#4A3835] mb-2">
                                Product Description
                            </label>

                            <textarea
                                name="description"
                                placeholder="Describe your handmade creation..."
                                value={product.description}
                                onChange={handleChange}
                                rows="4"
                                className={`${inputStyle} resize-none`}
                            />
                        </div>

                        {/* Image URL */}
                        <div>
                            <label className="block text-sm font-medium text-[#4A3835] mb-2">
                                Product Image URL
                            </label>

                            <input
                                type="url"
                                name="image"
                                placeholder="Paste product image URL"
                                value={product.image}
                                onChange={handleChange}
                                className={inputStyle}
                            />

                            <p className="text-xs text-[#A88B8E] mt-2">
                                Add a publicly accessible image URL.
                            </p>
                        </div>

                        {/* Success Message */}
                        {message && (
                            <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg p-3 text-sm">
                                {message}
                            </div>
                        )}

                        {/* Error Message */}
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 text-sm">
                                {error}
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#B84F70] hover:bg-[#9F3F5D] text-white font-medium py-3.5 rounded-lg transition duration-300 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? "Adding Product..." : "+ Add Product"}
                        </button>

                    </form>

                </div>

                <p className="text-center text-xs text-[#A88B8E] mt-6">
                    Little things, lovingly looped. ♡
                </p>

            </div>

        </div>

    );
}

export default AddProduct;