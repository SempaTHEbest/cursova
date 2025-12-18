import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#161617] text-gray-300 border-t border-[#2d2d2d]">
            <div className="max-w-7xl mx-auto px-5 py-12">

                {/* Основна сітка посилань */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">

                    {/* Колонка 1 */}
                    <div>
                        <h3 className="text-xs font-semibold text-gray-400 mb-4">Магазин і навчання</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Магазин</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Mac</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">iPad</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">iPhone</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Watch</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">AirPods</a></li>
                        </ul>
                    </div>

                    {/* Колонка 2 */}
                    <div>
                        <h3 className="text-xs font-semibold text-gray-400 mb-4">Послуги</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Apple Music</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Apple TV+</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Apple Arcade</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">iCloud+</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Apple One</a></li>
                        </ul>
                    </div>

                    {/* Колонка 3 */}
                    <div>
                        <h3 className="text-xs font-semibold text-gray-400 mb-4">Обліковий запис</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Керувати Apple ID</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Apple Store</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">iCloud.com</a></li>
                        </ul>
                    </div>

                    {/* Колонка 4 */}
                    <div>
                        <h3 className="text-xs font-semibold text-gray-400 mb-4">Apple Store</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Знайти магазин</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Genius Bar</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Покупка і допомога</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Статус замовлення</a></li>
                        </ul>
                    </div>

                    {/* Колонка 5 */}
                    <div>
                        <h3 className="text-xs font-semibold text-gray-400 mb-4">Про Apple</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Новини</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Керівництво Apple</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Кар'єра</a></li>
                            <li><a href="#" className="text-xs hover:text-white transition-colors">Зв'язатися з нами</a></li>
                        </ul>
                    </div>
                </div>

                {/* Нижня частина футера */}
                <div className="border-t border-[#2d2d2d] pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                            <span>© 2024 Apple Inc. Усі права захищено.</span>
                            <span className="hidden md:inline">|</span>
                            <a href="#" className="hover:text-gray-300 transition-colors">Конфіденційність</a>
                            <span className="hidden md:inline">|</span>
                            <a href="#" className="hover:text-gray-300 transition-colors">Умови використання</a>
                            <span className="hidden md:inline">|</span>
                            <a href="#" className="hover:text-gray-300 transition-colors">Карта сайту</a>
                        </div>
                        <div className="text-xs text-gray-500">
                            Україна
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;