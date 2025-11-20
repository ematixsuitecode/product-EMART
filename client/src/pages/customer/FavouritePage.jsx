import React, { useEffect, useState } from "react";
import { Heart, ShoppingCart, Star, Trash2 } from "lucide-react";
import CustomFetch from "../../utils/CustomFetch";
import { Link } from "react-router-dom";

export default function FavouritePage() {
  const [favourites, setFavourites] = useState([]);

  const fetchFavourites = async () => {
    try {
      const res = await CustomFetch.get("/product");
      const allProducts = res.data.data || [];
        const favItems = allProducts.filter(product => product.isFavourite === true);
      setFavourites(favItems);
    } catch (error) {
      console.log("Error loading favourites", error);
    }
  };

  const removeFromFavourite = async (productId) => {
    try {
      await CustomFetch.patch(`/product/${productId}/toggle-favourite`);
      setFavourites(favourites.filter((item) => item._id !== productId));
    } catch (error) {
      console.log("Error removing favourite", error);
    }
  };

  const addToCart = async (productId) => {
    try {
      await CustomFetch.post("/cart/add-to-cart", { productId, quantity: 1 });
      alert("Added to cart!");
    } catch (error) {
      alert("Could not add to cart");
    }
  };

  useEffect(() => {
    fetchFavourites();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Heart className="text-red-500" /> Favourite Items
      </h1>

      {favourites.length === 0 ? (
        <p className="text-center text-gray-500 text-lg mt-10">
          No favourite items yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {favourites.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-xl shadow p-4 border hover:shadow-lg transition"
            >
              {/* Image */}
              <Link to={`/product/${product.slug}`}>
                <img
                  src={product.imageUrl[0]?.url}
                  alt={product.name}
                  className="w-full h-44 object-cover rounded-lg"
                />
              </Link>

              {/* Title + Rating */}
              <div className="mt-3">
                <Link to={`/product/${product.slug}`}>
                  <h2 className="text-lg font-semibold text-gray-900 line-clamp-1">
                    {product.name}
                  </h2>
                </Link>

                {/* Rating */}
                <div className="flex items-center mt-1">
                  <Star size={16} className="text-yellow-400" />
                  <span className="ml-1 text-sm font-medium text-gray-700">
                    {product.ratings || 0}
                  </span>
                  <span className="ml-1 text-xs text-gray-500">
                    ({product.reviews?.length || 0} reviews)
                  </span>
                </div>

                {/* Price */}
                <p className="text-xl font-bold text-amber-700 mt-2">
                  ₹{product.price}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 flex items-center justify-between">
                <button
                  className="p-2 bg-red-50 text-red-600 rounded-full hover:bg-red-100"
                  onClick={() => removeFromFavourite(product._id)}
                >
                  <Trash2 size={18} />
                </button>

                <button
                  className="flex items-center gap-2 bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700"
                  onClick={() => addToCart(product._id)}
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
