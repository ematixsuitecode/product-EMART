import React, { useEffect, useState } from "react";
import { ChevronRight, Minus, Plus, Trash2 } from "lucide-react";
import CustomFetch from "../../utils/CustomFetch";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import Navbar from "../../components/Navbar";

const CartPage = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load cart from backend
  const fetchCart = async () => {
    try {
      const res = await CustomFetch.get("/cart");
      setCart(res.data);
    } catch (error) {
      console.log("Failed to load cart", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Update quantity
  const updateQuantity = async (productId, newQty) => {
    if (newQty < 1) return;

    try {
      const res = await CustomFetch.patch(`/cart/update-cart/${cart._id}`, {
        productId,
        quantity: newQty,
      });
      setCart(res.data.cart);
    } catch (error) {
      console.log("Update qty error", error);
    }
  };

  // Remove item from cart
  const removeItem = async () => {
    try {
      const res = await CustomFetch.delete(`/cart/delete-cart/${cart._id}`);
      setCart(res.data.cart);
    } catch (error) {
      console.log("Remove item error", error);
    }
  };

  if (loading) return <p className="text-center mt-20">Loading cart...</p>;

  if (!cart || cart.items.length === 0)
    return (
      <div className="text-center mt-20 text-xl font-semibold text-gray-700">
        🛒 Your cart is empty
      </div>
    );

  return (
     <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#FDF8E7', color: '#8B4513', minHeight: '100vh' }}>
          <Helmet>
            <title>Carts | Best Quality Selection</title>
          </Helmet>
    
          <Navbar />
    
          {/* Breadcrumb */}
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-2 mt-24 text-amber-800">
              <Link to="/" className="hover:text-amber-600">Home</Link>
              <ChevronRight className="h-4 w-4" />
              <span>Cart</span>
            </div>
          </div>
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-amber-800">Your Cart</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="md:col-span-2 space-y-4">
          {cart.items.map((item) => (
            <div
              key={item.product._id}
              className="flex items-center justify-between bg-white rounded-xl shadow p-4 border border-gray-100"
            >
              {/* Product Info */}
              <div className="flex items-center gap-4">
                <img
                  src={item.product.imageUrl[0].url}
                  alt={item.product.name}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    {item.product.name}
                  </h2>
                  <p className="text-sm text-gray-500">
                    ₹{item.product.price} each
                  </p>
                </div>
              </div>

              {/* Quantity Control */}
              <div className="flex items-center gap-3">
                <button
                  className="p-1.5 bg-gray-200 hover:bg-gray-300 rounded-full"
                  onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                >
                  <Minus size={16} />
                </button>

                <span className="min-w-[30px] text-center font-semibold">
                  {item.quantity}
                </span>

                <button
                  className="p-1.5 bg-gray-200 hover:bg-gray-300 rounded-full"
                  onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Price + Remove */}
              <div className="text-right">
                <p className="text-lg font-semibold text-amber-700">
                  ₹{item.totalPrice}
                </p>

                <button
                  className="text-red-500 hover:text-red-700 mt-1"
                  onClick={() => removeItem()}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Box */}
        <div className="bg-white p-6 shadow rounded-xl border border-gray-100 h-fit">
          <h2 className="text-xl font-semibold mb-4 text-amber-800">
            Order Summary
          </h2>

          <div className="flex justify-between mb-2">
            <span className="text-gray-700">Subtotal</span>
            <span className="font-semibold">₹{cart.subTotal}</span>
          </div>

          <div className="flex justify-between mb-2">
            <span className="text-gray-700">Discount</span>
            <span className="font-semibold">₹{cart.discount}</span>
          </div>

          <div className="border-t my-3"></div>

          <div className="flex justify-between text-lg font-bold text-amber-900">
            <span>Total</span>
            <span>₹{cart.grandTotal}</span>
          </div>

          <button className="w-full mt-5 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2.5 rounded-lg shadow">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
    </div>
  );
};

export default CartPage;
