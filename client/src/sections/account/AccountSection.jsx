import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Heart, LogOut, Package, ShoppingBag } from "lucide-react";
import { supabase } from "@/utils/supabase";

export function AccountSection() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(null);
  const [uid, setUid] = useState(null);
  const [p, setP] = useState({ full_name: "", phone: "", city: "" });
  const [saving, setSaving] = useState(false);

  const productBackground =
    "bg-gradient-to-b from-product-bg-start via-product-bg-middle to-product-bg-end";

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data?.user) {
        navigate("/auth", { replace: true });
        return;
      }
      setEmail(data.user.email ?? "");
      setUid(data.user.id);
      try {
        const { data: row } = await supabase
          .from("profiles")
          .select("full_name, phone, city")
          .eq("id", data.user.id)
          .maybeSingle();
        if (row) {
          setP({
            full_name: row.full_name ?? "",
            phone: row.phone ?? "",
            city: row.city ?? "",
          });
        }
      } catch (err) {
        console.error("Profile load error", err);
      }
    });
  }, [navigate]);

  async function save(e) {
    e.preventDefault();
    if (!uid) return;
    setSaving(true);
    const { error } = await supabase.from("profiles").upsert({
      id: uid,
      ...p,
      updated_at: new Date().toISOString(),
    });
    setSaving(false);
    if (error) toast.error(error.message);
    else toast.success("Profile saved");
  }

  async function signOut() {
    await supabase.auth.signOut();
    navigate("/auth", { replace: true });
  }

  if (!uid) return <div className={`${productBackground} min-h-screen`} />;

  const input =
    "w-full rounded-full border border-product-gold-light bg-product-white px-5 py-3 text-sm text-product-green placeholder:text-product-green-muted/60 transition focus:border-product-gold focus:outline-none";

  return (
    <div className={`${productBackground} min-h-screen`}>
      <section className="mx-auto max-w-5xl px-4 py-14 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow text-product-gold-text">My account</p>
            <h1 className="mt-2 text-4xl font-bold text-product-green">
              Hello, {p.full_name || "there"}
            </h1>
            <p className="mt-1 text-sm text-product-green-muted">{email}</p>
          </div>
          <button
            onClick={signOut}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-product-gold/60 bg-product-white/70 px-5 py-2.5 text-sm font-semibold text-product-green-dark transition hover:border-product-gold hover:bg-product-bg-start"
          >
            <LogOut className="h-4 w-4 text-product-gold-text" /> Sign out
          </button>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Package, t: "My orders", d: "No orders yet", to: "/jewellery" },
            { icon: Heart, t: "Wishlist", d: "0 saved designs", to: "/jewellery" },
            { icon: ShoppingBag, t: "My bag", d: "View your bag", to: "/cart" },
          ].map(({ icon: I, t, d, to }) => (
            <Link
              key={t}
              to={to}
              className="rounded-2xl border border-product-gold-light/50 bg-product-white/80 p-6 shadow-product-card transition hover:border-product-gold hover:bg-product-white"
            >
              <I className="h-5 w-5 text-product-gold-text" />
              <p className="mt-3 font-display text-xl font-semibold text-product-green">
                {t}
              </p>
              <p className="text-sm text-product-green-muted">{d}</p>
            </Link>
          ))}
        </div>

        <form
          onSubmit={save}
          className="mt-10 rounded-2xl border border-product-gold-light/50 bg-product-white/80 p-6 shadow-product-card md:p-8"
        >
          <h2 className="text-2xl font-bold text-product-green">
            Profile details
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <input
              placeholder="Full name"
              value={p.full_name}
              onChange={(e) => setP({ ...p, full_name: e.target.value })}
              className={input}
            />
            <input
              placeholder="Phone"
              value={p.phone}
              onChange={(e) => setP({ ...p, phone: e.target.value })}
              className={input}
            />
            <input
              placeholder="City"
              value={p.city}
              onChange={(e) => setP({ ...p, city: e.target.value })}
              className={input}
            />
          </div>
          <button
            disabled={saving}
            className="mt-6 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg bg-product-green-dark px-6 py-2.5 text-sm font-semibold tracking-wide text-product-gold-light shadow-[0_4px_12px_rgba(7,30,23,0.15)] transition-all duration-300 hover:bg-product-green hover:shadow-lg active:scale-[0.98] disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save profile"}
          </button>
        </form>
      </section>
    </div>
  );
}
