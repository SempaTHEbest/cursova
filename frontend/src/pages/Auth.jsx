import React, { useState } from "react";
import { axiosClient } from "../api/axiosClient";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { appleImg } from "../utils";

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: ""
    });

    const navigate = useNavigate();
    const { login } = useAuth();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                // 🔥 СПРОБУЙ /Auth/login ЗАМІСТЬ /Users/login
                // Якщо не спрацює - перевір у Swagger точну адресу POST запиту на логін
                const res = await axiosClient.post("/Auth/login", {
                    email: formData.email,
                    password: formData.password
                });

                // Отримуємо токен (перевіряємо різні варіанти відповіді бекенду)
                const token = res.data.data?.accessToken || res.data.token || res.data.accessToken || res.data;

                if (token && typeof token === 'string') {
                    login(token);
                    navigate("/admin");
                } else {
                    console.error("Token response:", res.data);
                    alert("Сервер не повернув коректний токен.");
                }

            } else {
                // Реєстрація
                await axiosClient.post("/Auth/register", formData);
                alert("Успішна реєстрація! Тепер увійдіть.");
                setIsLogin(true);
            }
        } catch (err) {
            console.error("Auth Error:", err);
            const errorMsg = err.response?.data?.errorMessage || "Помилка сервера (404 - неправильна адреса або 500)";
            alert(errorMsg);
        }
    };

    return (
        <section className="bg-black min-h-screen flex items-center justify-center pt-20 pb-10 px-5">
            <div className="w-full max-w-[400px]">
                <div className="flex justify-center mb-10">
                    <img src={appleImg} width={40} alt="logo"/>
                </div>

                <h1 className="text-white text-3xl font-semibold text-center mb-8">
                    {isLogin ? "Вхід в Apple ID" : "Створити Apple ID"}
                </h1>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {!isLogin && (
                        <div className="flex gap-4">
                            <input
                                name="firstName"
                                type="text"
                                placeholder="Ім'я"
                                className="bg-[#1c1c1e] text-white p-4 rounded-xl border border-gray-700 w-full focus:outline-none focus:border-blue-500"
                                onChange={handleChange}
                                required
                            />
                            <input
                                name="lastName"
                                type="text"
                                placeholder="Прізвище"
                                className="bg-[#1c1c1e] text-white p-4 rounded-xl border border-gray-700 w-full focus:outline-none focus:border-blue-500"
                                onChange={handleChange}
                                required
                            />
                        </div>
                    )}

                    <input
                        name="email"
                        type="email"
                        placeholder="Email або телефон"
                        className="bg-[#1c1c1e] text-white p-4 rounded-xl border border-gray-700 focus:outline-none focus:border-blue-500"
                        autoComplete="username"
                        onChange={handleChange}
                        required
                    />
                    <input
                        name="password"
                        type="password"
                        placeholder="Пароль"
                        className="bg-[#1c1c1e] text-white p-4 rounded-xl border border-gray-700 focus:outline-none focus:border-blue-500"
                        autoComplete="current-password"
                        onChange={handleChange}
                        required
                    />

                    <button className="bg-[#0071e3] text-white py-4 rounded-xl mt-4 font-medium hover:bg-[#0077ED] transition-colors">
                        {isLogin ? "Увійти" : "Продовжити"}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-gray-400 text-sm">
                        {isLogin ? "Немає Apple ID? " : "Вже є акаунт? "}
                        <span className="text-[#2997ff] cursor-pointer hover:underline" onClick={() => setIsLogin(!isLogin)}>
                      {isLogin ? "Створити зараз" : "Увійти"}
                  </span>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Auth;