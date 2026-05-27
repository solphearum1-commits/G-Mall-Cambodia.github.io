import { MailIcon, SparklesIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const Newsletter = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);

            const res = await fetch("http://localhost:5000/api/newsletter", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email }),
            });

            const data = await res.json();

            if (data.success) {
                setMessage("Subscribed successfully!");
                setEmail("");
            } else {
                setMessage("Something went wrong");
            }
        } catch (error) {
            console.log(error);
            setMessage("Server error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="relative overflow-hidden py-28 px-4 sm:px-6 lg:px-8 mt-32 mb-24">
            {/* Animated Background */}
            <motion.div
                animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute inset-0 rounded-[40px] bg-gradient-to-r from-green-100 via-white to-green-100 bg-[length:200%_200%]"
            />

            {/* Glow Effects */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                }}
                className="absolute -top-20 -left-20 w-72 h-72 bg-green-300/30 rounded-full blur-3xl"
            />

            <motion.div
                animate={{
                    scale: [1.1, 1, 1.1],
                    opacity: [0.25, 0.45, 0.25],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                }}
                className="absolute bottom-0 right-0 w-96 h-96 bg-app-green/20 rounded-full blur-3xl"
            />

            {/* Floating Circles */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute top-20 right-20 w-8 h-8 rounded-full bg-app-green/20"
            />

            <motion.div
                animate={{ y: [0, 18, 0] }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute bottom-24 left-16 w-5 h-5 rounded-full bg-green-300/40"
            />

            <motion.div
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
                viewport={{ once: true }}
                className="relative max-w-4xl mx-auto bg-white/70 backdrop-blur-2xl border border-white/50 rounded-[40px] shadow-[0_20px_80px_rgba(0,0,0,0.08)] p-8 sm:p-14"
            >
                {/* Floating Icon */}
                <motion.div
                    animate={{
                        y: [0, -10, 0],
                        rotate: [0, 3, -3, 0],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="size-24 bg-gradient-to-br from-app-green via-green-500 to-lime-400 rounded-[28px] flex items-center justify-center mx-auto mb-8 shadow-2xl"
                >
                    <MailIcon
                        className="size-11 text-white"
                        strokeWidth={1.7}
                    />
                </motion.div>

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="flex items-center justify-center gap-2 mb-6"
                >
                    <SparklesIcon className="size-4 text-app-green" />
                    <span className="text-sm font-bold text-app-green tracking-[3px] uppercase">
                        Weekly Updates
                    </span>
                </motion.div>

                {/* Title */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-4xl sm:text-6xl font-extrabold text-center leading-tight mb-6"
                >
                    <span className="text-gray-900">
                        Subscribe to our
                    </span>

                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-app-green via-green-500 to-lime-500 animate-pulse">
                        Newsletter
                    </span>
                </motion.h2>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-app-text-light text-center text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                    Get fresh product updates, exclusive discounts, and
                    seasonal offers delivered directly to your inbox every
                    week.
                </motion.p>

                {/* Form */}
                <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    onSubmit={handleSubscribe}
                    className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto"
                >
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="flex-1 px-6 py-4 rounded-2xl border border-app-border bg-white/90 focus:border-app-green focus:ring-4 focus:ring-app-green/20 outline-none text-sm shadow-lg transition-all"
                    />

                    <motion.button
                        whileHover={{
                            scale: 1.05,
                            boxShadow:
                                "0px 10px 30px rgba(34,197,94,0.35)",
                        }}
                        whileTap={{ scale: 0.96 }}
                        type="submit"
                        disabled={loading}
                        className="px-9 py-4 bg-gradient-to-r from-app-green to-green-500 text-white font-bold rounded-2xl shadow-xl whitespace-nowrap"
                    >
                        {loading ? "Loading..." : "Subscribe Now"}
                    </motion.button>
                </motion.form>

                {/* Message */}
                {message && (
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center text-sm text-app-green mt-5 font-medium"
                    >
                        {message}
                    </motion.p>
                )}

                {/* Bottom Text */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="text-center text-xs text-app-text-light mt-8 tracking-wide"
                >
                   
                </motion.p>
            </motion.div>
        </section>
    );
};

export default Newsletter;