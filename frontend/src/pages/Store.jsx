import React, { useEffect, useState } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';
import { axiosClient } from '../api/axiosClient';
import { useSearch } from '../context/SearchContext';
import Navbar from '../components/Navbar';
import { useCart } from '../context/CartContext'; // Імпорт контексту
import Footer from '../components/Footer';

export default function Store() {
    const [dbProducts, setDbProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { searchQuery } = useSearch();

    // Дістаємо функцію додавання в корзину
    const { addToCart } = useCart();

    const gradients = [
        'from-green-500 to-emerald-600',
        'from-blue-500 to-purple-600',
        'from-pink-500 to-rose-500',
        'from-orange-500 to-red-600',
        'from-indigo-500 to-cyan-500',
        'from-yellow-500 to-amber-600'
    ];

    const defaultFeatures = ['Official Warranty', 'Fast Shipping', 'Premium Support'];

    useEffect(() => {
        let active = true;

        const fetchProducts = async () => {
            setLoading(true);
            try {
                // Параметри для API + Анти-кеш
                const params = {
                    PageNumber: 1,
                    PageSize: 100,
                    _t: new Date().getTime()
                };

                // Відправляємо пошук на сервер
                if (searchQuery && searchQuery.trim() !== "") {
                    params.Search = searchQuery.trim();
                }

                const res = await axiosClient.get('/Products', { params });

                const responseData = res.data;
                let items = [];

                // Розбираємо відповідь сервера
                if (responseData.data && Array.isArray(responseData.data.items)) {
                    items = responseData.data.items;
                } else if (Array.isArray(responseData)) {
                    items = responseData;
                }

                // 🔥 ФІЛЬТРАЦІЯ НА КЛІЄНТІ (Щоб прибрати зайві товари, якщо сервер повернув "схожі")
                if (searchQuery && searchQuery.trim() !== "") {
                    const lowerQuery = searchQuery.toLowerCase().trim();
                    items = items.filter(product =>
                        product.name.toLowerCase().includes(lowerQuery) ||
                        (product.description && product.description.toLowerCase().includes(lowerQuery))
                    );
                }

                if (active) {
                    setDbProducts(items);
                }
            } catch (err) {
                console.error("Помилка завантаження Store:", err);
            } finally {
                if (active) setLoading(false);
            }
        };

        const timer = setTimeout(fetchProducts, 300);

        return () => {
            active = false;
            clearTimeout(timer);
        };
    }, [searchQuery]);

    return (
        <div className="min-h-screen bg-black text-white flex flex-col">
            <Navbar />

            <main className="max-w-7xl mx-auto px-6 pt-32 pb-16 w-full flex-grow">
                {/* Hero Section */}
                <div className="mb-16 animate-in fade-in slide-in-from-top-4 duration-700">
                    <h1 className="text-7xl font-bold mb-4 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
                        Store.
                    </h1>
                    <p className="text-2xl text-gray-400">
                        {searchQuery
                            ? `Showing results for "${searchQuery}"`
                            : "The best way to buy the products you love."}
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-40">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                    </div>
                ) : (
                    <>
                        {/* Products Grid */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {dbProducts.length > 0 ? (
                                dbProducts.map((product, index) => {
                                    const currentGradient = gradients[index % gradients.length];

                                    return (
                                        <div
                                            key={product.id}
                                            className="group relative bg-[#1c1c1e] rounded-[30px] p-8 border border-gray-800 hover:border-gray-600 transition-all duration-500 overflow-hidden flex flex-col h-[550px]"
                                            style={{
                                                animation: `fadeIn 0.6s ease-out ${index * 0.1}s both`
                                            }}
                                        >
                                            <div className={`absolute inset-0 bg-gradient-to-br ${currentGradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                                            <div className="relative z-10 flex flex-col h-full">
                                                <div className="flex-1 flex items-center justify-center mb-6 transform group-hover:scale-105 transition-transform duration-500">
                                                    <img
                                                        src={product.imageUrl}
                                                        alt={product.name}
                                                        className="h-48 w-full object-contain drop-shadow-2xl"
                                                        onError={(e) => {
                                                            e.target.style.display = 'none';
                                                        }}
                                                    />
                                                </div>

                                                <div className="mb-6">
                                                    <h3 className="text-3xl font-semibold mb-2 line-clamp-1">{product.name}</h3>
                                                    <p className="text-gray-400 text-sm mb-3 line-clamp-2 h-10">
                                                        {product.description || "Experience the amazing new technology from Apple."}
                                                    </p>
                                                </div>

                                                <div className="flex flex-wrap gap-2 mb-6">
                                                    {defaultFeatures.map((feature, i) => (
                                                        <span
                                                            key={i}
                                                            className="px-3 py-1 bg-gray-800/50 rounded-full text-xs text-gray-300 border border-gray-700 backdrop-blur-sm"
                                                        >
                                                            {feature}
                                                        </span>
                                                    ))}
                                                </div>

                                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-800/50">
                                                    <div>
                                                        <p className="text-xs text-gray-500">Starting at</p>
                                                        <p className="text-3xl font-semibold">${product.price}</p>
                                                    </div>

                                                    {/* 🔥 ОСЬ ТУТ КНОПКА З ФУНКЦІОНАЛОМ */}
                                                    <button
                                                        onClick={() => addToCart(product)}
                                                        className="px-8 py-3 bg-[#0071e3] hover:bg-[#0077ED] text-white rounded-full font-medium transition transform hover:scale-105 shadow-lg shadow-blue-900/20 active:scale-95"
                                                    >
                                                        Buy
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="col-span-full text-center py-20 text-gray-500 text-xl flex flex-col items-center gap-4">
                                    <p>Товарів за запитом "{searchQuery}" не знайдено.</p>
                                    <button
                                        onClick={() => window.location.href = '/store'}
                                        className="flex items-center gap-2 px-6 py-2 bg-gray-800 rounded-full hover:bg-gray-700 transition"
                                    >
                                        <RefreshCw size={16} /> Показати всі товари
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Promo Banner */}
                        <div className="mt-20 bg-gradient-to-r from-[#0071e3] to-[#5e5ce6] rounded-[30px] p-12 text-center relative overflow-hidden shadow-2xl shadow-blue-900/20">
                            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />
                            <div className="relative z-10">
                                <Sparkles className="w-12 h-12 mx-auto mb-4 text-white" />
                                <h2 className="text-4xl font-bold mb-4">Special Offer</h2>
                                <p className="text-lg mb-8 text-blue-100">Get up to $200 off when you trade in your old device</p>
                                <button className="px-8 py-3 bg-white text-[#0071e3] rounded-full font-semibold hover:bg-gray-100 transition transform hover:scale-105 shadow-xl">
                                    Learn More
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </main>

            <Footer />

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}