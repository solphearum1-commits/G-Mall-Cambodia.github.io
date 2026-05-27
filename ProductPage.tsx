import { Link, useNavigate, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";
import type { Product } from "../types";
import Loading from "../components/Loading";
import {
    ArrowLeftIcon,
    ArrowRightIcon,
    HomeIcon,
    LeafIcon,
    MinusIcon,
    PlusIcon,
    ShoppingCartIcon,
    StarIcon,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import api from "../config/api";

const ProductPage = () => {
    const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
    const { id } = useParams();
    const navigate = useNavigate();
    const { items, addToCart, updateQuantity, removeFromCart } = useCart();

    const [product, setProduct] = useState<Product | null>(null);
    const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [localQuantity, setLocalQuantity] = useState(1);

    useEffect(() => {
        setLoading(true);
        setLocalQuantity(1);
        window.scrollTo(0, 0);

        api.get(`/products/${id}`)
            .then(({ data }) => {
                setProduct(data.product);
                return api.get(`/products?category=${data.product.category}`);
            })
            .then(({ data }) => {
                setRelatedProducts(
                    data.products.filter((p: Product) => p.id !== id)
                );
            })
            .catch(() => navigate("/products"))
            .finally(() => setLoading(false));
    }, [id, navigate]);

    if (loading) return <Loading />;
    if (!product) return null;

    const cartItem = items.find((item) => item.product.id === product.id);
    const inCart = !!cartItem;
    const displayQuantity = inCart ? cartItem!.quantity : localQuantity;

    const handleMinus = () => {
        if (inCart) {
            if (cartItem!.quantity > 1)
                updateQuantity(product.id, cartItem!.quantity - 1);
            else removeFromCart(product.id);
        } else {
            setLocalQuantity(Math.max(1, localQuantity - 1));
        }
    };

    const handlePlus = () => {
        if (inCart) updateQuantity(product.id, cartItem!.quantity + 1);
        else setLocalQuantity(localQuantity + 1);
    };

    const categoryLabel = product.category.replace(/-/g, " ");

    return (
        <div className="min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-sm mb-6">
                    <Link to="/">
                        <HomeIcon className="size-4" />
                    </Link>
                    <span>/</span>
                    <Link to="/products">Products</Link>
                    <span>/</span>
                    <span className="capitalize">{categoryLabel}</span>
                </nav>

                {/* Back */}
                <button onClick={() => navigate(-1)} className="mb-6 flex items-center gap-1">
                    <ArrowLeftIcon className="size-4" />
                    Back
                </button>

                {/* Product */}
                <div className="grid md:grid-cols-2 gap-10">
                    <img src={product.image} className="w-full" />

                    <div>
                        <h1 className="text-2xl font-bold">{product.name}</h1>

                        <div className="flex items-center gap-2 mt-2">
                            <StarIcon className="w-4 h-4 text-yellow-500" />
                            <span>{product.rating}</span>
                        </div>

                        <p className="mt-3 text-gray-600">
                            {product.description}
                        </p>

                        <div className="mt-4 text-xl font-bold text-green-600">
                            {currency}
                            {product.price}
                        </div>

                        {/* Quantity */}
                        <div className="flex items-center gap-3 mt-5">
                            <button onClick={handleMinus}>
                                <MinusIcon />
                            </button>

                            <span>{displayQuantity}</span>

                            <button onClick={handlePlus}>
                                <PlusIcon />
                            </button>
                        </div>

                        {/* Add to cart */}
                        <button
                            onClick={() => {
                                if (!inCart)
                                    addToCart(product, localQuantity);
                            }}
                            className="mt-5 bg-orange-500 text-white px-5 py-2 rounded"
                        >
                            <ShoppingCartIcon className="w-4 h-4 inline" />
                            Add to Cart
                        </button>
                    </div>
                </div>

                {/* ❌ Reviews Section REMOVED (fix error) */}

                {/* Related */}
                <div className="mt-12">
                    <h2 className="text-xl font-bold mb-4">
                        Related Products
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {relatedProducts.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;