import "./App.css";
import { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import { CartProvider } from "./Context/CartContext";
import { WishlistProvider } from "./Context/WishlistContext";
import { AuthProvider } from "./Context/AuthContext";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Login from "./components/Login/Login";
import ScrollTop from "./components/ScrollTop/ScrollTop";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import CartButton from "./components/CartButton/CartButton";

import Home from "./pages/Home/Home";
import Collections from "./pages/Collections/Collections";
import OurStory from "./pages/OurStory/OurStory";
import Reviews from "./pages/Reviews/Reviews";
import Contact from "./pages/Contact/Contact";
import Profile from "./pages/Profile/Profile";
import Cart from "./pages/Cart/Cart";
import UserDashboard from "./pages/UserDashboard/UserDashboard";
import MyOrders from "./pages/MyOrders/MyOrders";
import Wishlist from "./pages/Wishlist/Wishlist";
import OrderConfirmation from "./pages/OrderConfirmation/OrderConfirmation";
import OrderTracking from "./pages/OrderTracking/OrderTracking";

import Checkout from "./components/checkout/Checkout.jsx";
import ShippingAddress from "./components/checkout/ShippingAddress.jsx";

import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import ProductTest from "./ProductTest";

import AdminNavbar from "./AdminPages/AdminNavbar/AdminNavbar.jsx";
import AdminLogin from "./AdminPages/AdminLogin/AdminLogin.jsx";
import AdminDashboard from "./AdminPages/AdminDashboard/AdminDashboard.jsx";
import ProtectedAdminRoute from "./AdminPages/ProtectedAdminRoute/ProtectedAdminRoute.jsx";
import AddProduct from "./AdminPages/AddProduct/AddProduct.jsx";
import AdminProfile from "./AdminPages/AdminProfile/AdminProfile.jsx";

const AppContent = ({
  showLogin,
  setShowLogin,
  loginState,
  setLoginState,
  user,
  setUser,
}) => {
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith("/admin");
  const isAdminLogin = location.pathname === "/admin/login";

  return (
    <>
      {isAdminRoute ? (
        !isAdminLogin && <AdminNavbar />
      ) : (
        <Navbar
          setShowLogin={setShowLogin}
          setLoginState={setLoginState}
          user={user}
          setUser={setUser}
        />
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/ourstory" element={<OurStory />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route element={<ProtectedAdminRoute />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          <Route path="/admin/add-product" element={<AddProduct />} />
          <Route path="/admin/admin-profile" element={<AdminProfile />} />
        </Route>

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-orders"
          element={
            <ProtectedRoute>
              <MyOrders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/wishlist"
          element={
            <ProtectedRoute>
              <Wishlist />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user-dashboard"
          element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/checkout" element={<Checkout />} />
        <Route path="/shipping-address" element={<ShippingAddress />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/order-tracking/:orderId" element={<OrderTracking />} />
        <Route path="/test-api" element={<ProductTest />} />
      </Routes>

      {!isAdminRoute && (
        <>
          <Footer />
          <CartButton />
          <ScrollTop />

          {showLogin && (
            <Login
              setShowLogin={setShowLogin}
              currState={loginState}
              setLoginState={setLoginState}
              setUser={setUser}
            />
          )}
        </>
      )}
    </>
  );
};

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [loginState, setLoginState] = useState("login");
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  return (
    <CartProvider>
      <WishlistProvider>
        <BrowserRouter>
          <AuthProvider>
            <AppContent
              showLogin={showLogin}
              setShowLogin={setShowLogin}
              loginState={loginState}
              setLoginState={setLoginState}
              user={user}
              setUser={setUser}
            />
          </AuthProvider>
        </BrowserRouter>
      </WishlistProvider>
    </CartProvider>
  );
};

export default App;