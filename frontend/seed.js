import axios from 'axios';

// 👇 Перевір, чи це правильна адреса твого API (взяв з твого Swagger скріншота)
const API_URL = 'http://localhost:5174/api/v1/Products';

const products = [
    // --- MACBOOK ---
    {
        code: "MAC-AIR-13-M2",
        name: "MacBook Air 13\" M2",
        price: 999,
        description: "Incredibly thin design. M2 chip for ultra-fast performance. Up to 18 hours of battery life. Liquid Retina display.",
        imageUrl: "https://pngimg.com/d/macbook_PNG5.png"
    },
    {
        code: "MAC-AIR-15-M3",
        name: "MacBook Air 15\" M3",
        price: 1299,
        description: "The 15-inch Air gives you more room for what you love with a spacious Liquid Retina display. Supercharged by the M3 chip.",
        imageUrl: "https://pngimg.com/d/macbook_PNG65.png"
    },
    {
        code: "MAC-PRO-14-M3",
        name: "MacBook Pro 14\" M3 Pro",
        price: 1999,
        description: "The most advanced chips ever built for a personal computer. Up to 22 hours of battery life and the world's best laptop display.",
        imageUrl: "https://pngimg.com/d/macbook_PNG29.png"
    },
    {
        code: "MAC-PRO-16-M3-MAX",
        name: "MacBook Pro 16\" M3 Max",
        price: 3499,
        description: "Extreme performance for pro workflows. The M3 Max chip drives the most complex multitasking and creative apps.",
        imageUrl: "https://pngimg.com/d/macbook_PNG1.png"
    },
    // --- IMAC & DESKTOP ---
    {
        code: "IMAC-24-M3-BLUE",
        name: "iMac 24\" M3 Blue",
        price: 1299,
        description: "The world's best all-in-one computer, supercharged by M3. With a stunning 4.5K Retina display and best-in-class camera and audio.",
        imageUrl: "https://pngimg.com/d/imac_PNG4.png"
    },
    {
        code: "MAC-MINI-M2",
        name: "Mac mini M2",
        price: 599,
        description: "More muscle. More hustle. Mac mini with M2 is the speed you need for everything you do.",
        imageUrl: "https://pngimg.com/d/mac_mini_PNG4.png"
    },
    {
        code: "MAC-STUDIO-ULTRA",
        name: "Mac Studio M2 Ultra",
        price: 3999,
        description: "A creative powerhouse. M2 Ultra is the most powerful chip ever in a personal computer.",
        imageUrl: "https://pngimg.com/d/mac_pro_PNG12.png" // Використовуємо схоже зображення
    },
    {
        code: "MAC-PRO-TOWER",
        name: "Mac Pro",
        price: 6999,
        description: "Game-changing performance. Expansion that redefines what's possible. The ultimate Apple silicon workstation.",
        imageUrl: "https://pngimg.com/d/mac_pro_PNG1.png"
    },

    // --- IPHONE ---
    {
        code: "IPH-15-PRO-MAX-TI",
        name: "iPhone 15 Pro Max",
        price: 1199,
        description: "Forged in titanium. Features the game-changing A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever.",
        imageUrl: "https://pngimg.com/d/iphone_14_PNG18.png" // iPhone 15 схожий, використаємо якісне PNG
    },
    {
        code: "IPH-15-PRO-BLUE",
        name: "iPhone 15 Pro",
        price: 999,
        description: "Titanium design. A17 Pro chip. Pro camera system. 48MP Main | Ultra Wide | Telephoto.",
        imageUrl: "https://pngimg.com/d/iphone_14_PNG22.png"
    },
    {
        code: "IPH-15-PLUS",
        name: "iPhone 15 Plus",
        price: 899,
        description: "Dynamic Island. New 48MP Main camera. All-day battery life. And USB-C.",
        imageUrl: "https://pngimg.com/d/iphone_14_PNG2.png"
    },
    {
        code: "IPH-15-PINK",
        name: "iPhone 15 Pink",
        price: 799,
        description: "Durable color-infused glass and aluminum design. Dynamic Island bubbles up alerts and Live Activities.",
        imageUrl: "https://pngimg.com/d/iphone_13_PNG29.png"
    },
    {
        code: "IPH-14-MIDNIGHT",
        name: "iPhone 14",
        price: 699,
        description: "Full of fantastic features. Ceramic Shield. Water resistance. Emergency SOS via satellite.",
        imageUrl: "https://pngimg.com/d/iphone_14_PNG13.png"
    },
    {
        code: "IPH-SE-3",
        name: "iPhone SE (3rd Gen)",
        price: 429,
        description: "Serious power. Popular design. A superfast A15 Bionic chip and fast 5G.",
        imageUrl: "https://pngimg.com/d/iphone_SE_PNG7.png"
    },

    // --- IPAD ---
    {
        code: "IPAD-PRO-12-M2",
        name: "iPad Pro 12.9\"",
        price: 1099,
        description: "Astonishing performance. Incredibly advanced displays. Superfast wireless connectivity. Next-level Apple Pencil capabilities.",
        imageUrl: "https://pngimg.com/d/ipad_PNG15.png"
    },
    {
        code: "IPAD-AIR-5-BLUE",
        name: "iPad Air 5",
        price: 599,
        description: "Light. Bright. Full of might. Turbocharged by the Apple M1 chip. 12MP Ultra Wide front camera with Center Stage.",
        imageUrl: "https://pngimg.com/d/ipad_PNG12.png"
    },
    {
        code: "IPAD-10-YELLOW",
        name: "iPad 10th Gen",
        price: 449,
        description: "Lovable. Drawable. Magical. All-screen design. 10.9-inch Liquid Retina display.",
        imageUrl: "https://pngimg.com/d/ipad_PNG4.png"
    },
    {
        code: "IPAD-MINI-6-PURPLE",
        name: "iPad mini",
        price: 499,
        description: "Mega power. Mini sized. All-screen design with an 8.3-inch Liquid Retina display.",
        imageUrl: "https://pngimg.com/d/ipad_PNG3.png"
    },

    // --- WATCH ---
    {
        code: "WATCH-S9-MIDNIGHT",
        name: "Apple Watch Series 9",
        price: 399,
        description: "Smarter. Brighter. Mightier. S9 SiP. Double tap. Precision Finding for iPhone.",
        imageUrl: "https://pngimg.com/d/apple_watch_PNG20.png"
    },
    {
        code: "WATCH-ULTRA-2",
        name: "Apple Watch Ultra 2",
        price: 799,
        description: "Next-level adventure. The most rugged and capable Apple Watch. 36-hour battery life.",
        imageUrl: "https://pngimg.com/d/apple_watch_PNG16.png"
    },
    {
        code: "WATCH-SE-STARLIGHT",
        name: "Apple Watch SE",
        price: 249,
        description: "A great deal to love. Powerful features to help keep you connected, active, healthy, and safe.",
        imageUrl: "https://pngimg.com/d/apple_watch_PNG14.png"
    },

    // --- AUDIO & ACCESSORIES ---
    {
        code: "AIRPODS-PRO-2",
        name: "AirPods Pro (2nd Gen)",
        price: 249,
        description: "Up to 2x more Active Noise Cancellation. Transparency mode. Personalized Spatial Audio.",
        imageUrl: "https://pngimg.com/d/airpods_PNG2.png"
    },
    {
        code: "AIRPODS-MAX-SILVER",
        name: "AirPods Max",
        price: 549,
        description: "High-fidelity audio. Active Noise Cancellation with Transparency mode. Stunning design.",
        imageUrl: "https://pngimg.com/d/headphones_PNG10.png"
    },
    {
        code: "HOMEPOD-MIDNIGHT",
        name: "HomePod",
        price: 299,
        description: "Immersive, high-fidelity audio. Intelligent assistant. Works seamlessly with your Apple devices.",
        imageUrl: "https://pngimg.com/d/homepod_PNG2.png"
    },
    {
        code: "HOMEPOD-MINI-YELLOW",
        name: "HomePod mini",
        price: 99,
        description: "Room-filling sound. Intelligent assistant. Control your smart home.",
        imageUrl: "https://pngimg.com/d/homepod_PNG10.png"
    },
    {
        code: "MAGSAFE-CHARGER",
        name: "MagSafe Charger",
        price: 39,
        description: "The MagSafe Charger makes wireless charging a snap. Perfectly aligned magnets.",
        imageUrl: "https://pngimg.com/d/wireless_charger_PNG2.png"
    },
    {
        code: "MAGIC-MOUSE-BLACK",
        name: "Magic Mouse",
        price: 99,
        description: "Wireless and rechargeable, with an optimized foot design that lets it glide smoothly.",
        imageUrl: "https://pngimg.com/d/computer_mouse_PNG7675.png"
    }
];

const seedDatabase = async () => {
    console.log(`🚀 Starting database seed at ${API_URL}...`);
    let successCount = 0;
    let errorCount = 0;

    for (const product of products) {
        try {
            // Перевіряємо, чи такий товар вже є (опціонально, щоб не дублювати)
            // Але для простоти просто робимо POST
            await axios.post(API_URL, product);
            console.log(`✅ Added: ${product.name}`);
            successCount++;
        } catch (error) {
            // Якщо помилка 409 (Conflict), значить товар вже є - ігноруємо
            if (error.response?.status === 409 || error.response?.data?.message?.includes("exists")) {
                console.log(`⚠️ Skipped (exists): ${product.name}`);
            } else {
                console.error(`❌ Error adding [${product.name}]:`, error.message);
                errorCount++;
            }
        }
    }

    console.log(`\n🏁 Seeding finished!`);
    console.log(`Successfully added: ${successCount}`);
    console.log(`Errors: ${errorCount}`);
};

seedDatabase();