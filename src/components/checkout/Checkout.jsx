import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import ShippingAddress from "./ShippingAddress.jsx";
import { placeOrder } from "../../api.js";
import { useCart } from "../../Context/CartContext";

function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { clearCart } = useCart();

  // Receive product and quantity from Buy Now
  const {
    product,
    quantity = 1,
    cartItems = [],
    source,
  } = location.state || {};

  const isCartCheckout = source === "cart";

  const checkoutItems = isCartCheckout
    ? cartItems
    : product
      ? [{ ...product, quantity: Number(quantity) }]
      : [];

  const [shippingAddress, setShippingAddress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // If no product is selected
  if (checkoutItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-xl font-semibold">No product selected</h2>

        <button
          onClick={() => navigate("/collections")}
          className="mt-4 px-6 py-3 rounded-full bg-[#C9828F] text-white"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  // Calculate displayed prices
  const subtotal = checkoutItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const shippingFee = subtotal >= 999 ? 0 : 60;

  const totalAmount = subtotal + shippingFee;

  // Receive address from ShippingAddress component
  const handleAddressContinue = (address) => {
    setShippingAddress(address);
    setError("");
  };

  // Place order
  const handlePlaceOrder = async () => {
    if (loading) return;

    if (!shippingAddress) {
      setError("Please provide your delivery address.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // Data sent to backend
      const orderData = {
        shippingAddress: {
          fullName: shippingAddress.fullName,
          phone: shippingAddress.phone,
          email: shippingAddress.email,
          house: shippingAddress.house,
          street: shippingAddress.street,
          landmark: shippingAddress.landmark,
          city: shippingAddress.city,
          state: shippingAddress.state,
          pincode: shippingAddress.pincode,
          addressType: shippingAddress.addressType,
        },

        items: checkoutItems.map((item) => ({
          productId: item._id,
          quantity: Number(item.quantity),
        })),

        paymentMethod: "COD",
      };

      console.log("Sending order:", orderData);

      // Call backend API
      const result = await placeOrder(orderData);

      console.log("Order response:", result);

      if (!result.success || !result.order) {
        throw new Error(result.message || "Unable to place your order.");
      }

      // Clear basket only after successful cart checkout
if (isCartCheckout) {
  clearCart();
}

      // Navigate to confirmation with saved order
      navigate("/order-confirmation", {
        state: {
          order: result.order,
        },
        replace: true,
      });
    } catch (err) {
      console.error("Place order error:", err);

      setError(err.message || "Something went wrong while placing your order.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-10 px-4">
      {!shippingAddress ? (
        // STEP 1: Shipping Address Form
        <ShippingAddress onContinue={handleAddressContinue} />
      ) : (
        // STEP 2: Confirm Address and Order Summary
        <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-semibold mb-4">
            Confirm Your Delivery Address
          </h2>

          {/* Delivery Address */}
          <div className="text-gray-700 leading-7">
            <p>{shippingAddress.fullName}</p>

            <p>{shippingAddress.phone}</p>

            <p>{shippingAddress.email}</p>

            <p>
              {shippingAddress.house}, {shippingAddress.street}
            </p>

            {shippingAddress.landmark && <p>{shippingAddress.landmark}</p>}

            <p>
              {shippingAddress.city}, {shippingAddress.state}
            </p>

            <p>{shippingAddress.pincode}</p>
          </div>

          {/* Edit Address */}
          <button
            onClick={() => setShippingAddress(null)}
            className="mt-5 text-[#9F5B69] underline"
          >
            Edit Address
          </button>

          <hr className="my-5" />

          {/* Order Summary */}
          <h3 className="text-xl font-semibold mb-4">Order Summary</h3>

          {checkoutItems.map((item) => (
            <div key={item._id} className="flex justify-between gap-4 mb-3">
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </span>
            </div>
          ))}
          <div className="flex justify-between mt-3">
            <span>{shippingFee === 0 ? "Free" : `₹${shippingFee}`}</span>
          </div>

          <hr className="my-4" />

          {/* Total */}
          <div className="flex justify-between font-semibold text-lg">
            <span className="text-[#9F5B69]">
              ₹{totalAmount.toLocaleString("en-IN")}
            </span>
          </div>

          {/* Payment Method */}
          <p className="mt-4 text-sm text-gray-600">
            Payment Method: Cash on Delivery
          </p>

          {/* Error Message */}
          {error && <p className="text-red-500 text-sm mt-4">{error}</p>}

          {/* Place Order Button */}
          <button
            onClick={handlePlaceOrder}
            disabled={loading}
            className="w-full mt-5 py-3 rounded-full bg-[#B0886A] text-white font-semibold hover:bg-[#9F5B69] transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      )}
    </div>
  );
}

export default Checkout;
