import {
    TruckIcon,
    LeafIcon,
    ClockIcon,
    ShieldCheckIcon,
    MapPinIcon,
    PhoneIcon,
    MailIcon,
} from "lucide-react";

import { SiFacebook, SiTelegram } from "@icons-pack/react-simple-icons";

import heroImage from "./hero-bg.jpg";
import delivery_cambodia from "./delivery_cambodia.png";
import fruits_vegetables from "./fruits_vegetables.png";
import eggs from "./dairy_eggs.png";
import clothes from "./clothes.png";
import drink from "./drink.png";
import shoes from "./shoes.png";
import Books from "./Books.png";
import Bag from "./Bag.png";
import Canned_drinks from "./Canned_drinks.png";
import Skin_care from "./Skin_care.png";
import food from "./food.png";
import delivery_put from "./delivery_put.jpg";

export const assets = {
    delivery_cambodia,
    heroImage,
    delivery_put,
};

export const categoriesData = [
    { slug: "drink", name: "Drink", image: drink },
    { slug: "canned-drinks", name: "Canned Drinks", image: Canned_drinks },
    { slug: "shoes", name: "Shoes", image: shoes },
    { slug: "clothes", name: "Clothes", image: clothes },
    { slug: "fruits-vegetables", name: "Fruits & Vegetables", image: fruits_vegetables },
    { slug: "food", name: "Food", image: food },
    { slug: "books", name: "Books", image: Books },
    { slug: "bag", name: "Bag", image: Bag },
    { slug: "skin-care", name: "Skin Care", image: Skin_care },
    { slug: "eggs", name: "Eggs", image: eggs },
];

export const heroSectionData = {
    description: "Online shopping platform in Cambodia.",
    hero_image: heroImage,
    hero_features: [
        { icon: TruckIcon, title: "Free Delivery", desc: "Orders over $20" },
        { icon: LeafIcon, title: "Good for health", desc: "Good products" },
        { icon: ClockIcon, title: "Service", desc: "Express delivery" },
        { icon: ShieldCheckIcon, title: "Secure Pay", desc: "Safe checkout" },
    ],
};

export const deliveryPartnerLoginImage = delivery_cambodia;

export const appPromoBannerData = {
    title: "You can use the program by simply downloading it.",
    description:
        "Download our app to enjoy exclusive discounts, track your orders in real time, and get quality products delivered quickly to your doorstep..",
    image: delivery_put,
};

export const footerData = {
    brand: {
        name: "Go-Mall Cambodia",
        description:
            "Bringing fresh, organic groceries straight from local farms to your doorstep.",
        socials: [
            {
                icon: SiFacebook,
                link: "https://www.facebook.com/share/18c82D8266/?mibextid=wwXIfr",
            },
            {
                icon: SiTelegram,
                link: "https://t.me/solphearom",
            },
        ],
    },
    sections: [
        {
            title: "Quick Links",
            links: [
                { label: "All Products", to: "/products" },
                { label: "Flash Deals", to: "/deals" },
                { label: "Track Order", to: "/orders" },
                { label: "Delivery Partner", to: "/delivery" },
            ],
        },
        {
            title: "Customer Service",
            links: [
                { label: "My Account", to: "#" },
                { label: "Order History", to: "#" },
                { label: "Addresses", to: "/addresses" },
                { label: "Help Center", href: "#" },
            ],
        },
    ],
    contact: [
        { icon: MapPinIcon, text: "Mrr Rum-Full-Stack" },
        { icon: PhoneIcon, text: "+855 87 21 16 81" },
        { icon: MailIcon, text: "sphearumit5@gmail.com" },
    ],
    bottom: {
        copyright: "© 2026 Mrr Rum Build-Website.",
        links: [
            { label: "Privacy Policy", href: "#" },
            { label: "Terms of Service", href: "#" },
        ],
    },
};

export const statusColors: Record<string, string> = {
    Placed: "bg-blue-100 text-blue-700",
    Confirmed: "bg-indigo-100 text-indigo-700",
    Packed: "bg-purple-100 text-purple-700",
    "Out for Delivery": "bg-app-orange/10 text-app-orange",
    Delivered: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
};

export const iconsForLeafpad = {
    truck: "https://cdn-icons-png.flaticon.com/512/3097/3097180.png",
    destination: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
};

export const dummyProducts = [];
export const dummyAdminDashboardData = {
    totalOrders: 1,
    totalUsers: 3,
    totalProducts: 27,
    outOfStock: 0,
    totalPartners: 2,
    recentOrders: [],
};

export const dummyDeliveryPartnerData = [];
export const dummyDashboardOrdersData = [];
export const dummyCartData = [];
export const dummyAddressData = [];