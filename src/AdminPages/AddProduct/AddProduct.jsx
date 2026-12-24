
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../../api";
import { assets } from "../../assets/assets";

function AddProduct() {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    stock: "",
    category: "",
    description: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Get all available images from assets
  const productImages = Object.entries(assets)
    .filter(([key, value]) => /^img_\d+$/.test(key) && typeof value === "string")
    .map(([key, value]) => ({
      name: key,
      url: value,
    }));

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Select product image
  const handleImageSelect = (imageName) => {
    setProduct((prev) => ({
      ...prev,
      image: imageName,
    }));

    setError("");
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
        stock: Number(product.stock || 0),
      };

      const data = await addProduct(productData);

      setMessage(data.message || "Product added successfully!");

      // Reset form
      setProduct({
        name: "",
        price: "",
        stock: "",
        category: "",
        description: "",
        image: "",
      });

      // Navigate after successful submission
      setTimeout(() => {
        navigate("/admin/admin-products");
      }, 1200);

    } catch (err) {
      setError(err.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full px-4 py-3 rounded-lg border border-[#E8C7CE] bg-[#FFFCFA] text-[#4A3835] placeholder:text-[#B99A9D] outline-none transition focus:border-[#C9828F] focus:ring-2 focus:ring-[#F5E3E6]";

  return (
    <div className="min-h-[70vh] px-4 py-12 sm:px-6 ml-64">
      <div className="max-w-3xl mx-auto">

        {/* Back to Previous Page */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-sm font-medium text-[#B84F70] hover:text-[#9F3F5D] transition"
          >
            ← Back to Previous Page
          </button>
        </div>

        {/* Page Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#9F777D]">
            Add New Product
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            Add a new handmade creation to your collection.
          </p>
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
                  min="0.01"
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

            {/* Image Selector */}
            <div>
              <label className="block text-sm font-medium text-[#4A3835] mb-3">
                Select Product Image *
              </label>

              {productImages.length === 0 ? (
                <p className="text-sm text-red-500">
                  No product images found in assets.js.
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">

                  {productImages.map((img) => (
                    <button
                      type="button"
                      key={img.name}
                      onClick={() => handleImageSelect(img.name)}
                      className={`relative border-2 rounded-xl p-2 transition ${
                        product.image === img.name
                          ? "border-[#B84F70] bg-pink-50"
                          : "border-[#F5E3E6] hover:border-[#C9828F]"
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={img.name}
                        className="w-full h-24 object-cover rounded-lg"
                      />

                      <p className="text-xs text-center mt-2 text-[#4A3835]">
                        {img.name}
                      </p>

                      {product.image === img.name && (
                        <span className="absolute top-1 right-1 bg-[#B84F70] text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                          ✓
                        </span>
                      )}
                    </button>
                  ))}

                </div>
              )}

              {/* Selected Image Preview */}
              {product.image && assets[product.image] && (
                <div className="mt-5">
                  <p className="text-sm font-medium text-[#4A3835] mb-2">
                    Selected Image Preview
                  </p>

                  <img
                    src={assets[product.image]}
                    alt="Selected product"
                    className="w-36 h-36 object-cover rounded-xl border border-[#E8C7CE]"
                  />

                  <p className="text-xs text-[#9F777D] mt-2">
                    Selected: {product.image}
                  </p>
                </div>
              )}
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

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || productImages.length === 0}
                className="flex-1 bg-[#B84F70] hover:bg-[#9F3F5D] text-white font-medium py-3.5 rounded-lg transition duration-300 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Adding Product..." : "+ Add Product"}
              </button>

              {/* Cancel Button */}
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex-1 border border-[#E8C7CE] text-[#9F777D] hover:bg-[#FFF5F6] font-medium py-3.5 rounded-lg transition duration-300"
              >
                Cancel
              </button>

            </div>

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