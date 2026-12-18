import gs_logo from "./gs_logo.jpg"
import happy_store from "./happy_store.webp"
import upload_area from "./upload_area.svg"
import hero_model_img from "./hero_model_img.png"
import hero_product_img1 from "./hero_product_img1.png"
import hero_product_img2 from "./hero_product_img2.png"
import product_img1 from "./product_img1.png"
import product_img2 from "./product_img2.png"
import product_img3 from "./product_img3.png"
import product_img4 from "./product_img4.png"
import product_img5 from "./product_img5.png"
import product_img6 from "./product_img6.png"
import product_img7 from "./product_img7.png"
import product_img8 from "./product_img8.png"
import product_img9 from "./product_img9.png"
import product_img10 from "./product_img10.png"
import product_img11 from "./product_img11.png"
import product_img12 from "./product_img12.png"
import product_img13 from "./product_img13.png"
import product_img14 from "./product_img14.png"
import product_img15 from "./product_img15.png"
import product_img16 from "./product_img16.png"
import { ClockFadingIcon, HeadsetIcon, SendIcon } from "lucide-react";
import profile_pic1 from "./profile_pic1.jpg"
import profile_pic2 from "./profile_pic2.jpg"
import profile_pic3 from "./profile_pic3.jpg"

export const assets = {
    upload_area, hero_model_img,
    hero_product_img1, hero_product_img2, gs_logo,
    product_img1, product_img2, product_img3, product_img4, product_img5, product_img6,
    product_img7, product_img8, product_img9, product_img10, product_img11, product_img12,
    product_img13, product_img14, product_img15, product_img16,
}

export const categories = ["Audio", "Wearables", "Mobiles & Accessories", "Computers & Accessories", "Smart Home", "Home & Kitchen", "Beauty & Health", "Sports & Fitness", "Books & Learning", "Toys & Games"];

export const dummyRatingsData = [
    { id: "rat_1", rating: 4, review: "I was a bit skeptical at first, but this product turned out to be even better than I imagined. The quality feels premium, it's easy to use, and it delivers exactly what was promised.", user: { name: 'Aarav Sharma', image: profile_pic1 }, productId: "prod_1", createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)', updatedAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)', product: { name: 'Modern table lamp', category: 'Decoration', id: 'prod_1' } },
    { id: "rat_2", rating: 5, review: "Great value for the price. Delivery was quick and packaging was solid. Would definitely order again from this store.", user: { name: 'Priya Nair', image: profile_pic2 }, productId: "prod_2", createdAt: 'Sat Jul 18 2025 14:51:25 GMT+0530 (India Standard Time)', updatedAt: 'Sat Jul 18 2025 14:51:25 GMT+0530 (India Standard Time)', product: { name: 'Soundbar 1700D', category: 'Home Theatre', id: 'prod_2' } },
    { id: "rat_3", rating: 4, review: "Works exactly as described. Battery life could be slightly better, but overall a very good buy at this price point.", user: { name: 'Bessie Cooper', image: profile_pic3 }, productId: "prod_3", createdAt: 'Sat Jul 17 2025 14:51:25 GMT+0530 (India Standard Time)', updatedAt: 'Sat Jul 17 2025 14:51:25 GMT+0530 (India Standard Time)', product: { name: 'Smartwatch', category: 'Smartwatch', id: 'prod_3' } },
    { id: "rat_4", rating: 5, review: "Amazing sound quality for the size. Set up in under two minutes and it has been running flawlessly since.", user: { name: 'Kristin Watson', image: profile_pic1 }, productId: "prod_4", createdAt: 'Sat Jul 16 2025 14:51:25 GMT+0530 (India Standard Time)', updatedAt: 'Sat Jul 16 2025 14:51:25 GMT+0530 (India Standard Time)', product: { name: 'Wireless headphones', category: 'Headphones', id: 'prod_4' } },
    { id: "rat_5", rating: 4, review: "Overall, I'm very happy with this purchase. Setup took a bit longer than expected, but the build quality is genuinely good.", user: { name: 'Rohit Verma', image: profile_pic2 }, productId: "prod_5", createdAt: 'Sat Jul 15 2025 14:51:25 GMT+0530 (India Standard Time)', updatedAt: 'Sat Jul 15 2025 14:51:25 GMT+0530 (India Standard Time)', product: { name: 'Fitness tracker band', category: 'Smartwatch', id: 'prod_5' } },
    { id: "rat_6", rating: 5, review: "Ordered during a sale and it exceeded expectations. GoCart support was also quick to answer my questions before purchase.", user: { name: 'Sneha Iyer', image: profile_pic3 }, productId: "prod_6", createdAt: 'Sat Jul 14 2025 14:51:25 GMT+0530 (India Standard Time)', updatedAt: 'Sat Jul 14 2025 14:51:25 GMT+0530 (India Standard Time)', product: { name: 'Security camera', category: 'Home & Kitchen', id: 'prod_6' } },
]

export const dummyStoreData = {
    id: "store_1",
    userId: "user_1",
    name: "Happy Shop",
    description: "At Happy Shop, we believe shopping should be simple, smart, and satisfying. Whether you're hunting for the latest fashion trends, top-notch electronics, home essentials, or unique lifestyle products — we've got it all under one digital roof.",
    username: "happyshop",
    address: "3rd Floor, Happy Shop, New Building, 123 Street, C Sector, Bengaluru, KA 560001",
    status: "approved",
    isActive: true,
    logo: happy_store,
    email: "happyshop@example.com",
    contact: "+91 9876543210",
    createdAt: "2025-09-04T09:04:16.189Z",
    updatedAt: "2025-09-04T09:04:44.273Z",
    user: {
        id: "user_1",
        name: "Raj Sawant",
        email: "raj@gocart.example",
        image: gs_logo,
    }
}

const daysAgo = (days) => new Date(Date.now() - days * 86400000).toISOString();

const makeProduct = (id, name, description, mrp, price, images, category, ratingCount, createdAt, inStock = true) => ({
    id,
    name,
    description,
    mrp,
    price,
    images,
    storeId: "seller_1",
    inStock,
    store: dummyStoreData,
    category,
    rating: Array.from({ length: ratingCount }, (_, i) => dummyRatingsData[i % dummyRatingsData.length]),
    createdAt,
    updatedAt: createdAt,
});

export const productDummyData = [
    // ── Audio ───────────────────────────────────────────────────────────
    makeProduct("prod_1", "Modern table lamp", "A sleek LED table lamp with three brightness modes and warm ambient glow. Perfect for study desks and bedside tables.", 1499, 899, [product_img1], "Home & Kitchen", 2, daysAgo(2)),
    makeProduct("prod_2", "boAt Aavante Bar 1700D soundbar", "120W 2.1 channel soundbar, Bluetooth 5.3, HDMI ARC, wired subwoofer and multiple EQ modes. Best-seller home theatre upgrade.", 7990, 5499, [product_img2], "Audio", 6, daysAgo(3)),
    makeProduct("prod_4", "boAt Rockerz 550 over-ear headphones", "50mm dynamic drivers, 20 hours playback, plush protein leather cushions and deep bass isolation.", 3990, 1999, [product_img4], "Audio", 6, daysAgo(5)),
    makeProduct("prod_8", "5.1 channel home theatre system", "Surround sound with Bluetooth, USB, FM and AUX. Room-filling 80W RMS for movies and parties.", 25990, 18999, [product_img13], "Audio", 6, daysAgo(9)),
    makeProduct("prod_9", "TWS earbuds with ANC", "Active noise cancellation 32dB, 40ms low-latency gaming mode, IPX5, 50-hour case battery.", 4999, 2999, [product_img9], "Audio", 6, daysAgo(10)),
    makeProduct("prod_14", "Bluetooth party speaker 40W", "IPX6 outdoor speaker with RGB light show, TWS pairing, karaoke mic input and 12-hour playback.", 4999, 2999, [product_img15], "Audio", 4, daysAgo(15)),
    makeProduct("prod_17", "Bluetooth neckband earphones", "10-minute charge gives 10 hours play, magnetic earbuds, IPX5, deep bass 10mm drivers.", 1299, 799, [product_img4], "Audio", 2, daysAgo(18)),
    makeProduct("prod_21", "soundcore Space Q45 headphones", "Adaptive ANC, 50-hour battery, LDAC Hi-Res audio and app-based EQ tuning.", 8999, 5999, [product_img9], "Audio", 4, daysAgo(22)),
    makeProduct("prod_22", "Mivi Fort S100 soundbar", "100W soundbar with Dolby Digital, optical and coaxial in, and a wireless subwoofer.", 11999, 7499, [product_img2], "Audio", 4, daysAgo(25)),

    // ── Wearables ───────────────────────────────────────────────────────
    makeProduct("prod_3", "Noise ColorFit Pro 5 smartwatch", "1.85-inch AMOLED, Bluetooth calling, SpO2, 100+ sports modes, 7-day battery.", 4999, 3499, [product_img3], "Wearables", 4, daysAgo(4)),
    makeProduct("prod_5", "Fire-Bolt Phoenix smartwatch", "AI voice assistant, 120 sports modes, 1.39-inch display.", 3999, 2199, [product_img5], "Wearables", 4, daysAgo(6)),
    makeProduct("prod_10", "Premium titanium smartwatch", "Sapphire display, metallic body, built-in GPS, 14-day battery, comprehensive health tracking.", 24999, 19499, [product_img10], "Wearables", 6, daysAgo(11)),
    makeProduct("prod_15", "Fitness tracker band", "AMOLED screen, heart-rate + sleep monitoring, 30+ workout modes, 10-day battery.", 1999, 1199, [product_img16], "Wearables", 2, daysAgo(16)),
    makeProduct("prod_23", "OnePlus Watch 2 replica", "RTOS + Wear OS dual stack, 100-hour battery, 110 workout modes and 24x7 health metrics.", 9999, 7499, [product_img3], "Wearables", 4, daysAgo(26)),
    makeProduct("prod_24", "Samsung Galaxy Fit 3 band", "Slim aluminium band with 1.6-inch AMOLED, auto workout detection and 13-day battery.", 5299, 3999, [product_img5], "Wearables", 2, daysAgo(29)),

    // ── Mobiles & Accessories ───────────────────────────────────────────
    makeProduct("prod_7", "Stylus pen for iPad and tablets", "Tilt-sensitive, palm rejection, magnetic cap, 10-hour draw time. No pairing needed.", 8999, 5999, [product_img7], "Mobiles & Accessories", 2, daysAgo(8)),
    makeProduct("prod_13", "65W GaN USB-C fast charger", "Three-port GaN, charges laptop + two phones simultaneously, braided cable.", 1999, 1299, [product_img14], "Mobiles & Accessories", 2, daysAgo(14)),
    makeProduct("prod_25", "Spigen slim phone case (iPhone 15)", "Military-grade drop protection, raised bezels, precise cutouts. Available for iPhone 14/15/15 Pro.", 999, 699, [product_img7], "Mobiles & Accessories", 2, daysAgo(31)),
    makeProduct("prod_26", "MagSafe wireless charger 15W", "Qi2 certified 15W pad with smart charging management and a soft braided cable.", 2499, 1799, [product_img14], "Mobiles & Accessories", 4, daysAgo(33)),

    // ── Computers & Accessories ─────────────────────────────────────────
    makeProduct("prod_11", "RGB gaming mouse", "7200 DPI optical sensor, 8 programmable buttons, honeycomb shell, RGB.", 1799, 999, [product_img11], "Computers & Accessories", 2, daysAgo(12)),
    makeProduct("prod_19", "Gaming headset with mic", "7.1 surround sound, noise-cancelling boom mic, memory-foam cushions, RGB.", 2599, 1699, [product_img9], "Computers & Accessories", 4, daysAgo(20)),
    makeProduct("prod_27", "HyperX Alloy Origins keyboard", "Red linear switches, aircraft-grade aluminium body, per-key RGB, N-key rollover.", 7499, 5499, [product_img11], "Computers & Accessories", 4, daysAgo(35)),
    makeProduct("prod_28", "27-inch IPS monitor 165Hz", "2K QHD IPS panel, 165Hz, 1ms MPRT, HDR400, USB-C 65W PD.", 22999, 17999, [product_img13], "Computers & Accessories", 2, daysAgo(37)),

    // ── Smart Home ──────────────────────────────────────────────────────
    makeProduct("prod_6", "TP-Link Tapo security camera", "1080p Full HD, night vision, motion alerts, two-way audio, Alexa and Google compatible.", 2999, 1899, [product_img6], "Smart Home", 4, daysAgo(7)),
    makeProduct("prod_12", "Robot vacuum cleaner with app control", "LiDAR nav, 2700Pa suction, mopping module, auto-recharge, scheduled cleaning.", 24999, 14999, [product_img12], "Smart Home", 6, daysAgo(13)),
    makeProduct("prod_16", "Smart LED bulb 9W (pack of 2)", "16M colours, warm-to-cool white, voice control, scenes and schedules in app.", 999, 649, [product_img8], "Smart Home", 4, daysAgo(17), false),
    makeProduct("prod_18", "Smart Wi-Fi plug 16A", "Turn ACs and geysers smart. Set timers, monitor energy, control from phone.", 1499, 999, [product_img2], "Smart Home", 2, daysAgo(19)),
    makeProduct("prod_29", "Echo Dot 5th Gen style speaker", "360° sound, voice assistant built in, can be used as a Zigbee hub for other smart devices.", 4499, 2999, [product_img2], "Smart Home", 4, daysAgo(39)),

    // ── Home & Kitchen ──────────────────────────────────────────────────
    makeProduct("prod_30", "Cold-press juicer 200W", "Slow masticating cold-press juicer extracts 92% juice with zero froth and minimal heat.", 7999, 5499, [product_img1], "Home & Kitchen", 2, daysAgo(41)),

    // ── Toys & Games ────────────────────────────────────────────────────
    makeProduct("prod_20", "Kids smartwatch with GPS tracker", "4G SIM, live location, geofencing alerts, SOS button, school-day battery.", 2499, 1599, [product_img3], "Toys & Games", 2, daysAgo(21)),

    // ── Beauty & Health ──────────────────────────────────────────────────
    makeProduct("prod_31", "Philips hair dryer 1800W", "Advanced ionisation reduces frizz by 50%, two heat/speed settings and a concentrator nozzle. Foldable handle for travel.", 2995, 1799, [product_img1], "Beauty & Health", 2, daysAgo(43)),
    makeProduct("prod_32", "Electric toothbrush with 5 modes", "5 cleaning modes, 32,000 strokes per minute, 2-minute timer and a USB travel case. Replacement head included.", 3999, 2499, [product_img2], "Beauty & Health", 2, daysAgo(45)),

    // ── Sports & Fitness ─────────────────────────────────────────────────
    makeProduct("prod_33", "Resistance bands set (5 levels)", "Latex resistance bands from 5 kg to 36 kg. Includes carry bag and exercise guide card.", 999, 549, [product_img3], "Sports & Fitness", 2, daysAgo(47)),
    makeProduct("prod_34", "Skipping rope with counter", "Ball-bearing handles, adjustable cable length, digital rep counter and calorie display.", 1299, 749, [product_img4], "Sports & Fitness", 2, daysAgo(49)),

    // ── Books & Learning ──────────────────────────────────────────────────
    makeProduct("prod_35", "Drawing tablet A5 8192-level pressure", "A5 active area, 8192-level pen pressure, battery-free stylus and drivers for Windows and macOS.", 4999, 3299, [product_img7], "Books & Learning", 2, daysAgo(51)),
    makeProduct("prod_36", "Kindle Paperwhite 11th Gen", "6.8-inch 300ppi glare-free display, 10-week battery, adjustable warm light and waterproof body.", 13999, 10999, [product_img10], "Books & Learning", 4, daysAgo(53)),

    // ── Computers & Accessories (more) ───────────────────────────────────
    makeProduct("prod_37", "Logitech MX Master 3S mouse", "8K DPI MagSpeed scroll wheel, Logi Bolt USB, works on glass, 70-day battery life.", 8995, 6999, [product_img11], "Computers & Accessories", 4, daysAgo(55)),
    makeProduct("prod_38", "USB-C hub 7-in-1 aluminium", "HDMI 4K 60Hz, 100W PD, 2xUSB-A 3.0, SD and microSD slots, all in an aluminium shell.", 2499, 1599, [product_img14], "Computers & Accessories", 2, daysAgo(57)),

    // ── Home & Kitchen (more) ─────────────────────────────────────────────
    makeProduct("prod_39", "Air purifier HEPA H13", "Covers 20m2, three fan speeds, real-time PM2.5 display, sleep mode and filter life indicator.", 8999, 5999, [product_img12], "Home & Kitchen", 2, daysAgo(59)),
    makeProduct("prod_40", "Insulated stainless bottle 1L", "Double-wall vacuum insulation, cold 24h hot 12h, leak-proof cap, BPA-free.", 1499, 849, [product_img1], "Home & Kitchen", 2, daysAgo(61)),
];

export const ourSpecsData = [
    { title: "Free Shipping", description: "Enjoy fast, free delivery on orders above ₹499 — no conditions, just reliable doorstep service.", icon: SendIcon, accent: '#05DF72' },
    { title: "7-Day Return & Exchange", description: "Change your mind, or got the wrong fit? Return or exchange any item within 7 days of delivery.", icon: ClockFadingIcon, accent: '#FF8904' },
    { title: "24/7 Customer Support", description: "We're here for you. Chat or call our support team any time, any day of the week.", icon: HeadsetIcon, accent: '#A684FF' }
]

export const addressDummyData = {
    id: "addr_1",
    userId: "user_1",
    name: "Raj Sawant",
    email: "raj@gocart.example",
    street: "12 Marine Drive, Flat 402",
    city: "Mumbai",
    state: "Maharashtra",
    zip: "400020",
    country: "India",
    phone: "+91 9876543210",
    createdAt: "2025-07-19T09:51:25.000Z",
}

export const couponDummyData = [
    { code: "NEW20", description: "20% Off for New Users", discount: 20, forNewUser: true, forMember: false, isPublic: true, expiresAt: "2026-12-31T00:00:00.000Z", createdAt: "2025-08-22T08:35:31.183Z" },
    { code: "NEW10", description: "10% Off for New Users", discount: 10, forNewUser: true, forMember: false, isPublic: true, expiresAt: "2026-12-31T00:00:00.000Z", createdAt: "2025-08-22T08:35:50.653Z" },
    { code: "OFF20", description: "20% Off for All Users", discount: 20, forNewUser: false, forMember: false, isPublic: true, expiresAt: "2026-12-31T00:00:00.000Z", createdAt: "2025-08-22T08:42:00.811Z" },
    { code: "OFF10", description: "10% Off for All Users", discount: 10, forNewUser: false, forMember: false, isPublic: true, expiresAt: "2026-12-31T00:00:00.000Z", createdAt: "2025-08-22T08:42:21.279Z" },
    { code: "PLUS10", description: "10% Off for Members", discount: 10, forNewUser: false, forMember: true, isPublic: false, expiresAt: "2027-03-06T00:00:00.000Z", createdAt: "2025-08-22T11:38:20.194Z" }
]

export const dummyUserData = {
    id: "user_1",
    name: "Raj Sawant",
    email: "raj@gocart.example",
    image: gs_logo,
    cart: {}
}

export const orderDummyData = [
    {
        id: "ord_1001",
        total: 8998,
        status: "DELIVERED",
        userId: "user_1",
        storeId: "store_1",
        addressId: "addr_1",
        isPaid: true,
        paymentMethod: "STRIPE",
        createdAt: daysAgo(6),
        updatedAt: daysAgo(6),
        isCouponUsed: true,
        coupon: couponDummyData[0],
        orderItems: [
            { orderId: "ord_1001", productId: "prod_2", quantity: 1, price: 5499, product: productDummyData[1] },
            { orderId: "ord_1001", productId: "prod_4", quantity: 1, price: 1999, product: productDummyData[3] },
        ],
        address: addressDummyData,
        user: dummyUserData,
    },
    {
        id: "ord_1002",
        total: 7297,
        status: "SHIPPED",
        userId: "user_1",
        storeId: "store_1",
        addressId: "addr_1",
        isPaid: false,
        paymentMethod: "COD",
        createdAt: daysAgo(3),
        updatedAt: daysAgo(2),
        isCouponUsed: true,
        coupon: couponDummyData[2],
        orderItems: [
            { orderId: "ord_1002", productId: "prod_3", quantity: 1, price: 3499, product: productDummyData[2] },
            { orderId: "ord_1002", productId: "prod_9", quantity: 1, price: 2999, product: productDummyData[8] },
        ],
        address: addressDummyData,
        user: dummyUserData,
    },
    {
        id: "ord_1003",
        total: 18999,
        status: "ORDER_PLACED",
        userId: "user_1",
        storeId: "store_1",
        addressId: "addr_1",
        isPaid: false,
        paymentMethod: "COD",
        createdAt: daysAgo(1),
        updatedAt: daysAgo(1),
        isCouponUsed: false,
        coupon: null,
        orderItems: [
            { orderId: "ord_1003", productId: "prod_8", quantity: 1, price: 18999, product: productDummyData[7] },
        ],
        address: addressDummyData,
        user: dummyUserData,
    },
]

export const storesDummyData = [
    {
        id: "store_1",
        userId: "user_1",
        name: "GreatStack",
        description: "GreatStack is the education marketplace where you can buy goodies related to coding and tech.",
        username: "greatstack",
        address: "4th Floor, Tech Park, HSR Layout, Bengaluru, KA 560102",
        status: "approved",
        isActive: true,
        logo: gs_logo,
        email: "greatstack@example.com",
        contact: "+91 9000000001",
        createdAt: "2025-08-22T08:22:16.189Z",
        updatedAt: "2025-08-22T08:22:44.273Z",
        user: dummyUserData,
    },
    {
        id: "store_2",
        userId: "user_1",
        name: "Happy Shop",
        description: "At Happy Shop, we believe shopping should be simple, smart, and satisfying — fashion, electronics, home essentials and lifestyle products under one digital roof.",
        username: "happyshop",
        address: "3rd Floor, Happy Shop, New Building, 123 Street, C Sector, Bengaluru, KA 560001",
        status: "approved",
        isActive: true,
        logo: happy_store,
        email: "happyshop@example.com",
        contact: "+91 9876543210",
        createdAt: "2025-08-22T08:34:15.155Z",
        updatedAt: "2025-08-22T08:34:47.162Z",
        user: dummyUserData,
    },
]

export const pendingStoresDummyData = [
    {
        id: "store_3",
        userId: "user_1",
        name: "TechNova Gadgets",
        description: "TechNova brings certified refurbished and brand-new gadgets with a 6-month in-house warranty on every device.",
        username: "technova",
        address: "22 MG Road, Near Metro Gate 2, Pune, MH 411001",
        status: "pending",
        isActive: false,
        logo: gs_logo,
        email: "hello@technova.example",
        contact: "+91 9000000003",
        createdAt: daysAgo(4),
        updatedAt: daysAgo(4),
        user: dummyUserData,
    },
    {
        id: "store_4",
        userId: "user_1",
        name: "UrbanCart Essentials",
        description: "UrbanCart delivers daily home and kitchen essentials across Mumbai with same-day fulfilment from local warehouses.",
        username: "urbancart",
        address: "Shop 7, Linking Road, Bandra West, Mumbai, MH 400050",
        status: "pending",
        isActive: false,
        logo: happy_store,
        email: "team@urbancart.example",
        contact: "+91 9000000004",
        createdAt: daysAgo(2),
        updatedAt: daysAgo(2),
        user: dummyUserData,
    },
]

export const dummyAdminDashboardData = {
    "orders": 3,
    "stores": 2,
    "products": 20,
    "revenue": 35294,
    "allOrders": orderDummyData.map((order) => ({ createdAt: order.createdAt, total: order.total })),
}

export const dummyStoreDashboardData = {
    "ratings": dummyRatingsData,
    "totalOrders": 3,
    "totalEarnings": 35294,
    "totalProducts": 20,
}
