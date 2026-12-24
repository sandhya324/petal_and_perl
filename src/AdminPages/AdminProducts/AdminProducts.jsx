
import { useNavigate } from "react-router-dom";
import { MdAdd, MdEdit, MdDelete } from "react-icons/md";
import { useState, useEffect } from "react";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../../api";

import { assets } from "../../assets/assets";
import { Trash2, X } from "lucide-react";

const emptyProduct = {
  name: "",
  price: "",
  stock: "",
  category: "",
  description: "",
  image: "",
};

const AdminProducts = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [editingId, setEditingId] = useState(null);

  // Form states
  const [product, setProduct] = useState({ ...emptyProduct });
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [message, setMessage] = useState("");

  // Get existing images from assets
  const productImages = Object.entries(assets)
    .filter(
      ([key, value]) =>
        /^img_\d+$/.test(key) &&
        typeof value === "string"
    )
    .map(([key, value]) => ({
      name: key,
      url: value,
    }));

  // Fetch products
  const fetchAllProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllProducts();
  }, []);

  // Open Add Product Modal
  const handleAddClick = () => {
    setModalMode("add");
    setEditingId(null);
    setProduct({ ...emptyProduct });
    setFormError("");
    setShowModal(true);
  };

  // Open Edit Product Modal with existing details
  const handleEditClick = (selectedProduct) => {
    setModalMode("edit");
    setEditingId(selectedProduct._id);

    setProduct({
      name: selectedProduct.name || "",
      price: selectedProduct.price ?? "",
      stock: selectedProduct.stock ?? "",
      category: selectedProduct.category || "",
      description: selectedProduct.description || "",
      image: selectedProduct.image || "",
    });

    setFormError("");
    setShowModal(true);
  };

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Select image
  const handleImageSelect = (imageName) => {
    setProduct((prev) => ({
      ...prev,
      image: imageName,
    }));

    setFormError("");
  };

  // Close modal
  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setProduct({ ...emptyProduct });
    setEditingId(null);
    setFormError("");
  };

  // Add or Update Product
  const handleSubmit = async (e) => {
    e.preventDefault();

    setFormError("");
    setMessage("");

    if (!product.image) {
      setFormError("Please select a product image.");
      return;
    }

    try {
      setSaving(true);

      const productData = {
        ...product,
        price: Number(product.price),
        stock: Number(product.stock || 0),
      };

      if (modalMode === "add") {
        await addProduct(productData);
        setMessage("Product added successfully!");
      } else {
        await updateProduct(editingId, productData);
        setMessage("Product updated successfully!");
      }

      setShowModal(false);
      setProduct({ ...emptyProduct });
      setEditingId(null);

      // Refresh table with latest MongoDB data
      await fetchAllProducts();

    } catch (err) {
      console.error("Product save error:", err);
      setFormError(err.message || "Failed to save product.");
    } finally {
      setSaving(false);
    }
  };

  // Soft delete product
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await deleteProduct(id);

      setProducts((prev) =>
        prev.filter((item) => item._id !== id)
      );

      alert("Product moved to Recently Deleted!");

    } catch (err) {
      console.error("Delete error:", err);
      alert(err.message || "Failed to delete product!");
    }
  };

  const inputStyle =
    "w-full px-4 py-3 rounded-lg border border-[#E8C7CE] bg-[#FFFCFA] text-[#4A3835] placeholder:text-[#B99A9D] outline-none transition focus:border-[#C9828F] focus:ring-2 focus:ring-[#F5E3E6]";

  return (
    <div className="ml-70 m-6">

      {/* Page Heading */}
      <div className="flex items-center justify-between flex-wrap gap-4">

        <div>
          <h4 className="text-2xl text-[#9F5B69] font-semibold">
            All Products
          </h4>

          <p className="text-sm text-gray-500 mt-1">
            Manage your store products here.
          </p>
        </div>

        <div className="flex gap-2">

          {/* Recently Deleted */}
          <button
            onClick={() => navigate("/admin/recently-deleted")}
            className="flex gap-1 items-center bg-[#FFF8F4] p-2 rounded-xl border border-[#F1E1DB] shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <Trash2 size={20} className="text-[#9F5B69]" />
            Recently Deleted
          </button>

          {/* Add Product */}
          <button
            onClick={handleAddClick}
            className="flex gap-1 items-center bg-[#FFF8F4] p-2 rounded-xl border border-[#F1E1DB] shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <MdAdd size={20} className="text-[#9F5B69]" />
            Add New Product
          </button>

        </div>
      </div>

      {/* Success Message */}
      {message && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm flex justify-between">
          {message}

          <button onClick={() => setMessage("")}>
            <X size={18} />
          </button>
        </div>
      )}

      {/* Products Table */}
      <div className="mt-6 bg-white rounded-xl border border-[#F1E1DB] overflow-x-auto">

        {loading && (
          <p className="text-[#9F5B69] text-center py-10">
            Loading products...
          </p>
        )}

        {!loading && error && (
          <p className="text-red-500 text-center py-10">
            {error}
          </p>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="text-gray-500 text-center py-10">
            No products found. Add your first product!
          </p>
        )}

        {!loading && !error && products.length > 0 && (
          <table className="w-full text-left">

            <thead className="bg-[#FFF8F4] text-[#9F5B69]">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((item) => (
                <tr
                  key={item._id}
                  className="border-t border-[#F1E1DB] hover:bg-[#FFFAF8]"
                >

                  <td className="p-4 font-medium text-gray-700">
                    <div className="flex gap-2 items-center">
                      <img
                        src={assets[item.image]}
                        alt={item.name}
                        className="w-10 h-10 shrink-0 object-cover border border-[#F1E1DB] rounded"
                      />

                      {item.name}
                    </div>
                  </td>

                  <td className="p-4 text-gray-600">
                    {item.category}
                  </td>

                  <td className="p-4 text-gray-700">
                    ₹{item.price}
                  </td>

                  <td className="p-4 text-gray-600">
                    {item.stock}
                  </td>

                  <td className="p-4">
                    <div className="flex gap-3">

                      {/* Edit Button */}
                      <button
                        title="Edit product"
                        onClick={() => handleEditClick(item)}
                        className="text-gray-500 hover:text-blue-700"
                      >
                        <MdEdit size={20} />
                      </button>

                      {/* Delete Button */}
                      <button
                        onClick={() => handleDelete(item._id)}
                        title="Delete product"
                        className="text-gray-400 hover:text-red-700"
                      >
                        <MdDelete size={20} />
                      </button>

                    </div>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        )}

      </div>

      {/* ADD / EDIT PRODUCT MODAL */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeModal();
            }
          }}
        >

          <div className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-xl">

            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-white flex justify-between items-center px-6 py-5 border-b border-[#F5E3E6]">

              <div>
                <h2 className="text-2xl font-semibold text-[#9F777D]">
                  {modalMode === "add"
                    ? "Add New Product"
                    : "Edit Product"}
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  {modalMode === "add"
                    ? "Add a new handmade creation to your collection."
                    : "Update your product information."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="text-gray-500 hover:text-red-500"
              >
                <X size={25} />
              </button>

            </div>

            {/* Modal Form */}
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 space-y-6"
            >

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
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-h-64 overflow-y-auto p-1">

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

              {/* Error Message */}
              {formError && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 text-sm">
                  {formError}
                </div>
              )}

              {/* Form Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">

                <button
                  type="submit"
                  disabled={saving || productImages.length === 0}
                  className="flex-1 bg-[#B84F70] hover:bg-[#9F3F5D] text-white font-medium py-3.5 rounded-lg transition duration-300 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {saving
                    ? "Saving..."
                    : modalMode === "add"
                    ? "+ Add Product"
                    : "Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="flex-1 border border-[#E8C7CE] text-[#9F777D] hover:bg-[#FFF5F6] font-medium py-3.5 rounded-lg transition duration-300"
                >
                  Cancel
                </button>

              </div>

              <p className="text-center text-xs text-[#A88B8E]">
                Little things, lovingly looped. ♡
              </p>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminProducts;