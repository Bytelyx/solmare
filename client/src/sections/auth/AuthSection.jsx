import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/utils/supabase";

// Photo by Cat Han on Unsplash (Unsplash License):
// https://unsplash.com/photos/woman-in-black-blazer-wearing-gold-necklace-Ks6wd1Zyf1o
// To self-host, save it as public/images/auth-jewellery.jpg and set this to
// "/images/auth-jewellery.jpg".
const AUTH_VISUAL_SRC =
  "https://images.unsplash.com/photo-1616837874254-8d5aaa63e273?auto=format&fit=crop&w=1400&q=80";

// Scoped to this component (every name is prefixed with "auth-").
const authStyles = `
  @keyframes auth-rise {
    from { opacity: 0; transform: translateY(14px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes auth-reveal {
    from { opacity: 0; transform: scale(1.06); }
    to { opacity: 1; transform: scale(1); }
  }
  .auth-rise { animation: auth-rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .auth-reveal { animation: auth-reveal 1.4s cubic-bezier(0.22, 1, 0.36, 1) both; }
  @media (prefers-reduced-motion: reduce) {
    .auth-rise, .auth-reveal { animation: none; }
  }
`;

function Ornament({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-product-gold" />
      <span className="h-1.5 w-1.5 rotate-45 border border-product-gold" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-product-gold" />
    </div>
  );
}

export function AuthSection() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: "", phone: "", email: "", password: "" });

  const productBackground =
    "bg-gradient-to-b from-product-bg-start via-product-bg-middle to-product-bg-end";

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data?.user) navigate("/account", { replace: true });
    });
  }, [navigate]);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({
        email: f.email,
        password: f.password,
      });
      setBusy(false);
      if (error) {
        toast.error(error.message);
        return;
      }
      navigate("/account", { replace: true });
    } else {
      const { data, error } = await supabase.auth.signUp({
        email: f.email,
        password: f.password,
        options: {
          emailRedirectTo: window.location.origin + "/account",
          data: { full_name: f.name, phone: f.phone },
        },
      });
      setBusy(false);
      if (error) {
        toast.error(error.message);
        return;
      }
      if (data?.session) navigate("/account", { replace: true });
      else setSent(true);
    }
  }

  // text-base on mobile stops iOS from zooming in when a field is focused.
  const input =
    "w-full min-h-[3.25rem] rounded-lg border border-product-gold-light bg-product-white px-4 py-3 text-base text-product-green placeholder:text-product-green-muted/50 transition-all duration-300 hover:border-product-gold/70 focus:border-product-gold focus:outline-none focus:ring-4 focus:ring-product-gold/15 sm:text-sm";

  const label =
    "mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-product-green";

  return (
    <div className={`${productBackground} min-h-screen overflow-x-hidden`}>
      <style>{authStyles}</style>

      <section className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
        <div className="w-full rounded-[1.75rem] border border-product-gold/50 bg-product-white/60 p-2 shadow-product-card sm:p-3">
          <div className="grid overflow-hidden rounded-[1.25rem] border border-product-gold-light/70 bg-product-white lg:min-h-[44rem] lg:grid-cols-[minmax(0,47fr)_minmax(0,53fr)]">
            {/* Form */}
            <div className="flex items-center justify-center px-5 py-12 sm:px-12 sm:py-16 lg:px-12 xl:px-16">
              <div className="auth-rise w-full max-w-sm">
                <header className="text-center">
                  <p className="eyebrow text-product-gold-text">My account</p>
                  <h1 className="mt-4 text-3xl font-medium leading-tight tracking-tight text-product-green sm:text-4xl">
                    {mode === "login"
                      ? "Welcome back"
                      : "Create your account"}
                  </h1>
                  <p className="mt-3 text-sm leading-relaxed text-product-green-muted">
                    {mode === "login"
                      ? "Sign in to your private client account."
                      : "Join us to begin your private client account."}
                  </p>
                  <Ornament className="mt-6" />
                </header>

                <div className="relative mt-8 grid grid-cols-2 border-b border-product-gold-light">
                  {["login", "register"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={mode === m}
                      onClick={() => {
                        setMode(m);
                        setSent(false);
                      }}
                      className={`min-h-11 cursor-pointer text-xs uppercase tracking-[0.25em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-product-gold ${
                        mode === m
                          ? "font-bold text-product-green-dark"
                          : "text-product-green-muted hover:text-product-green"
                      }`}
                    >
                      {m === "login" ? "Login" : "Register"}
                    </button>
                  ))}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-px left-0 h-0.5 w-1/2 bg-product-gold transition-transform duration-500 ease-out ${
                      mode === "register" ? "translate-x-full" : "translate-x-0"
                    }`}
                  />
                </div>

                {sent ? (
                  <div
                    role="status"
                    className="auth-rise mt-8 rounded-xl border border-product-gold-light bg-product-white p-7 text-center shadow-product-card"
                  >
                    <Ornament className="mb-5" />
                    <p className="break-words text-sm leading-7 text-product-green">
                      Almost there — check{" "}
                      <strong className="text-product-green-dark">
                        {f.email}
                      </strong>{" "}
                      and click the confirmation link to activate your account.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={submit} className="mt-8 space-y-5">
                    {mode === "register" && (
                      <div className="auth-rise space-y-5">
                        <div>
                          <label htmlFor="auth-name" className={label}>
                            Full name
                          </label>
                          <input
                            id="auth-name"
                            required
                            autoComplete="name"
                            placeholder="Your full name"
                            value={f.name}
                            onChange={(e) =>
                              setF({ ...f, name: e.target.value })
                            }
                            className={input}
                          />
                        </div>
                        <div>
                          <label htmlFor="auth-phone" className={label}>
                            Phone{" "}
                            <span className="font-normal normal-case tracking-normal text-product-green-muted">
                              (optional)
                            </span>
                          </label>
                          <input
                            id="auth-phone"
                            type="tel"
                            autoComplete="tel"
                            placeholder="Your phone number"
                            value={f.phone}
                            onChange={(e) =>
                              setF({ ...f, phone: e.target.value })
                            }
                            className={input}
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <label htmlFor="auth-email" className={label}>
                        Email
                      </label>
                      <input
                        id="auth-email"
                        required
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={f.email}
                        onChange={(e) => setF({ ...f, email: e.target.value })}
                        className={input}
                      />
                    </div>

                    <div>
                      <label htmlFor="auth-password" className={label}>
                        Password
                      </label>
                      <input
                        id="auth-password"
                        required
                        type="password"
                        minLength={6}
                        autoComplete={
                          mode === "login"
                            ? "current-password"
                            : "new-password"
                        }
                        placeholder={
                          mode === "login"
                            ? "Enter your password"
                            : "At least 6 characters"
                        }
                        value={f.password}
                        onChange={(e) =>
                          setF({ ...f, password: e.target.value })
                        }
                        className={input}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={busy}
                      className="group relative !mt-8 flex min-h-[3.25rem] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-product-gold/60 bg-product-green-dark px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-product-gold-light shadow-[0_8px_20px_rgba(7,30,23,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:border-product-gold hover:bg-product-green hover:shadow-[0_12px_28px_rgba(7,30,23,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-product-gold active:translate-y-0 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-product-gold-light/25 to-transparent transition-all duration-700 group-hover:left-[120%] motion-reduce:hidden"
                      />
                      <span className="relative">
                        {busy
                          ? "Please wait…"
                          : mode === "login"
                            ? "Login"
                            : "Register"}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Campaign visual */}
            <figure className="relative h-80 overflow-hidden bg-product-green-dark sm:h-[28rem] lg:h-auto">
              {/* Shows through if the photograph is missing */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-product-green to-product-green-dark"
              >
                <span className="h-40 w-40 rotate-45 border border-product-gold/40" />
                <span className="absolute h-28 w-28 rotate-45 border border-product-gold/25" />
              </div>

              <div className="auth-reveal absolute inset-0">
                <img
                  src={AUTH_VISUAL_SRC}
                  alt="Fine gold and diamond jewellery"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-product-green-dark/90 via-product-green-dark/20 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-product-gold-light/40 sm:inset-6"
              />

              <figcaption
                className="auth-rise absolute inset-x-0 bottom-0 px-8 pb-10 text-center sm:px-12 sm:pb-14"
                style={{ animationDelay: "0.35s" }}
              >
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.45em] text-product-gold-light">
                  Timeless Elegance
                </p>
                <span
                  aria-hidden="true"
                  className="mx-auto my-4 block h-px w-10 bg-product-gold"
                />
                <p className="text-xl font-light leading-snug text-product-white sm:text-2xl">
                  Crafted to be cherished forever.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}