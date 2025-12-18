import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

    const handleCheckout = () => {
        // Тут буде логіка відправки замовлення на бекенд (OrdersController) пізніше
        alert("Proceeding to checkout with total: $" + totalPrice);
    };

    return (
        <div className="min-h-screen bg-black text-white flex flex-col">
            <Navbar />

            <main className="max-w-4xl mx-auto px-6 pt-32 pb-16 w-full flex-grow animate-in fade-in duration-700">

                {/* Header */}
                <div className="border-b border-gray-800 pb-8 mb-8">
                    <h1 className="text-5xl font-bold mb-2">Review your bag.</h1>
                    <p className="text-gray-400">Free delivery and free returns.</p>
                </div>

                {cartItems.length === 0 ? (
                    <div className="text-center py-20 flex flex-col items-center">
                        <div className="bg-[#1c1c1e] p-6 rounded-full mb-6">
                            <ShoppingBag size={48} className="text-gray-500" />
                        </div>
                        <h2 className="text-3xl font-semibold mb-4">Your bag is empty.</h2>
                        <p className="text-gray-400 mb-8 max-w-md">
                            Everything looks better when it's full. Take a look at the latest accessories.
                        </p>
                        <Link
                            to="/store"
                            className="px-8 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col gap-8">
                        {/* Cart Items */}
                        <div className="space-y-6">
                            {cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex flex-col sm:flex-row items-center gap-6 bg-[#1c1c1e] p-6 rounded-[20px] border border-gray-800 hover:border-gray-600 transition-colors duration-300"
                                >
                                    {/* Image */}
                                    <div className="w-32 h-32 flex-shrink-0 bg-black/50 rounded-xl flex items-center justify-center p-2">
                                        <img
                                            src={item.imageUrl}
                                            alt={item.name}
                                            className="w-full h-full object-contain"
                                            onError={(e) => e.target.style.display = 'none'}
                                        />
                                    </div>

                                    {/* Info */}
                                    <div className="flex-grow text-center sm:text-left">
                                        <h3 className="text-2xl font-semibold mb-1">{item.name}</h3>
                                        <p className="text-gray-400 text-sm mb-4 line-clamp-1">{item.description}</p>
                                        <div className="text-xl font-bold text-[#0071e3]">${item.price}</div>
                                    </div>

                                    {/* Controls */}
                                    <div className="flex flex-col items-center gap-4">
                                        <div className="flex items-center gap-3 bg-black/50 rounded-full px-4 py-2 border border-gray-700">
                                            <button
                                                onClick={() => updateQuantity(item.id, -1)}
                                                className="hover:text-[#0071e3] transition disabled:opacity-50"
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus size={16} />
                                            </button>
                                            <span className="w-4 text-center font-medium">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, 1)}
                                                className="hover:text-[#0071e3] transition"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-gray-500 hover:text-red-500 text-sm flex items-center gap-1 transition"
                                        >
                                            <Trash2 size={14} /> Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Summary Footer */}
                        <div className="mt-8 border-t border-gray-800 pt-8 flex flex-col items-end gap-6">
                            <div className="text-right space-y-2">
                                <div className="flex justify-between w-64 text-gray-400">
                                    <span>Subtotal</span>
                                    <span>${totalPrice}</span>
                                </div>
                                <div className="flex justify-between w-64 text-gray-400">
                                    <span>Shipping</span>
                                    <span className="text-green-500">Free</span>
                                </div>
                                <div className="flex justify-between w-64 text-3xl font-bold text-white pt-4 border-t border-gray-800">
                                    <span>Total</span>
                                    <span>${totalPrice}</span>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={clearCart}
                                    className="px-6 py-3 text-gray-400 hover:text-white transition"
                                >
                                    Clear Bag
                                </button>
                                <button
                                    onClick={handleCheckout}
                                    className="px-10 py-3 bg-[#0071e3] hover:bg-[#0077ED] text-white rounded-full font-medium text-lg shadow-lg shadow-blue-900/20 active:scale-95 transition flex items-center gap-2"
                                >
                                    Check Out <ArrowRight size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default Cart;