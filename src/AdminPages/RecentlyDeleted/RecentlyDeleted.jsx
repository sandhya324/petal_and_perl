import { useEffect, useState } from "react";
import {
  getRecentlyDeleted,
  restoreProduct,
  permanentlyDeleteProduct,
} from "../../api";

import { Undo2 } from "lucide-react";

const RecentlyDeleted = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDeletedProducts = async () => {
    try {
      const result = await getRecentlyDeleted();
      setProducts(result || []);

    } catch (error) {
      console.error("Fetch deleted products error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeletedProducts();
  }, []);

  // Undo delete
  const handleRestore = async (id) => {
    try {
      await restoreProduct(id);

      setProducts((prev) => prev.filter((product) => product._id !== id));

      alert("Product restored successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  // Permanent delete
  const handlePermanentDelete = async (id) => {
    if (!window.confirm("Delete permanently? This cannot be undone.")) {
      return;
    }

    try {
      await permanentlyDeleteProduct(id);

      setProducts((prev) => prev.filter((product) => product._id !== id));

      alert("Product permanently deleted!");
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-8 ml-64">
      <h1 className="text-2xl text-[#9F5B69] font-semibold">Recently Deleted</h1>

      <p className="text-sm text-gray-500 mt-1">
        Manage and restore your deleted products.
      </p>

      {products.length === 0 ? (
        <div className="bg-white p-10 rounded-xl text-center mt-10">
          <p className="text-gray-500">No recently deleted products.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow overflow-x-auto mt-10">
          <table className="w-full text-left">
            <thead className="text-[#9F5B69]">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Price</th>
                <th className="p-4">Deleted At</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody className="text-[#F5E3E6]">
              {products.map((product) => (
                <tr key={product._id} className="border-t">
                  <td className="p-4 font-medium text-[#9F5B69]" >{product.name}</td>

                  <td className="p-4 text-gray-500">₹{product.price}</td>

                  <td className="p-4 text-gray-500">
                    {product.deletedAt
                      ? new Date(product.deletedAt).toLocaleDateString()
                      : "-"}
                  </td>

                  <td className="p-4">
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleRestore(product._id)}
                        className="flex gap-1 items-center bg-green-100 text-green-700 px-4 py-2 rounded-lg hover:bg-green-200"
                      >
                        <Undo2 size={16} />
                        Undo
                      </button>

                      <button
                        onClick={() => handlePermanentDelete(product._id)}
                        className="bg-red-100 text-red-600 px-3 py-2 rounded-lg"
                      >
                        Delete Permanently
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RecentlyDeleted;