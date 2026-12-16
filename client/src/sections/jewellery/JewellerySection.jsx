import { Link, useSearchParams } from "react-router-dom";
import { useMemo } from "react";
import { categories, getCategory, products } from "@/constants/products";
import {
  SHOP_FOR,
  OCCASION_OPTS,
  PRICES,
  STYLES,
} from "@/constants/filters";
import {
  audienceOf,
  occasionsOf,
  styleOf,
} from "@/utils/formatters";
import { ProductCard } from "@/components/common/ProductCard";
import { PageHero } from "@/components/layout/PageHero";
import everyday from "@/assets/everyday.jpg";

function Filter({ label, value, onChange, options }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-product-gold-text">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`h-11 rounded-full border bg-product-white px-4 text-sm text-product-green outline-none transition focus:border-product-gold ${
          value !== "all" ? "border-product-gold" : "border-product-gold-light"
        }`}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function JewellerySection() {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || undefined;
  const q = searchParams.get("q") || undefined;
  const shopFor = searchParams.get("shopFor") || "all";
  const occasion = searchParams.get("occasion") || "all";
  const price = searchParams.get("price") || "all";
  const style = searchParams.get("style") || "all";

  const productBackground =
    "bg-gradient-to-b from-product-bg-start via-product-bg-middle to-product-bg-end";

  const setFilter = (patch) => {
    const next = new URLSearchParams(searchParams);

    Object.entries(patch).forEach(([key, val]) => {
      if (!val || val === "all") {
        next.delete(key);
      } else {
        next.set(key, val);
      }
    });

    setSearchParams(next);
  };

  const cat = category ? getCategory(category) : undefined;

  const list = useMemo(() => {
    const pr = PRICES.find((x) => x.value === price);
    const term = (q ?? "").toLowerCase();

    return products.filter(
      (p) =>
        p.category !== "gift-cards" &&
        (!category || p.category === category) &&
        (p.name + " " + p.metal).toLowerCase().includes(term) &&
        (shopFor === "all" ||
          audienceOf(p) === shopFor ||
          (shopFor.startsWith("kid") &&
            audienceOf(p) === "kids-unisex")) &&
        (occasion === "all" ||
          occasionsOf(p).includes(occasion)) &&
        (style === "all" ||
          styleOf(p) === style ||
          (style === "yellow-white" &&
            ["yellow", "white"].includes(styleOf(p)))) &&
        (!pr || (p.price >= pr.min && p.price < pr.max))
    );
  }, [category, q, shopFor, occasion, price, style]);

  const clear = () => {
    setFilter({
      shopFor: undefined,
      occasion: undefined,
      price: undefined,
      style: undefined,
    });
  };

  const makeCategoryUrl = (catSlug) => {
    const next = new URLSearchParams(searchParams);

    if (catSlug) {
      next.set("category", catSlug);
    } else {
      next.delete("category");
    }

    const str = next.toString();
    return str ? `/jewellery?${str}` : "/jewellery";
  };

  return (
    <div className={`${productBackground} min-h-screen`}>
      <PageHero
        eyebrow="The Jewellery"
        title={cat?.name ?? "All Jewellery"}
        subtitle="Hallmarked gold. Certified diamonds. Designed to be worn, every day."
        image={cat?.heroImage ?? cat?.image ?? everyday}
        imageOpacity="opacity-55"
      />

      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 no-scrollbar">
          <Link
            to={makeCategoryUrl(undefined)}
            className={`shrink-0 rounded-lg border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.15em] transition ${
              !category
                ? "border-product-green-dark bg-product-green-dark text-product-gold-light"
                : "border-product-gold-light bg-product-white text-product-green hover:border-product-gold"
            }`}
          >
            All
          </Link>

          {categories.map((c) => (
            <Link
              key={c.slug}
              to={makeCategoryUrl(c.slug)}
              className={`flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] transition ${
                category === c.slug
                  ? "border-product-green-dark bg-product-green-dark text-product-gold-light"
                  : "border-product-gold-light bg-product-white text-product-green hover:border-product-gold"
              }`}
            >
              <img
                src={c.image}
                alt=""
                className="h-6 w-6 rounded-full object-cover"
              />
              {c.name}
            </Link>
          ))}
        </div>

        <div className="mb-10 border-y border-product-gold-light/60 py-5">
          {/* Filters */}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            <Filter
              label="Shop for"
              value={shopFor}
              onChange={(v) =>
                setFilter({ shopFor: v === "all" ? undefined : v })
              }
              options={SHOP_FOR}
            />

            <Filter
              label="Occasion"
              value={occasion}
              onChange={(v) =>
                setFilter({ occasion: v === "all" ? undefined : v })
              }
              options={OCCASION_OPTS}
            />

            <Filter
              label="Price"
              value={price}
              onChange={(v) =>
                setFilter({ price: v === "all" ? undefined : v })
              }
              options={PRICES}
            />

            <Filter
              label="Style"
              value={style}
              onChange={(v) =>
                setFilter({ style: v === "all" ? undefined : v })
              }
              options={STYLES}
            />
          </div>

          <div className="mt-4 flex items-center justify-between text-sm text-product-green-muted">
            <p>
              {list.length} {list.length === 1 ? "design" : "designs"}
              {cat ? ` in ${cat.name}` : ""}
            </p>

            <button
              onClick={clear}
              className="cursor-pointer text-xs font-bold uppercase tracking-[0.15em] text-product-gold-text hover:underline"
            >
              Clear filters
            </button>
          </div>
        </div>

        {list.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {list.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <h2 className="text-3xl font-bold text-product-green">
              New designs arriving soon
            </h2>

            <p className="mt-2 text-sm text-product-green-muted">
              Our karigars are crafting this collection. Explore everything else
              meanwhile.
            </p>

            <Link
              to="/jewellery"
              className="mt-6 inline-flex rounded-lg bg-product-green-dark px-6 py-3 text-sm font-semibold text-product-gold-light transition hover:bg-product-green"
            >
              View all jewellery
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
