import { useEffect, useState } from "react";
import { getProducts, updateProduct } from "./api";

function ProductTest() {

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    // Stores the product currently being edited
    const [editingProduct, setEditingProduct] = useState(null);

    // Stores updated form values
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        stock: ""
    });

    const [saving, setSaving] = useState(false);

    // Fetch products
    useEffect(() => {

        async function loadProducts() {

            try {

                const data = await getProducts();

                setProducts(data);

            } catch (err) {

                setError(err.message);

            } finally {

                setLoading(false);

            }
        }

        loadProducts();

    }, []);

    // Open edit form
    const handleEdit = (product) => {

        setEditingProduct(product);

        setFormData({
            name: product.name,
            price: product.price,
            stock: product.stock
        });

    };

    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

    };

    // Save updated product
    const handleUpdate = async (e) => {

        e.preventDefault();

        try {

            setSaving(true);
            setError("");

            const result = await updateProduct(
                editingProduct._id,
                {
                    name: formData.name.trim(),
                    price: Number(formData.price),
                    stock: Number(formData.stock)
                }
            );

            // Update React state
            setProducts((prev) =>
                prev.map((product) =>
                    product._id === editingProduct._id
                        ? result.product
                        : product
                )
            );

            // Close edit form
            setEditingProduct(null);

            alert("Product updated successfully!");

        } catch (err) {

            setError(err.message);

        } finally {

            setSaving(false);

        }

    };

    if (loading) {
        return <p>Loading products...</p>;
    }

    if (error && products.length === 0) {
        return <p>Error: {error}</p>;
    }

    return (

        <div>

            <h2>Petal & Purl Products</h2>

            {products.map((product) => (

                <div key={product._id}>

                    <h3>{product.name}</h3>

                    <p>Price: ₹{product.price}</p>

                    <p>Stock: {product.stock}</p>

                    <button onClick={() => handleEdit(product)}>
                        Edit Product
                    </button>

                    <hr />

                </div>

            ))}

            {editingProduct && (

                <div>

                    <h2>Edit Product</h2>

                    <form onSubmit={handleUpdate}>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Product Name"
                            required
                        />

                        <br /><br />

                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="Price"
                            min="0"
                            required
                        />

                        <br /><br />

                        <input
                            type="number"
                            name="stock"
                            value={formData.stock}
                            onChange={handleChange}
                            placeholder="Stock"
                            min="0"
                            required
                        />

                        <br /><br />

                        <button type="submit" disabled={saving}>
                            {saving ? "Saving..." : "Save Changes"}
                        </button>

                        <button
                            type="button"
                            onClick={() => setEditingProduct(null)}
                        >
                            Cancel
                        </button>

                    </form>

                </div>

            )}

            {error && <p>Error: {error}</p>}

        </div>

    );
}

export default ProductTest;