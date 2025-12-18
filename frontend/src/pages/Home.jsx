import React from 'react';
import Navbar from "../components/Navbar"; // Додаємо Navbar
import Hero from "../components/Hero";
import Highlights from "../components/Highlights";
import Model from "../components/Model";
import Features from "../components/Features"; // Якщо цей компонент готовий, його теж варто вивести
import Footer from "../components/Footer"; // Додаємо Footer

const Home = () => {
    return (
        <main className="bg-black">
            <Navbar />

            <Hero />
            <Highlights />
            <Model />
            {/* <Features />  <-- Розкоментуй, якщо хочеш показати секцію Features */}

            <Footer />
        </main>
    );
};

export default Home;