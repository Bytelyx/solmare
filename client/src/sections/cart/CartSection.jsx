import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { formatINR } from "@/utils/formatters";
import { getProduct } from "@/constants/products";
import { useCart } from "@/hooks/useCart";

export function CartSection() {
  const { lines, setQty, remove, clear } = useCart();
  const items = lines
    .map((l) => ({ ...l, p: getProduct(l.slug) }))
    .filter((x) => x.p);
  const subtotal = items.reduce((s, x) => s + x.p.price * x.qty, 0);
  const savings = items.reduce(
    (s, x) => s + (x.p.mrp - x.p.price) * x.qty,
    0
  );

  const productBackground =
    "bg-gradient-to-b from-product-bg-start via-product-bg-middle to-product-bg-end";

  if (!items.length) {
    return (
      <div className={`${productBackground} min-h-screen`}>
        <div className="mx-auto max-w-xl px-4 py-32 text-center">
          <ShoppingBag className="mx-auto h-12 w-12 text-product-gold-text" />
          <h1 className="mt-6 text-4xl font-bold text-product-green">
            Your bag is empty
          </h1>
          <p className="mt-2 text-sm text-product-green-muted">
            Let's find something you'll treasure.
          </p>
          <Link
            to="/jewellery"
            className="mt-8 inline-block border border-brand-charcoal bg-transparent px-8 py-3 text-xs font-medium uppercase tracking-widest text-brand-charcoal transition-colors duration-200 hover:bg-gradient-navy hover:text-gold2"
          >
            Start shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`${productBackground} min-h-screen`}>
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <h1 className="mb-10 text-4xl font-bold text-product-green md:text-5xl">
          Your Bag
        </h1>
        <div className="grid gap-10 lg:grid-cols-3">
          <ul className="divide-y divide-product-gold-light/60 border-y border-product-gold-light/60 lg:col-span-2">
            {items.map(({ p, qty }) => (
              <li key={p.slug} className="flex gap-4 py-6 sm:gap-6">
                <Link
                  to={`/product/${p.slug}`}
                  className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-product-gold-light/40 bg-product-white sm:h-32 sm:w-32"
                >
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="h-full w-full object-contain p-3"
                  />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-3">
                    <div>
                      <Link
                        to={`/product/${p.slug}`}
                        className="font-display text-xl text-product-green transition hover:text-product-gold-text"
                      >
                        {p.name}
                      </Link>
                      <p className="text-xs text-product-green-muted">
                        {p.metal}
                      </p>
                    </div>
                    <p className="font-semibold text-product-green">
                      {formatINR(p.price * qty)}
                    </p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex items-center overflow-hidden rounded-lg border border-product-gold-light bg-product-white">
                      <button
                        aria-label="Decrease"
                        className="cursor-pointer px-2.5 py-2 text-product-green-muted transition hover:bg-product-bg-start"
                        onClick={() => setQty(p.slug, qty - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold tabular-nums text-product-green">
                        {qty}
                      </span>
                      <button
                        aria-label="Increase"
                        className="cursor-pointer px-2.5 py-2 text-product-green-muted transition hover:bg-product-bg-start"
                        onClick={() => setQty(p.slug, qty + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => remove(p.slug)}
                      className="flex cursor-pointer items-center gap-1 text-xs uppercase tracking-widest text-product-green-muted transition hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <aside className="h-fit rounded-2xl border border-product-gold-light/50 bg-product-white/80 p-8 shadow-product-card">
            <h2 className="text-2xl font-bold text-product-green">
              Order summary
            </h2>
            <dl className="mt-6 space-y-3 text-sm text-product-green">
              <div className="flex justify-between">
                <dt className="text-product-green-muted">Subtotal</dt>
                <dd className="font-semibold">{formatINR(subtotal)}</dd>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-product-gold-text">
                  <dt>You save</dt>
                  <dd className="font-semibold">{formatINR(savings)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-product-green-muted">Shipping</dt>
                <dd className="font-semibold">Free</dd>
              </div>
              <div className="flex justify-between border-t border-product-gold-light/60 pt-4 text-lg font-bold text-product-green">
                <dt>Total</dt>
                <dd>{formatINR(subtotal)}</dd>
              </div>
            </dl>
            <button
              className="mt-8 w-full cursor-pointer border border-brand-charcoal bg-transparent px-8 py-3 text-xs font-medium uppercase tracking-widest text-brand-charcoal transition-colors duration-200 hover:bg-gradient-navy hover:text-gold2 active:scale-[0.98]"
              onClick={() => {
                clear();
                toast.success("Order placed! Thank you for choosing Solmare.");
              }}
            >
              Checkout
            </button>
            <p className="mt-3 text-center text-xs text-product-green-muted">
              Insured delivery in 5–7 days
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
