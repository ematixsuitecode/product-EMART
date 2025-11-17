import React from 'react';
import { Play, Facebook, Instagram, Search, User, ShoppingCart, Heart } from 'lucide-react';
import { Helmet } from 'react-helmet';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ChatWidget from '../../components/ChatWidget';
import backgroundImage from '../../assets/images/nutso3.png';

const AboutPage = () => {
    return (
        <>
            <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#FDF8E7', color: '#8B4513', minHeight: '100vh' }}>
                <Helmet>
                    <title>About | Ensure for why you order here</title>
                </Helmet>

                <div className="bg-cream-100 min-h-screen">
                    {/* Header */}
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

                        {/* Hero Section */}
                        <section className="relative h-64 md:h-96 bg-cover bg-center" style={{ backgroundImage: 'url("/placeholder.svg?height=400&width=1200")' }}>
                            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                                <h1 className="text-4xl md:text-6xl font-bold text-white">ABOUT US</h1>
                            </div>
                        </section>

                        {/* Breadcrumbs */}
                        <div className="container mx-auto px-4 py-4">
                            <p className="text-amber-800">Home &gt; About Us</p>
                        </div>

                        {/* Our Vision Section */}
                        <section className="container mx-auto px-4 py-12">
                            <div className="flex flex-col md:flex-row items-center">
                                <div className="md:w-1/2 mb-8 md:mb-0">
                                    <img src="/placeholder.svg?height=400&width=600" alt="Chairman" className="rounded-lg shadow-lg" />
                                </div>
                                <div className="md:w-1/2 md:pl-12">
                                    <h2 className="text-3xl font-bold text-amber-800 mb-6">OUR VISION</h2>
                                    <p className="text-lg mb-6">
                                        At E-Mart, we are committed to evolving with our customers — continuously
                                        listening, learning, and improving through their valuable feedback and
                                        behavior insights. Our goal is to seamlessly align with customer
                                        expectations by enhancing quality, expanding choices, and delivering
                                        excellence in every experience. We believe in growing together —
                                        empowering both our customers and our brand to reach new heights
                                        through trust, innovation, and satisfaction.
                                    </p>
                                    <p className="text-lg font-semibold">
                                        – The E-Mart Team<br />
                                        Chairman
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Watch Our Story Section */}
                        <section className="bg-amber-800 text-white py-16">
                            <div className="container mx-auto px-4 text-center">
                                <h2 className="text-3xl font-bold text-white mb-6">E-MART — A FRESH START TO SMART SHOPPING</h2>
                                <p className="text-lg mb-6">
                                    Welcome to <span className="font-semibold">E-Mart</span>, your new destination for quality, variety, and value.
                                    Though new to the market, we’re stepping forward with a fresh vision — to offer a seamless, reliable, and exciting shopping experience.
                                    From premium dry fruits and groceries to modern lifestyle products and electronics, we bring you the best under one trusted name.
                                    We’re building not just a brand, but a promise — to grow, evolve, and deliver excellence every single day.
                                </p>
                                <button className="bg-white text-amber-800 rounded-full p-4 hover:bg-amber-100 transition-colors">
                                    <Play className="h-8 w-8" />
                                </button>
                            </div>
                        </section>

                        {/* Nuttiest People Around Section 1 */}
                        <section className="container mx-auto px-4 py-12">
                            <div className="flex flex-col md:flex-row items-center">
                                <div className="md:w-1/2 mb-8 md:mb-0">
                                    <img src="/placeholder.svg?height=400&width=600" alt="Store Interior" className="rounded-lg shadow-lg" />
                                </div>
                                <div className="md:w-1/2 md:pl-12">
                                    <h2 className="text-3xl font-bold text-amber-800 mb-6">THE SMART CHOICE FOR EVERY SHOPPER</h2>
                                    <p className="text-lg mb-6">
                                        At E-Mart, we bring you a world of quality and variety — from everyday
                                        essentials to exclusive global products. Whether it’s premium dry fruits,
                                        fresh produce, top-brand electronics, or lifestyle must-haves, every item
                                        is carefully sourced and quality-checked to meet your expectations.
                                        We go beyond selling — we deliver trust, value, and a shopping
                                        experience that makes every customer feel special.
                                    </p>
                                    <button className="bg-amber-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-amber-600 transition-colors">
                                        Check Out The Store Now
                                    </button>
                                </div>
                            </div>
                        </section>

                        {/* Nuttiest People Around Section 2 */}
                        <section className="bg-cream-200 py-12">
                            <div className="container mx-auto px-4">
                                <div className="flex flex-col md:flex-row items-center">
                                    <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0">
                                        <h2 className="text-3xl font-bold text-amber-800 mb-6">THE SMART CHOICE AROUND</h2>
                                        <p className="text-lg mb-6">
                                            At <span className="font-semibold">E-Mart</span>, we believe in creating a sustainable and customer-centric shopping experience.
                                            Our commitment goes beyond selling — we carefully source products that are authentic, eco-friendly, and responsibly made.
                                            Every item you find at E-Mart is selected with quality, care, and trust in mind. From everyday essentials to exclusive collections,
                                            we ensure that what reaches you is pure, reliable, and thoughtfully delivered.
                                            Together, we strive to build a better tomorrow — where smart choices meet responsible living.
                                        </p>

                                    </div>
                                    <div className="md:w-1/2">
                                        <img src="/placeholder.svg?height=400&width=600" alt="Nuts in Bowls" className="rounded-lg shadow-lg" />
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Footer */}
                        <Footer />

                        {/* Fixed elements */}
                        <div style={{ position: 'fixed', bottom: '20px', right: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <ChatWidget />
                        </div>

                        {/* Free shipping banner */}
                        {/* <div className="fixed bottom-0 left-0 right-0 bg-amber-500 text-white py-2 text-center">
                    <p>Only INR620 away from free shipping</p>
                </div> */}
                    </main>
                </div>
            </div>
        </>
    );
};

export default AboutPage;