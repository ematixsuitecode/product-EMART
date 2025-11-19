'use client'

import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom'
import { ChevronRight, Heart } from 'lucide-react'
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CustomFetch from '../../utils/CustomFetch';
import backgroundImage from '../../assets/images/nutso3.png';
import ProductCard from '../../components/ProductCard';

export default function ProductPage() {
    const [priceRange, setPriceRange] = useState({ min: 0, max: 5900 });
    const [selectedCategories, setSelectedCategories] = useState([])
    const [products, setProducts] = useState([]);

    const categories = [
        { name: 'Chocolate', count: 12 },
        { name: 'Dates', count: 45 },
        { name: 'Dry Fruit', count: 32 },
        { name: 'Gifting', count: 18 },
        { name: 'Gourmet Products', count: 24 },
        { name: 'Honey', count: 8 },
        { name: 'Nuts', count: 36 },
        { name: 'Seeds', count: 15 },
        { name: 'Snacks', count: 22 },
        { name: 'Spices', count: 14 },
        { name: 'Stuffed Dates', count: 28 },
        { name: 'Sugar & Sweeteners', count: 9 },
        { name: 'Supplement', count: 6 },
    ];

    useEffect(() => {
        fetchProducts();
    }, []);

    const toggleCategory = (category) => {
        setSelectedCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        )
    }

    const fetchProducts = async () => {
        try {
            const response = await CustomFetch.get('/product');
            setProducts(response.data.data);
        } catch (error) {
            console.log(error);
            alert("Error fetching products");
        }
    }

    return (
        <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#FDF8E7', color: '#8B4513', minHeight: '100vh' }}>
            <Helmet>
                <title>Products | Best Quality Selection</title>
            </Helmet>

            <Navbar />

            <main className='pt-20'
                style={{
                    minHeight: '100vh',
                    backgroundImage: `url(${backgroundImage})`,
                    backgroundSize: 'auto',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'repeat',
                }}
            >

                {/* Hero Banner */}
                <div className="relative h-48 md:h-64 bg-cover bg-center bg-amber-700">
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <h1 className="text-4xl md:text-6xl font-bold text-white">ALL PRODUCTS</h1>
                    </div>
                </div>

                {/* Breadcrumb */}
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center gap-2 text-amber-800">
                        <Link to="/" className="hover:text-amber-600">Home</Link>
                        <ChevronRight className="h-4 w-4" />
                        <span>All Products</span>
                    </div>
                </div>

                <div className="container mx-auto px-4 lg:px-32 py-8">
                    <div className="flex flex-col lg:flex-row gap-8">

                        {/* Filters Sidebar */}
                        <div className="lg:w-1/4">
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h2 className="text-lg font-semibold text-amber-800 mb-4">FILTER</h2>

                                {/* Category Filter */}
                                <div className="mb-6">
                                    <h3 className="font-medium mb-3 text-amber-800">PRODUCT TYPE</h3>
                                    <div className="space-y-2">
                                        {categories.map((category) => (
                                            <label key={category.name} className="flex items-center gap-2">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedCategories.includes(category.name)}
                                                    onChange={() => toggleCategory(category.name)}
                                                    className="text-amber-600 rounded"
                                                />
                                                <span>{category.name}</span>
                                                <span className="text-gray-500 text-sm">({category.count})</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Products Grid */}
                        <div className="lg:w-3/4">
                            {products.length === 0 ? (
                                <p className="text-center text-xl font-semibold text-gray-700">
                                    Loading Products...
                                </p>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {products.map((product) => (
                                        <ProductCard key={product._id} product={product} />
                                    ))}
                                </div>

                            )}
                        </div>
                    </div>
                </div>

                <Footer />

                {/* Free Shipping Banner */}
                <div className="fixed bottom-0 left-0 right-0 bg-amber-500 text-white py-2 text-center">
                    <p>Congratulations! You&apos;ve got free shipping 🎉</p>
                </div>

            </main>
        </div>
    )
}

