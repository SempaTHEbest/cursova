import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SearchProvider } from "./context/SearchContext";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext"; // <--- Імпорт 1

import Home from "./pages/Home";
import Store from "./pages/Store";
import Mac from "./pages/Mac";
import IPhone from "./pages/IPhone";
import Support from "./pages/Support";
import Profile from "./pages/Profile";
import Auth from "./pages/Auth";
import Cart from "./pages/Cart"; // <--- Імпорт 2 (створимо цей файл нижче)

const App = () => {
    return (
        <AuthProvider>
            <CartProvider> {/* <--- Обгортаємо тут */}
                <SearchProvider>
                    <BrowserRouter>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/store" element={<Store />} />
                            <Route path="/mac" element={<Mac />} />
                            <Route path="/iphone" element={<IPhone />} />
                            <Route path="/support" element={<Support />} />
                            <Route path="/profile" element={<Profile />} />
                            <Route path="/auth" element={<Auth />} />
                            <Route path="/cart" element={<Cart />} /> {/* <--- Новий маршрут */}
                            <Route path="*" element={<div className="bg-black text-white h-screen pt-32 text-center">404 - Page Not Found</div>} />
                        </Routes>
                    </BrowserRouter>
                </SearchProvider>
            </CartProvider>
        </AuthProvider>
    );
};

export default App;