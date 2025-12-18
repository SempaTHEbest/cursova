import React from 'react';
import { ShoppingBag, Search, User, Shield, Wrench, CreditCard, Phone, MessageCircle, HelpCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Support = () => {
    const supportTopics = [
        {
            title: 'Forgot Password',
            description: 'Reset your Apple ID password quickly and securely.',
            icon: <Shield className="w-8 h-8" />,
            color: 'from-blue-500 to-cyan-500'
        },
        {
            title: 'Repairs',
            description: 'Get your device repaired by Apple certified technicians.',
            icon: <Wrench className="w-8 h-8" />,
            color: 'from-purple-500 to-pink-500'
        },
        {
            title: 'Billing',
            description: 'Manage subscriptions and review your purchase history.',
            icon: <CreditCard className="w-8 h-8" />,
            color: 'from-orange-500 to-red-500'
        },
        {
            title: 'Contact Support',
            description: 'Chat with our support team or schedule a call.',
            icon: <Phone className="w-8 h-8" />,
            color: 'from-green-500 to-emerald-500'
        }
    ];

    const quickLinks = [
        'Device Setup',
        'Software Update',
        'Warranty Info',
        'Community Forums',
        'Apple Care+',
        'Product Manual',
        'Troubleshooting',
        'Service Status'
    ];

    return (
        <div className="bg-black min-h-screen flex flex-col justify-between">
            <Navbar/>

            {/* Main Content */}
            <main className="max-w-6xl mx-auto px-6 pt-32 pb-16 text-white w-full">

                {/* Hero Section */}
                <div className="text-center mb-16 animate-in fade-in zoom-in duration-700">
                    <div className="flex items-center justify-center mb-6">
                        <HelpCircle className="w-16 h-16 text-[#2997ff]"/>
                    </div>
                    <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">Apple Support</h1>
                    <p className="text-2xl text-gray-400 mb-12">We're here to help.</p>

                    {/* Local Search Bar (Visual only for now) */}
                    <div className="max-w-2xl mx-auto relative group">
                        <Search
                            className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-blue-500 transition-colors"/>
                        <input
                            type="text"
                            placeholder="Search for topics..."
                            className="w-full bg-[#1c1c1e] border border-gray-800 rounded-2xl pl-14 pr-6 py-5 text-lg focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent transition placeholder-gray-500 text-white"
                        />
                    </div>
                </div>

                {/* Support Topics Grid */}
                <div className="grid md:grid-cols-2 gap-6 mb-16">
                    {supportTopics.map((topic, index) => (
                        <div
                            key={index}
                            className="group relative bg-[#1c1c1e] rounded-[30px] p-8 border border-gray-800 hover:border-gray-600 transition-all duration-500 overflow-hidden cursor-pointer hover:scale-[1.01]"
                            style={{
                                animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`
                            }}
                        >
                            <div
                                className={`absolute inset-0 bg-gradient-to-br ${topic.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}/>

                            <div className="relative z-10">
                                <div
                                    className="mb-4 text-[#2997ff] group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                                    {topic.icon}
                                </div>
                                <h3 className="text-2xl font-semibold mb-3 group-hover:text-white transition-colors">
                                    {topic.title}
                                </h3>
                                <p className="text-gray-400 group-hover:text-gray-200 mb-4 transition-colors">{topic.description}</p>
                                <div
                                    className="flex items-center gap-2 text-[#2997ff] group-hover:text-white text-sm font-medium">
                                    <span>Get Help</span>
                                    <span className="group-hover:translate-x-2 transition-transform">→</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Contact Options Banner */}
                <div
                    className="bg-gradient-to-r from-[#0071e3] to-[#5e5ce6] rounded-[30px] p-12 text-center relative overflow-hidden mb-16 shadow-2xl shadow-blue-900/20">
                    <div className="absolute inset-0 bg-black/20"/>
                    <div className="relative z-10">
                        <MessageCircle className="w-16 h-16 mx-auto mb-6 text-white"/>
                        <h2 className="text-4xl font-bold mb-4 text-white">Need More Help?</h2>
                        <p className="text-lg mb-8 text-blue-100">Our support team is available 24/7 to assist you</p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <button
                                className="px-8 py-4 bg-white text-[#0071e3] rounded-full font-semibold hover:bg-gray-100 transition transform hover:scale-105 shadow-xl">
                                Chat Now
                            </button>
                            <button
                                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition">
                                Schedule Call
                            </button>
                        </div>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-2xl font-bold mb-6 text-center text-gray-200">Quick Links</h3>
                    <div className="grid md:grid-cols-4 gap-4">
                        {quickLinks.map((link, i) => (
                            <button
                                key={i}
                                className="bg-[#1c1c1e] hover:bg-[#2c2c2e] rounded-xl p-4 text-center border border-gray-800 hover:border-gray-600 transition-all duration-300 group"
                                style={{
                                    animation: `fadeIn 0.4s ease-out ${i * 0.05}s both`
                                }}
                            >
                                <p className="font-medium text-gray-300 group-hover:text-[#2997ff] transition">{link}</p>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Bottom Info */}
                <div className="mt-16 text-center">
                    <div
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#1c1c1e] rounded-full border border-gray-800">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"/>
                        <span className="text-sm text-gray-400">All systems operational</span>
                    </div>
                </div>
            </main>
            <Footer/>

            <style jsx>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes fadeIn {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }
            `}</style>

        </div>

    );
}

export default Support;