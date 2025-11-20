import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import CustomFetch from "../utils/CustomFetch";
import { useEffect } from "react";

export default function ProductCard({ product }) {
  const [liked, setLiked] = useState(product.isFavourite);
  const [user, setUser] = useState([]);

  const fetchCurrentUser = async () => {
    try{
      const response = await CustomFetch.get('/auth/current-user');
      setUser(response.data.data);
      console.log(response.data.data);
    }catch(error){
      console.log(error);
      alert("Error fetching user data");
    } 
  }
  const handleFavourite = async(productId) => {
    try {
      setLiked((prev) => !prev);
      const res = await CustomFetch.patch(`/product/${productId}/toggle-favourite`);
      console.log(res.data);
    } catch (error) {
      console.log("Error toggling favourite", error);
    } 
  }
  useEffect(() =>{
    fetchCurrentUser();
  },[])

  const handleAddToCart = async(product) => {
    try {
      const addCart = await CustomFetch.post('/cart/add-to-cart',{ 
         productId: product._id,
      quantity: 1,
      })
      alert("Product added to cart", addCart.data.data);
    } catch (error) {
      alert("Error adding to cart");
    }
  }

  return (
    <div className="
        group bg-white rounded-2xl border border-gray-100 
        shadow-sm hover:shadow-xl transition-all duration-300 
        overflow-hidden flex flex-col
    ">
      
      {/* Image Section */}
      <div className="relative overflow-hidden rounded-t-2xl">
        <Link to={`/product/${product.slug}`}>
          <img
            src={product.imageUrl?.[0]?.url || "/placeholder.png"}
            alt={product.name}
            className="
              w-full h-64 object-cover 
              transition-transform duration-300 
              group-hover:scale-105
            "
          />
        </Link>

        {/* Like Button */}
        <button
          onClick={() => {setLiked(!liked),
            handleFavourite(product._id)
          }}
          className="
            absolute top-3 right-3 bg-white/90 backdrop-blur 
            p-2 rounded-full shadow-md 
            hover:bg-white transition
          "
        >
          <Heart
            className={`h-5 w-5 transition ${
              liked ? "fill-red-500 text-red-500" : "text-gray-700"
            }`}
          />
        </button>
      </div>

      {/* Product Content */}
      <div className="p-5 flex flex-col flex-grow">

  {/* Title + Add to Cart Row */}
  <div className="flex items-start justify-between gap-3">
    <h3
      className="
        text-lg font-semibold text-amber-900 
        mb-1 line-clamp-1 group-hover:text-amber-700 transition
      "
    >
      <Link to={`/product/${product.slug}`}>
        {product.name}
      </Link>
    </h3>

    {/* ADD TO CART BUTTON */}
    <button
      onClick={() => handleAddToCart(product)}
      className="
        text-sm px-3 py-1.5 bg-blue-600 text-white rounded-full 
        hover:bg-blue-700 transition shadow-sm whitespace-nowrap
      "
    >
      Add to Cart
    </button>
  </div>

  {/* Category */}
  {product.category && (
    <span className="text-xs text-gray-500 mb-3 tracking-wide uppercase">
      {product.category}
    </span>
  )}

  {/* Price + View Button */}
  <div className="mt-auto flex items-center justify-between">
    <p className="text-xl font-bold text-amber-800">
      Rs. {product.price}
    </p>

    <Link
      to={`/product/${product.slug}`}
      className="
        text-sm px-4 py-2 bg-amber-600 text-white rounded-full 
        hover:bg-amber-700 transition shadow-sm
      "
    >
      View
    </Link>
  </div>
</div>


    </div>
  );
}
