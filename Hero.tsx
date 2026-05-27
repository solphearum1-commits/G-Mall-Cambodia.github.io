import { ArrowRightIcon, LeafIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";

// IMAGES
import bgImage from "../../assets/hero-bg.jpg";
import hero1 from "../../assets/hello.png";
import hero2 from "../../assets/food.png";
import hero3 from "../../assets/drink.png";
import hero4 from "../../assets/Canned_drinks.png";
import hero5 from "../../assets/fruits_vegetables.png";
import hero6 from "../../assets/Skin_care.png";
import hero7 from "../../assets/clothes.png";
import hero8 from "../../assets/Bag.png";
import hero9 from "../../assets/Shoes.png";
import hero10 from "../../assets/Books.png";
const images = [hero1, hero2, hero3, hero4, hero5, hero6, hero7, hero8, hero9, hero10,];

const Hero = () => {
    const [index, setIndex] = useState(0);

    const next = () => {
        setIndex((prev) => (prev + 1) % images.length);
    };

    const prev = () => {
        setIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <section className="relative overflow-hidden min-h-[560px] mb-10 rounded-3xl flex items-center">

            {/* BACKGROUND IMAGE */}
            <img
                src={bgImage}
                className="absolute inset-0 w-full h-full object-cover scale-110"
                alt="background"
            />

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-black/55" />

            {/* GLOW EFFECTS */}
            <div className="absolute inset-0">
                <div className="absolute top-10 left-10 w-72 h-72 bg-orange-400/20 blur-[90px] rounded-full animate-pulse" />
                <div className="absolute bottom-0 right-0 w-72 h-72 bg-emerald-300/20 blur-[90px] rounded-full animate-pulse" />
            </div>

            {/* CONTENT */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full grid md:grid-cols-2 gap-10 items-center">

                {/* TEXT SIDE */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold text-yellow-300 bg-yellow-300/10 rounded-full mb-5">
                        <LeafIcon className="size-3" />
                        Owned by student: Sol Phearum
                    </div>

                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                        Welcome to Website    :{" "}
                        <span className="text-orange-300 drop-shadow-lg">
                                Go-Mall Cambodia
                        </span>
                    </h1>

                    <p className="text-white/80 mb-6 max-w-md">
                        Find daily necessities and special offers that deliver fast across Cambodia.
                    </p>

                    <div className="flex gap-4">
                        <Link
                            to="/products"
                            className="px-6 py-3 bg-orange-400 text-white rounded-full flex items-center gap-2 hover:scale-105 transition shadow-lg shadow-orange-500/30"
                        >
                            Shop Now <ArrowRightIcon className="size-4" />
                        </Link>

                        <Link
                            to="/products"
                            className="px-6 py-3 bg-white/10 text-white rounded-full border border-white/20 backdrop-blur-md hover:bg-white/20 transition"
                        >
                            Browse
                        </Link>
                    </div>
                </motion.div>

                {/* IMAGE SWIPE SIDE */}
                <div className="relative flex justify-center items-center">

                    {/* SLIDER BOX */}
                    <div className="relative w-[320px] sm:w-[380px] h-[420px] overflow-hidden rounded-3xl 
                        shadow-2xl border border-white/20 backdrop-blur-md">

                        <motion.img
                            key={index}
                            src={images[index]}
                            className="w-full h-full object-cover"
                            initial={{ opacity: 0, scale: 1.05 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            onDragEnd={(e, info) => {
                                if (info.offset.x < -80) next();
                                if (info.offset.x > 80) prev();
                            }}
                        />
                    </div>

                    {/* NAV BUTTONS */}
                    <button
                        onClick={prev}
                        className="absolute left-0 bg-black/40 text-white px-3 py-2 rounded-full hover:bg-black/60 transition"
                    >
                        ‹
                    </button>

                    <button
                        onClick={next}
                        className="absolute right-0 bg-black/40 text-white px-3 py-2 rounded-full hover:bg-black/60 transition"
                    >
                        ›
                    </button>

                    {/* DOTS */}
                    <div className="absolute -bottom-6 flex gap-2">
                        {images.map((_, i) => (
                            <div
                                key={i}
                                className={`w-2 h-2 rounded-full transition ${
                                    i === index ? "bg-orange-400" : "bg-white/30"
                                }`}
                            />
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;