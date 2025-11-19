import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import CustomFetch from "../../utils/CustomFetch";
import { ChevronRight, Star } from "lucide-react";
import { Helmet } from "react-helmet";
import backgroundImage from '../../assets/images/nutso3.png';
import Navbar from "../../components/Navbar";

const ProductList = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  // Rating + Comments
  const [rating, setRating] = useState(0);
  const [hoverStar, setHoverStar] = useState(null);
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);
  const [user, setUser] = useState([]);

  useEffect(() => {
    fetchProduct();
    fetchUser();
  }, [slug]);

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

  const fetchProduct = async () => {
    try {
      const response = await CustomFetch.get(`/product/${slug}`);
      const data = response.data.data;

      setProduct(data);
      setReviews(data.reviews || []);
      setSelectedImage(data.imageUrl?.[0]?.url || null);
    } catch (error) {
      console.log(error);
      alert("Error fetching product");
    }
  };

  const fetchUser = async () => {
    try {
      const response = await CustomFetch.get("/auth/current-user");
      setUser(response.data.data);
      console.log(response.data.data);
    } catch (error) {
      alert("Error fetching user data", error.message);
    }
  }

  const submitReview = async () => {
    if (!rating || !comment.trim()) {
      return alert("Please add rating & comment");
    }

    try {
      const reviewPayload = {
        review: {
          user: user._id, // replace with logged-in user
          rating,
          comment,
          date: new Date(),
        },
      };

      const response = await CustomFetch.patch(`/product/${product._id}`, reviewPayload);

      setReviews(response.data.data.reviews);
      setRating(0);
      setComment("");
    } catch (error) {
      console.log(error);
      alert("Error submitting review");
    }
  };

  // ⭐ FLOATING-PARTIAL STAR FILL
  const renderStars = (value, size = 28) => {
    return [...Array(5)].map((_, i) => {
      const fillPercent = Math.min(Math.max(value - i, 0), 1) * 100;

      return (
        <div key={i} className="relative" style={{ width: size, height: size }}>
          {/* Base star */}
          <Star
            className="absolute top-0 left-0 text-gray-300"
            style={{ width: size, height: size }}
          />

          {/* Filled portion */}
          <Star
            className="absolute top-0 left-0 text-blue-500"
            style={{
              width: size,
              height: size,
              clipPath: `inset(0 ${100 - fillPercent}% 0 0)`,
            }}
          />
        </div>
      );
    });
  };

  if (!product) {
    return <p className="text-center text-xl py-10">Loading Product...</p>;
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#FDF8E7', color: '#8B4513', minHeight: '100vh' }}>
      <Helmet>
        <title>Products | Best Quality Selection</title>
      </Helmet>

      <Navbar />

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-2 mt-24 text-amber-800">
          <Link to="/" className="hover:text-amber-600">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <span>All Products</span>
        </div>
      </div>


      <div className="container mx-auto px-8 md:px-16 py-16">


        {/* Product Title */}
        <h1 className="text-5xl font-bold -mt-10 text-gray-900">{product.name}</h1>
        <p className="text-lg text-gray-500">{product.category}</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-10">

          {/* LEFT — Main Image */}
          <div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
              <img
                src={selectedImage}
                className="w-full h-[520px] object-cover hover:scale-105 transition-transform duration-500"
                alt={product.name}
              />
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4 mt-4">
              {product.imageUrl?.map((img) => (
                <img
                  key={img._id}
                  src={img.url}
                  onClick={() => setSelectedImage(img.url)}
                  className={`w-full h-28 rounded-xl object-cover cursor-pointer transition-all 
                ${selectedImage === img.url
                      ? "border-[3px] border-blue-600 scale-105 shadow-md"
                      : "border border-gray-300 hover:scale-105"
                    }`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT — Product Info */}
          <div className="bg-white rounded-2xl shadow-xl p-10 border border-gray-100">

            {/* Price */}
            <p className="text-4xl font-bold text-blue-700">₹{product.price}</p>

            {/* HIGHEST RATING placed near price */}
            <div className="flex items-center gap-3 mt-4">
              <div className="flex">{renderStars(product.ratings, 32)}</div>
              <span className="text-xl font-semibold text-blue-700">
                {product.ratings.toFixed(1)} / 5
              </span>
            </div>

            {/* Stock */}
            <p className="mt-3 text-lg">
              <span className="font-semibold text-gray-800">Status:</span>{" "}
              <span
                className={`${product.isAvailable ? "text-green-600" : "text-red-600"
                  } font-semibold`}
              >
                {product.isAvailable ? "In Stock" : "Out of Stock"}
              </span>
            </p>

            {/* Brand */}
            <p className="text-lg mt-2">
              <span className="font-semibold text-gray-800">Brand:</span>{" "}
              {product.brand}
            </p>

            {/* SKU */}
            <p className="mt-1 text-sm text-gray-600">
              SKU: <span className="font-medium text-black">{product.SKU}</span>
            </p>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="mt-3">
                <p className="font-semibold mb-2 text-gray-900">Tags:</p>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-blue-100 text-blue-700 px-3 py-1 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

             <button
      onClick={() => handleAddToCart(product)}
      className="
        text-sm px-3 py-1.5 bg-blue-600 text-white rounded-full 
        hover:bg-blue-700 transition shadow-sm whitespace-nowrap mt-4
      "
    >
      Add to Cart
    </button>


            {/* DESCRIPTION placed beside price/rating now */}
            <div className="mt-10">
              <h2 className="text-3xl font-semibold text-gray-900 mb-3">
                Description
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>
          </div>
        </div>

        {/* ⭐ REVIEW BOX */}
        <div className="mt-20 bg-white p-10 rounded-2xl shadow-lg border border-gray-200">
          <h2 className="text-3xl font-semibold text-gray-900 mb-6">
            Leave a Rating & Review
          </h2>

          {/* Star Selection — Whole star selection only */}
          <div className="flex items-center gap-2 mb-6">
            {[1, 2, 3, 4, 5].map((value) => (
              <Star
                key={value}
                className={`cursor-pointer h-12 w-12 transition ${value <= (hoverStar || rating)
                    ? "fill-blue-500 text-blue-500"
                    : "text-gray-300"
                  }`}
                onMouseEnter={() => setHoverStar(value)}
                onMouseLeave={() => setHoverStar(null)}
                onClick={() => setRating(value)}
              />
            ))}
          </div>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full border px-5 py-4 text-lg rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
            placeholder="Write your feedback..."
            rows="4"
          ></textarea>

          <button
            onClick={submitReview}
            className="mt-5 bg-blue-700 text-white px-8 py-3 rounded-xl text-lg hover:bg-blue-800 transition shadow-md"
          >
            Submit Review
          </button>
        </div>

        {/* ⭐ Reviews List */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Customer Feedback
          </h2>

          {reviews.length === 0 ? (
            <p className="text-gray-600 text-lg">No reviews yet.</p>
          ) : (
            <div className="space-y-6">
              {reviews.map((r, i) => (
                <div
                  key={i}
                  className="p-6 bg-gray-50 rounded-2xl border border-gray-200 shadow-sm"
                >
                  <div className="flex items-center gap-1 mb-2">
                    {renderStars(r.rating, 24)}
                  </div>

                  <p className="text-gray-900 text-lg">{r.comment}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    – {r.user?.email}, {r.date
                      ? new Date(r.date).toLocaleDateString()
                      : "Unknown Date"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default ProductList;
