import React, { useEffect, useState } from "react";
import { X, Plus, Minus, Trash2, ChevronRight } from "lucide-react";
import CustomFetch from "../../utils/CustomFetch";
import { Link } from "react-router-dom";

const CartPage = ({ isOpen, onClose }) => {
  const [cart, setCart] = useState(null);
  const [animate, setAnimate] = useState("slide-in");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setAnimate("slide-in");
      fetchCart();
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  const handleClose = () => {
    setAnimate("slide-out");
    setTimeout(() => {
      onClose();
    }, 300);
  };

  // Fetch cart
  const fetchCart = async () => {
    try {
      const res = await CustomFetch.get("/cart");
      setCart(res.data); // FIXED
    } catch (error) {
      console.log("Error loading cart", error);
    }
  };

  useEffect(() => {
    if (isOpen) fetchCart();
  }, [isOpen]);

  const updateQty = async (productId, qty) => {
    if (qty < 1) return;

    try {
      const res = await CustomFetch.patch(`/cart/update-cart/${cart._id}`, {
        productId,
        quantity: qty,
      });
      setCart(res.data.cart); // FIXED
    } catch (error) {
      console.log("Qty update failed");
    }
  };

  const removeItem = async () => {
    try {
      const res = await CustomFetch.delete(`/cart/delete-cart/${cart._id}`);
      setCart(res.data.cart); // FIXED
    } catch (error) {
      console.log("Remove failed");
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] bg-black/50 backdrop-blur-sm 
  ${animate === "slide-in" ? "fade-in" : "fade-out"}
`}
    >
      {/* Slide Drawer */}
      <div
        className={`
  fixed right-0 top-0 h-full+10 w-[400px] max-w-full 
  bg-white shadow-2xl border-l border-gray-200 
  rounded-l-xl flex flex-col
  ${animate}
`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="text-xl font-semibold text-gray-800">Cart</h2>
          <button onClick={handleClose}>
            <X size={24} className="text-gray-600 hover:text-black" />
          </button>
        </div>

        {/* Offer Ribbon */}
        <div className="bg-green-100 text-green-700 px-4 py-2 text-sm font-medium">
          🎉 You saved ₹126 on this order!
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {cart?.items?.map((item) => (
            <div
              key={item.product._id}
              className="flex items-center justify-between bg-gray-50 rounded-xl p-4 shadow-sm border"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.product.imageUrl[0]?.url}
                  alt=""
                  className="w-16 h-16 rounded-lg object-cover shadow-sm"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    ₹{item.product.price} / item
                  </p>
                </div>
              </div>

              {/* Qty Controls */}
              <div className="flex items-center gap-2">
                <button
                  className="bg-gray-200 p-1.5 rounded-full hover:bg-gray-300"
                  onClick={() => updateQty(item.product._id, item.quantity - 1)}
                >
                  <Minus size={14} />
                </button>

                <span className="text-sm font-semibold w-6 text-center">
                  {item.quantity}
                </span>

                <button
                  className="bg-gray-200 p-1.5 rounded-full hover:bg-gray-300"
                  onClick={() => updateQty(item.product._id, item.quantity + 1)}
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* Price + Delete */}
              <div className="flex flex-col items-end gap-1">
                <p className="text-sm font-bold text-gray-800">
                  ₹{item.totalPrice}
                </p>

                <button
                  onClick={() => removeItem(item.product._id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}

          {/* Add More Items */}
          <button className="w-full bg-gray-100 py-3 rounded-xl flex items-center justify-center gap-2 text-sm text-gray-700 font-medium border">
            <Link to="/products"> Add More Items </Link>+
          </button>

          {/* Coupon Box */}
          <div className="bg-gray-50 p-4 rounded-xl border shadow-sm">
            <p className="text-gray-700 text-sm font-medium">
              Apply Coupon for additional savings!
            </p>
            <button className="mt-3 w-full bg-amber-600 text-white py-2 rounded-lg hover:bg-amber-700">
              Apply Coupon
            </button>
          </div>

          {/* Bill Summary */}
          <div className="bg-white rounded-xl border shadow-md p-4">
            <h3 className="text-lg font-semibold mb-3 text-gray-800">
              Bill Summary
            </h3>

            <div className="flex justify-between text-sm text-gray-700 mb-1">
              <span>Subtotal</span>
              <span>₹{cart?.subTotal}</span>
            </div>

            <div className="flex justify-between text-sm text-gray-700 mb-1">
              <span>Discount</span>
              <span>₹{cart?.discount}</span>
            </div>

            <hr className="my-3" />

            <div className="flex justify-between text-lg font-bold text-gray-900">
              <span>Total</span>
              <span>₹{cart?.grandTotal}</span>
            </div>
          </div>
        </div>

        {/* Bottom Checkout Button */}
        <div className="p-4 border-t shadow-xl">
          <button className="w-full bg-pink-600 text-white font-semibold py-3 text-lg rounded-xl hover:bg-pink-700 flex items-center justify-center gap-2">
            Proceed to Checkout
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
