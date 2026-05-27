import { appPromoBannerData, assets } from "../../assets/assets";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const AppPromoBanner = () => {
    const [offset, setOffset] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setOffset(window.scrollY * 0.15);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section
            className="relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 my-14 rounded-3xl"
            style={{
                backgroundImage: `url(${appPromoBannerData.image})`,
                backgroundSize: "cover",
                backgroundPositionY: `-${offset}px`,
            }}
        >
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/70" />

            {/* Glow lights */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-orange-400/30 blur-[120px] rounded-full animate-pulse" />
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-green-400/30 blur-[120px] rounded-full animate-pulse" />

            {/* CONTENT */}
            <motion.div
                className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                {/* LEFT SIDE */}
                <div className="max-w-xl text-center md:text-left">

                    {/* TAG */}
                    <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-white/10 text-orange-300 rounded-full mb-5 backdrop-blur-md">
                        🚀 Go-Mall Cambodia Delivery
                    </span>

                    {/* TITLE */}
                    <motion.h2
                        className="text-3xl sm:text-5xl font-bold text-white leading-tight mb-4"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        Good security.
                        <span className="text-orange-400">We Deliver Fast!</span>
                    </motion.h2>

                    {/* DESCRIPTION */}
                    <p className="text-white/80 mb-6 leading-relaxed">
                        {appPromoBannerData.description}
                    </p>

                    {/* BUTTONS */}
                    <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                        <button className="px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold hover:scale-105 transition">
                            App Store
                        </button>

                        <button className="px-6 py-3 bg-white/10 text-white rounded-xl border border-white/20 hover:bg-white/20 transition">
                            Google Play
                        </button>
                    </div>
                </div>

                {/* RIGHT SIDE - FLOATING IMAGE */}
                <motion.div
                    className="relative hidden md:block"
                    animate={{
                        y: [0, -20, 0],
                        scale: [1, 1.05, 1],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <img
                        src={assets.delivery_cambodia}
                        alt="Delivery"
                        className="w-full drop-shadow-2xl"
                    />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default AppPromoBanner;