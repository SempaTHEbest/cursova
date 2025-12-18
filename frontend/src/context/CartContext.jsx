import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    // 1. Завантажуємо корзину з localStorage при старті
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem("cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // 2. Щоразу, коли корзина змінюється, зберігаємо її в localStorage
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cartItems));
    }, [cartItems]);

    // Функція додавання товару
    const addToCart = (product) => {
        setCartItems((prevItems) => {
            // Перевіряємо, чи є вже такий товар
            const existingItem = prevItems.find((item) => item.id === product.id);

            if (existingItem) {
                // Якщо є - збільшуємо кількість
                return prevItems.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                // Якщо немає - додаємо новий (quantity = 1)
                return [...prevItems, { ...product, quantity: 1 }];
            }
        });
    };

    // Функція видалення товару
    const removeFromCart = (productId) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
    };

    // Зміна кількості (+/-)
    const updateQuantity = (productId, amount) => {
        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.id === productId
                    ? { ...item, quantity: Math.max(1, item.quantity + amount) }
                    : item
            )
        );
    };

    // Очистити корзину (після замовлення)
    const clearCart = () => {
        setCartItems([]);
    };

    // Підрахунок загальної суми
    const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    // Підрахунок кількості товарів (для бейджика в меню)
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            totalPrice,
            totalItems
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);