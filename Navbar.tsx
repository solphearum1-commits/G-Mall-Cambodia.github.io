import {
    ArrowUpRightIcon,
    ChevronDownIcon,
    LogOutIcon,
    MapPinIcon,
    MenuIcon,
    PackageIcon,
    SearchIcon,
    ShieldIcon,
    ShoppingCartIcon,
    UserIcon,
    XIcon,
} from "lucide-react";

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

import logo from "../assets/delivery_cambodia.png";

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartCount, setIsCartOpen } = useCart();
    const [searchQuery, setSearchQuery] = useState("");
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery("");
        }
    };

    const handleLogout = () => {
        logout();
        setUserMenuOpen(false);
        navigate("/");
    };

    const navLinkClass =
        "relative group text-sm font-medium text-zinc-600 hover:text-green-600 transition-colors";

    const underline =
        "absolute left-0 -bottom-1 h-[2px] w-0 bg-green-500 transition-all duration-300 group-hover:w-full";

    return (
        <nav className="bg-white sticky top-0 z-50 border-b border-app-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 gap-4">

                {/* Logo */}
                <Link
                    to="/"
                    className="flex items-center gap-3 text-[22px] font-bold shrink-0"
                >
                    <img
                        src={logo}
                        alt="Go-Mall Cambodia"
                        className="w-9 h-9 object-contain"
                    />

                    <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-emerald-400 to-lime-400 animate-gradient glow-text">
                        Go-Mall Cambodia
                    </span>
                </Link>

                <div className="w-full flex items-center justify-end gap-4 lg:gap-10">

                    {/* Nav Links ✨ ANIMATED */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link to="/" className={navLinkClass}>
                            Home
                            <span className={underline}></span>
                        </Link>

                        <Link to="/products" className={navLinkClass}>
                            Products
                            <span className={underline}></span>
                        </Link>

                        <Link
                            to="/deals"
                            className="relative group text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors"
                        >
                            Deals
                            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    </div>

                    {/* Search */}
                    <form
                        onSubmit={handleSearch}
                        className="hidden sm:flex flex-1 max-w-sm text-xs sm:text-sm"
                    >
                        <div className="relative w-full">
                            <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-zinc-500" />
                            <input
                                type="text"
                                placeholder="Search for groceries..."
                                value={searchQuery}
                                onChange={(e) =>
                                    setSearchQuery(e.target.value)
                                }
                                className="w-full pl-8 p-2 bg-orange-50 rounded-full ring ring-app-orange/15 focus:ring-app-orange/30"
                            />
                        </div>
                    </form>

                    {/* Right Actions */}
                    <div className="flex items-center gap-3">

                        {/* Cart */}
                        <button
                            className="relative p-2 rounded-xl"
                            onClick={() => setIsCartOpen(true)}
                        >
                            <ShoppingCartIcon className="size-5 text-zinc-900" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 size-4 bg-app-orange text-white text-[10px] rounded-full flex-center">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        {/* User */}
                        <div className="relative">
                            {user ? (
                                <button
                                    onClick={() =>
                                        setUserMenuOpen(!userMenuOpen)
                                    }
                                    className="flex items-center gap-2 p-2"
                                >
                                    <div className="size-7 rounded-full bg-green-950 text-white flex-center">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <ChevronDownIcon className="size-3 text-zinc-500" />
                                </button>
                            ) : (
                                <div className="flex-center gap-2">
                                    <Link
                                        to="/login"
                                        className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-green-950 rounded-full"
                                    >
                                        <UserIcon size={16} /> Sign In
                                    </Link>

                                    {userMenuOpen ? (
                                        <XIcon
                                            className="md:hidden"
                                            onClick={() =>
                                                setUserMenuOpen(!userMenuOpen)
                                            }
                                        />
                                    ) : (
                                        <MenuIcon
                                            className="md:hidden"
                                            onClick={() =>
                                                setUserMenuOpen(!userMenuOpen)
                                            }
                                        />
                                    )}
                                </div>
                            )}

                            {userMenuOpen && (
                                <>
                                    <div
                                        className="fixed inset-0 z-40"
                                        onClick={() => setUserMenuOpen(false)}
                                    />
                                    <div className="absolute right-0 mt-2.5 w-56 bg-white rounded-xl shadow-lg border border-app-border py-2 z-50">

                                        {user && (
                                            <div className="px-4 py-2 border-b border-app-border">
                                                <p className="text-sm font-medium">
                                                    {user.name}
                                                </p>
                                                <p className="text-xs text-zinc-500">
                                                    {user.email}
                                                </p>
                                            </div>
                                        )}

                                        {!user && (
                                            <Link
                                                to="/login"
                                                className="dropdown-link"
                                            >
                                                <UserIcon size={16} /> Sign In
                                            </Link>
                                        )}

                                        {user && (
                                            <>
                                                <Link
                                                    to="/orders"
                                                    className="dropdown-link"
                                                >
                                                    <PackageIcon size={16} /> My Orders
                                                </Link>

                                                <Link
                                                    to="/addresses"
                                                    className="dropdown-link"
                                                >
                                                    <MapPinIcon size={16} /> Addresses
                                                </Link>
                                            </>
                                        )}

                                        <Link
                                            to="/products"
                                            className="dropdown-link md:hidden"
                                        >
                                            <ArrowUpRightIcon size={16} /> Products
                                        </Link>

                                        <Link
                                            to="/deals"
                                            className="dropdown-link md:hidden"
                                        >
                                            <ArrowUpRightIcon size={16} /> Deals
                                        </Link>

                                        {user?.isAdmin && (
                                            <Link
                                                to="/admin/products"
                                                className="dropdown-link"
                                            >
                                                <ShieldIcon size={16} /> Admin Panel
                                            </Link>
                                        )}

                                        {user && (
                                            <div className="border-t border-app-border pt-1">
                                                <button
                                                    onClick={handleLogout}
                                                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 w-full"
                                                >
                                                    <LogOutIcon size={16} />
                                                    Logout
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;