import React, { useEffect, useState } from 'react';
import { axiosClient } from '../api/axiosClient';
import { Trash2, Plus, Package, ShoppingCart, Users, RefreshCw } from 'lucide-react';

const Admin = () => {
    const [activeTab, setActiveTab] = useState('products'); // 'products', 'orders', 'clients'
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    // Стейт для форми створення товару
    const [newProduct, setNewProduct] = useState({
        code: '',
        name: '',
        price: '',
        description: '',
        imageUrl: ''
    });

    // Завантаження даних
    const fetchData = () => {
        setLoading(true);
        let endpoint = '';

        if (activeTab === 'products') endpoint = '/Products?PageNumber=1&PageSize=100';
        else if (activeTab === 'orders') endpoint = '/Orders';
        else if (activeTab === 'clients') endpoint = '/Clients';

        if (endpoint) {
            axiosClient.get(endpoint)
                .then(res => {
                    const result = res.data.data || res.data;
                    const items = result.items || result;
                    setData(Array.isArray(items) ? items : []);
                })
                .catch(err => console.error("Admin fetch error:", err))
                .finally(() => setLoading(false));
        }
    };

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    // 🔥 ФІКС ВИДАЛЕННЯ
    const handleDelete = async (id) => {
        if (!window.confirm("Ви впевнені, що хочете видалити цей запис?")) return;

        // Оптимістичне видалення: спочатку прибираємо з екрану, щоб було швидко
        const originalData = [...data];
        setData(data.filter(item => item.id !== id));

        try {
            let endpoint = '';
            if (activeTab === 'products') endpoint = `/Products/${id}`;
            else if (activeTab === 'orders') endpoint = `/Orders/${id}`;

            await axiosClient.delete(endpoint);
            // Якщо все ок — нічого не робимо, товар вже прибрали з екрану
        } catch (error) {
            console.error("Delete error:", error);
            alert("Помилка при видаленні");
            // Якщо помилка — повертаємо товар назад у таблицю
            setData(originalData);
        }
    };

    // 🔥 ФІКС СТВОРЕННЯ
    const handleCreateProduct = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...newProduct,
                price: parseFloat(newProduct.price)
            };

            const res = await axiosClient.post('/Products', payload);

            // Додаємо новий товар у таблицю відразу, не чекаючи перезавантаження
            const createdItem = res.data.data || res.data;
            if (createdItem) {
                setData([createdItem, ...data]);
            } else {
                fetchData(); // Якщо бекенд не повернув об'єкт, просто оновлюємо список
            }

            alert("Товар успішно створено!");
            setNewProduct({ code: '', name: '', price: '', description: '', imageUrl: '' }); // Очистити форму

        } catch (error) {
            console.error("Create error:", error);
            alert("Помилка при створенні товару. Перевірте консоль.");
        }
    };

    return (
        <div className="flex min-h-screen bg-black text-white pt-20">
            {/* SIDEBAR */}
            <aside className="w-64 bg-[#161617] border-r border-[#2d2d2d] p-5 hidden md:block fixed h-full">
                <h2 className="text-xl font-bold mb-8 px-4 text-white">Admin Panel</h2>
                <nav className="space-y-2">
                    <button
                        onClick={() => setActiveTab('products')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'products' ? 'bg-[#0071e3] text-white' : 'hover:bg-[#2d2d2d] text-gray-400'}`}
                    >
                        <Package size={20} /> Товари
                    </button>
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'orders' ? 'bg-[#0071e3] text-white' : 'hover:bg-[#2d2d2d] text-gray-400'}`}
                    >
                        <ShoppingCart size={20} /> Замовлення
                    </button>
                    <button
                        onClick={() => setActiveTab('clients')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'clients' ? 'bg-[#0071e3] text-white' : 'hover:bg-[#2d2d2d] text-gray-400'}`}
                    >
                        <Users size={20} /> Клієнти
                    </button>
                </nav>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 p-8 ml-0 md:ml-64">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold capitalize">{activeTab === 'products' ? 'Керування товарами' : activeTab}</h1>
                    <button onClick={fetchData} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors bg-[#2d2d2d] px-3 py-2 rounded-lg">
                        <RefreshCw size={16}/> Оновити
                    </button>
                </div>

                {/* PRODUCT CREATION FORM */}
                {activeTab === 'products' && (
                    <div className="bg-[#1c1c1e] p-6 rounded-2xl mb-8 border border-[#2d2d2d]">
                        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><Plus size={20}/> Додати новий товар</h3>
                        <form onSubmit={handleCreateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                type="text" placeholder="Артикул (Code)" required
                                className="bg-[#2c2c2e] border-none rounded-lg p-3 text-white focus:ring-2 focus:ring-[#0071e3] outline-none placeholder-gray-500"
                                value={newProduct.code} onChange={e => setNewProduct({...newProduct, code: e.target.value})}
                            />
                            <input
                                type="text" placeholder="Назва товару" required
                                className="bg-[#2c2c2e] border-none rounded-lg p-3 text-white focus:ring-2 focus:ring-[#0071e3] outline-none placeholder-gray-500"
                                value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                            />
                            <input
                                type="number" placeholder="Ціна" required
                                className="bg-[#2c2c2e] border-none rounded-lg p-3 text-white focus:ring-2 focus:ring-[#0071e3] outline-none placeholder-gray-500"
                                value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                            />
                            <input
                                type="text" placeholder="URL картинки"
                                className="bg-[#2c2c2e] border-none rounded-lg p-3 text-white focus:ring-2 focus:ring-[#0071e3] outline-none placeholder-gray-500"
                                value={newProduct.imageUrl} onChange={e => setNewProduct({...newProduct, imageUrl: e.target.value})}
                            />
                            <textarea
                                placeholder="Опис товару"
                                className="bg-[#2c2c2e] border-none rounded-lg p-3 text-white focus:ring-2 focus:ring-[#0071e3] md:col-span-2 outline-none placeholder-gray-500 min-h-[80px]"
                                value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                            />
                            <button type="submit" className="bg-[#0071e3] hover:bg-[#0077ED] text-white py-3 rounded-lg font-medium md:col-span-2 transition-colors shadow-lg shadow-blue-900/20">
                                Створити товар
                            </button>
                        </form>
                    </div>
                )}

                {/* DATA TABLE */}
                <div className="bg-[#1c1c1e] rounded-2xl border border-[#2d2d2d] overflow-hidden shadow-2xl">
                    {loading ? (
                        <div className="p-12 text-center text-gray-400 flex flex-col items-center">
                            <RefreshCw className="animate-spin mb-2" size={30}/>
                            Завантаження даних...
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                <tr className="bg-[#252527] text-gray-400 text-xs uppercase tracking-wider border-b border-[#2d2d2d]">
                                    <th className="p-4 font-medium">Product Info</th>
                                    <th className="p-4 font-medium">Image</th>
                                    <th className="p-4 font-medium">Price</th>
                                    <th className="p-4 font-medium text-right">Actions</th>
                                </tr>
                                </thead>
                                <tbody className="divide-y divide-[#2d2d2d]">
                                {data.length > 0 ? data.map((item) => (
                                    <tr key={item.id} className="hover:bg-[#2c2c2e] transition-colors group">
                                        <td className="p-4">
                                            <div className="font-bold text-white text-lg">{item.name}</div>
                                            <div className="text-xs text-gray-500 font-mono mt-1">{item.code}</div>
                                            <div className="text-xs text-gray-600 mt-1 truncate max-w-[200px]">{item.description}</div>
                                        </td>
                                        <td className="p-4">
                                            <div className="w-16 h-16 bg-white/5 rounded-lg flex items-center justify-center overflow-hidden border border-white/10">
                                                <img
                                                    src={item.imageUrl || "/assets/images/black.jpg"}
                                                    alt=""
                                                    className="w-full h-full object-contain"
                                                    onError={(e) => {e.target.style.display='none'}}
                                                />
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className="text-[#2997ff] font-bold text-xl">${item.price}</span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="bg-[#2d2d2d] text-gray-400 p-3 rounded-xl hover:bg-red-500/20 hover:text-red-500 transition-all duration-300 group-hover:scale-110"
                                                title="Видалити"
                                            >
                                                <Trash2 size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="5" className="p-12 text-center text-gray-500">
                                            <Package size={48} className="mx-auto mb-4 opacity-20"/>
                                            <p>Список порожній.</p>
                                        </td>
                                    </tr>
                                )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Admin;