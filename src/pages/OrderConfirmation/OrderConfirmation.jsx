import { useLocation, useNavigate } from "react-router-dom";

function OrderConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get order information from navigation state
  const order = location.state?.order;

  // If no order exists, don't show fake confirmation
  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-semibold">No order information found</h2>

        <button
          onClick={() => navigate("/collections")}
          className="mt-4 px-6 py-2 bg-pink-400 text-white rounded-full"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm p-8">
        {/* Success icon */}
        <div className="text-center">
          <div className="text-6xl mb-4">🎀</div>

          <h1 className="text-3xl font-semibold text-[#9F5B69]">
            Thank You for Your Order!
          </h1>

          <p className="text-gray-500 mt-3">
            Your order has been placed successfully.
          </p>

          <p className="text-gray-500">Little things, lovingly looped.</p>
        </div>

        <hr className="my-8 text-[#9F5B69]" />

        {/* Order ID */}
        <div className="text-center">
          <p className="text-gray-500 text-sm">Your Order ID</p>

          <h2 className="text-lg font-semibold mt-1">{order._id}</h2>
        </div>

        <hr className="my-8 text-[#9F5B69]" />

        {/* Products */}
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

        <div className="space-y-4">
          {order.items.map((item, index) => (
            <div
              key={item.product || index}
              className="flex justify-between items-center border-b pb-3 text-[#9F5B69]"
            >
              <div>
                <h3 className="font-medium">{item.name}</h3>

                <p className="text-sm text-gray-500">
                  Quantity: {item.quantity}
                </p>
              </div>

              <p className="font-medium">₹{item.price * item.quantity}</p>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="flex justify-between mt-6 text-lg font-semibold">
          <span>Total Amount</span>

          <span className="text-[#9F5B69]">₹{order.totalAmount}</span>
        </div>

        <hr className="my-8 text-[#9F5B69]" />

        {/* Shipping Address */}
        <h2 className="text-xl font-semibold mb-3">Delivery Address</h2>

        <div className="text-gray-600 text-sm leading-6">
          <p>{order.shippingAddress.fullName}</p>
          <p>{order.shippingAddress.phone}</p>
          <p>{order.shippingAddress.email}</p>
          <p>{order.shippingAddress.address}</p>
          <p>
            {order.shippingAddress.city}, {order.shippingAddress.state}
          </p>
          <p>PIN: {order.shippingAddress.pincode}</p>
        </div>

        <hr className="my-8 text-[#9F5B69]" />

        {/* Payment details */}
        <div className="flex justify-between">
          <span className="text-gray-500">Payment Method</span>

          <span className="font-medium">{order.paymentMethod}</span>
        </div>

        <div className="flex justify-between mt-3">
          <span className="text-gray-500">Payment Status</span>

          <span className="font-medium">{order.paymentStatus}</span>
        </div>

        <div className="flex justify-between mt-3">
          <span className="text-gray-500">Order Status</span>

          <span className="font-medium text-green-600">
            {order.orderStatus}
          </span>
        </div>

        {/* Continue shopping */}
        <div className="text-center mt-10">
          <button
            onClick={() => navigate("/collections")}
            className="bg-[#C9828F] hover:bg-[#9F5B69] text-white px-8 py-3 rounded-full transition"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;