import React, { useEffect, useState } from 'react';
import { axiosClient } from '../api/axiosClient';
import { useSearch } from '../context/SearchContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Mac = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { setSearchQuery } = useSearch();

    const gradients = [
        'from-purple-500 to-indigo-600',
        'from-gray-500 to-gray-700',
        'from-blue-500 to-cyan-500',
    ];

    const defaultFeatures = ['M3 Chip', 'Liquid Retina', 'All-day Battery'];

    useEffect(() => {
        setSearchQuery(''); // Очищаємо інпут пошуку в навбарі

        const fetchMacs = async () => {
            setLoading(true);
            try {
                // Додаємо _t для Redis
                const params = {
                    PageNumber: 1,
                    PageSize: 100,
                    Search: 'Mac',
                    _t: new Date().getTime()
                };

                const res = await axiosClient.get('/Products', { params });
                const responseData = res.data;
                let items = [];

                if (responseData.data && Array.isArray(responseData.data.items)) {
                    items = responseData.data.items;
                } else if (Array.isArray(responseData)) {
                    items = responseData;
                }

                const macsOnly = items.filter(p => p.name.toLowerCase().includes("mac"));
                setProducts(macsOnly);
            } catch (error) {
                console.error("Error fetching Macs:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchMacs();
    }, [setSearchQuery]);

    return (
        <div className="min-h-screen bg-black text-white flex flex-col">
            <Navbar />

            <main className="max-w-7xl mx-auto px-6 pt-32 pb-16 w-full flex-grow">
                <div className="mb-20 animate-in fade-in slide-in-from-top-4 duration-700">
                    <h1 className="text-7xl font-bold mb-6">Mac.</h1>
                    <p className="text-3xl text-gray-400">If you can dream it, Mac can do it.</p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-40">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map((product, index) => {
                            const currentGradient = gradients[index % gradients.length];

                            return (
                                <div key={product.id}
                                     className="group relative bg-[#1c1c1e] rounded-[30px] p-8 border border-gray-800 hover:border-gray-600 transition-all duration-500 overflow-hidden flex flex-col h-[550px]"
                                     style={{ animation: `fadeIn 0.6s ease-out ${index * 0.1}s both` }}
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-br ${currentGradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                                    <div className="relative z-10 flex flex-col h-full">
                                        <div className="flex-1 flex justify-center items-center mb-6 transform group-hover:scale-105 transition-transform duration-500">
                                            <img
                                                src={product.imageUrl}
                                                alt={product.name}
                                                className="h-52 w-full object-contain drop-shadow-2xl"
                                                onError={(e) => {e.target.style.display='none'}}
                                            />
                                        </div>

                                        <div className="mb-6">
                                            <h3 className="text-3xl font-bold mb-2">{product.name}</h3>
                                            <p className="text-gray-400 text-sm line-clamp-2 h-10">
                                                {product.description || "Supercharged by M-series chips."}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {defaultFeatures.map((feature, i) => (
                                                <span key={i} className="px-3 py-1 bg-gray-800/50 rounded-full text-xs text-gray-300 border border-gray-700 backdrop-blur-sm">
                                                    {feature}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="mt-auto flex justify-between items-center pt-6 border-t border-gray-800/50">
                                            <div>
                                                <span className="text-xs text-gray-500 block">Starting at</span>
                                                <span className="font-bold text-xl">${product.price}</span>
                                            </div>
                                            <button className="px-8 py-3 bg-[#0071e3] hover:bg-[#0077ED] text-white rounded-full font-medium transition transform hover:scale-105 shadow-lg active:scale-95">
                                                Buy
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </main>
            <Footer />
            <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }`}</style>
        </div>
    );
};
export default Mac;