import { useNavigate} from "react-router-dom";
import { MdAdd, MdEdit, MdDelete } from "react-icons/md";
import { useState, useEffect } from "react";
import { getProducts, deleteProduct} from "../../api";

import { assets } from "../../assets/assets";
import { Trash2 } from "lucide-react";

const AdminProducts = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Failed to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchAllProducts();
  }, []);

 const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;

  try {
    await deleteProduct(id);

    setProducts((prevProducts) =>
      prevProducts.filter((product) => product._id !== id)
    );

    alert("Product moved to Recently Deleted!");

  } catch (error) {
    console.error("Delete error:", error);
    alert(error.message || "Failed to delete product!");
  }
};

  return (
    <div className="ml-70 m-6">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-2xl text-[#9F5B69] font-semibold">
            All Products
          </h4>
          <p className="text-sm text-gray-500 mt-1">
            Manage your store products here.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => navigate("/admin/recently-deleted")}
            className="flex gap-1 items-center bg-[#FFF8F4] p-2 rounded-xl border border-[#F1E1DB] shadow-sm hover:shadow-lg transition-all duration-300"
            title="Recent Delete"
          >
            <Trash2 size={20} className="text-[#9F5B69]" />
            Recently Deleted
          </button>

          <button
            className="flex gap-1 items-center bg-[#FFF8F4] p-2 rounded-xl border border-[#F1E1DB] shadow-sm hover:shadow-lg transition-all duration-300"
            onClick={() => navigate("/admin/add-product")}
            title="Add new product"
          >
            <MdAdd size={20} className="text-[#9F5B69]" />
            Add New Product
          </button>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-xl border border-[#F1E1DB] overflow-x-auto">
        {loading && (
          <p className="text-[#9F5B69] text-center py-10">
            Loading products...
          </p>
        )}

        {!loading && error && (
          <p className="text-red-500 text-center py-10">{error}</p>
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
              {products.map((product) => (
                <tr
                  key={product._id}
                  className="border-t border-[#F1E1DB] hover:bg-[#FFFAF8]"
                >
                  <td className="p-4 font-medium text-gray-700 flex gap-2 items-center">
                    <img
                      src={assets[product.image]}
                      className="w-10 h-10 shrink-0 border border-[#F1E1DB]"
                    />
                    {product.name}
                  </td>

                  <td className="p-4 text-gray-600">{product.category}</td>
                  <td className="p-4 text-gray-700">₹{product.price}</td>
                  <td className="p-4 text-gray-600">{product.stock}</td>

                  <td className="p-4">
                    <div className="flex gap-3">
                      <button
                        title="Edit product"
                        onClick={() =>
                          navigate(`/admin/edit-product/${product._id}`)
                        }
                        className="text-gray-500 hover:text-blue-700"
                      >
                        <MdEdit size={20} />
                      </button>

                      <button
                        onClick={() => {
                          handleDelete(product._id);
                        }}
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
    </div>
  );
};

export default AdminProducts;