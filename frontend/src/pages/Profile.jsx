import React, { useState } from 'react';
import { User, Mail, Lock, Camera, Check, Edit2, LogOut } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        firstName: 'Ivan',
        lastName: 'User',
        email: 'user@example.com'
    });
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setSaved(true);
        setIsEditing(false);
        setTimeout(() => setSaved(false), 2000);
    };

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    // Функція виходу
    const handleLogout = () => {
        // Тут можна додати логіку очищення токенів
        localStorage.clear();
        navigate('/auth'); // Перенаправлення на вхід
    };

    return (
        <div className="min-h-screen bg-black text-white flex flex-col justify-between">
            <Navbar />

            <main className="max-w-4xl mx-auto px-6 pt-32 pb-20 w-full flex-grow">

                {/* Success Toast */}
                {saved && (
                    <div className="mb-6 bg-green-500/10 border border-green-500/20 rounded-2xl p-4 flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
                        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-green-400 text-sm font-medium">Зміни успішно збережено</span>
                    </div>
                )}

                {/* Header with Logout */}
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h1 className="text-4xl font-semibold mb-2">Обліковий запис</h1>
                        <p className="text-gray-400">Керуйте своєю особистою інформацією.</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-5 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-full transition border border-red-500/20"
                    >
                        <LogOut className="w-4 h-4" />
                        Вийти
                    </button>
                </div>

                {/* Main Card */}
                <div className="bg-[#1c1c1e] rounded-[30px] border border-gray-800 overflow-hidden shadow-2xl">

                    {/* Avatar Section */}
                    <div className="p-8 border-b border-gray-800 bg-gradient-to-r from-blue-900/10 to-purple-900/10">
                        <div className="flex items-center gap-6">
                            <div className="relative group">
                                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-3xl font-semibold shadow-lg text-white">
                                    {formData.firstName[0]}{formData.lastName[0]}
                                </div>
                                <button className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition transform hover:scale-110">
                                    <Camera className="w-4 h-4 text-gray-900" />
                                </button>
                            </div>
                            <div>
                                <h2 className="text-2xl font-semibold mb-1 text-white">{formData.firstName} {formData.lastName}</h2>
                                <p className="text-gray-400 text-sm">{formData.email}</p>
                            </div>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="p-8">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-semibold text-gray-200">Особиста інформація</h3>
                            {!isEditing && (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="flex items-center gap-2 px-4 py-2 bg-[#0071e3] hover:bg-[#0077ED] rounded-full text-sm font-medium transition text-white"
                                >
                                    <Edit2 className="w-4 h-4" />
                                    Редагувати
                                </button>
                            )}
                        </div>

                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Ім'я</label>
                                    <input
                                        type="text"
                                        value={formData.firstName}
                                        onChange={(e) => handleChange('firstName', e.target.value)}
                                        disabled={!isEditing}
                                        className="w-full bg-[#2c2c2e] border border-transparent focus:border-[#0071e3] rounded-xl px-5 py-3 text-white transition disabled:opacity-60"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Прізвище</label>
                                    <input
                                        type="text"
                                        value={formData.lastName}
                                        onChange={(e) => handleChange('lastName', e.target.value)}
                                        disabled={!isEditing}
                                        className="w-full bg-[#2c2c2e] border border-transparent focus:border-[#0071e3] rounded-xl px-5 py-3 text-white transition disabled:opacity-60"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => handleChange('email', e.target.value)}
                                    disabled={!isEditing}
                                    className="w-full bg-[#2c2c2e] border border-transparent focus:border-[#0071e3] rounded-xl px-5 py-3 text-white transition disabled:opacity-60"
                                />
                            </div>
                        </div>

                        {isEditing && (
                            <div className="flex gap-3 mt-8 pt-6 border-t border-gray-800">
                                <button onClick={handleSave} className="flex-1 bg-[#0071e3] hover:bg-[#0077ED] text-white py-3 rounded-xl font-medium transition">
                                    Зберегти
                                </button>
                                <button onClick={() => setIsEditing(false)} className="px-8 bg-[#2c2c2e] hover:bg-[#3a3a3c] text-white py-3 rounded-xl font-medium transition">
                                    Скасувати
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>


        </div>
    );
}