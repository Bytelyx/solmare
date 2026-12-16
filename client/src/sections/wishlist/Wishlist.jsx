import React from "react";
import { Link } from "react-router-dom";
import { Heart, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { getProduct } from "@/constants/products";
import { useWishlist } from "@/hooks/useWishlist";
import { ProductCard } from "@/components/common/ProductCard";

const Wishlist = () => {
  const { slugs, clear } = useWishlist();

  const items = slugs
    .map((slug) => getProduct(slug))
    .filter(Boolean);

  const productBackground =
    "bg-gradient-to-b from-product-bg-start via-product-bg-middle to-product-bg-end";

  if (!items.length) {
    return (
      <div className={`${productBackground} min-h-screen`}>
        <div className="mx-auto max-w-xl px-4 py-32 text-center">
          <Heart className="mx-auto h-12 w-12 text-product-gold-text" />
          <h1 className="mt-6 text-4xl font-bold text-product-green">
            Your wishlist is empty
          </h1>
          <p className="mt-2 text-sm text-product-green-muted">
            Save the pieces that catch your eye and revisit them anytime.
          </p>
          <Link
            to="/jewellery"
            className="mt-8 inline-block border border-brand-charcoal bg-transparent px-8 py-3 text-xs font-medium uppercase tracking-widest text-brand-charcoal transition-colors duration-200 hover:bg-gradient-navy hover:text-gold2"
          >
            Explore jewellery
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`${productBackground} min-h-screen`}>
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-product-green md:text-5xl">
              Your Wishlist
            </h1>
            <p className="mt-2 text-sm text-product-green-muted">
              {items.length} {items.length === 1 ? "saved piece" : "saved pieces"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              clear();
              toast.success("Wishlist cleared");
            }}
            className="cursor-pointer border border-brand-charcoal bg-transparent px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-brand-charcoal transition-colors duration-200 hover:bg-gradient-navy hover:text-gold2 active:scale-[0.98]"
          >
            Clear wishlist
          </button>
        </div>

        {/* Liked Products Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        {/* Continue Shopping Link */}
        <div className="mt-12 flex justify-end">
          <Link
            to="/jewellery"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-product-green transition hover:text-product-gold-text"
          >
            Continue shopping
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
