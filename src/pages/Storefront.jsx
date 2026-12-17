import { useState, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ShoppingCart, X, Plus, Minus, ArrowLeft, LogIn } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { formatBRL } from "../utils/format";

export default function Storefront() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { stores, products, user, loading, createOrder } = useStore();

  const store = stores.find((s) => s.slug === slug);
  const storeProducts = useMemo(
    () => (store ? products.filter((p) => p.storeId === store.id) : []),
    [products, store]
  );

  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderDone, setOrderDone] = useState(null);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600 text-sm">
        Carregando loja...
      </div>
    );
  }

  if (!store) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-50 text-slate-900">
        <h1 className="text-2xl font-bold">Loja não encontrada</h1>
        <Link to="/" className="text-blue-600 font-medium hover:underline">
          Voltar para o início
        </Link>
      </div>
    );
  }

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const total = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  const count = cart.reduce((acc, i) => acc + i.qty, 0);

  const handleCheckout = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    const newOrder = await createOrder({
      storeId: store.id,
      customerEmail: user.email,
      items: cart.map((i) => ({ name: i.name, qty: i.qty, price: i.price })),
      total,
    });

    if (newOrder) {
      setOrderDone(newOrder.id);
      setCart([]);
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/"
              className="p-2 -ml-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition"
              title="Voltar para lojas"
            >
              <ArrowLeft size={18} />
            </Link>
            <div className="truncate">
              <h1 className="font-bold text-lg text-slate-900 leading-tight truncate">
                {store.name}
              </h1>
              <span className="text-xs text-slate-500 font-mono">/{store.slug}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-slate-100 transition"
            >
              <LogIn size={16} />
              <span className="hidden sm:inline max-w-[180px] truncate">
                {user ? user.email : "Entrar"}
              </span>
            </Link>
            <button
              onClick={() => {
                setOrderDone(null);
                setIsCartOpen(true);
              }}
              className={`flex items-center gap-2 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm hover:opacity-95 transition ${
                store.accent || "bg-slate-900"
              }`}
            >
              <ShoppingCart size={16} />
              <span>{count}</span>
            </button>
          </div>
        </div>
      </header>

      <section className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900">
        <img
          src={store.banner}
          alt={store.name}
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
        <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-10 text-white">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            {store.name}
          </h2>
          <p className="text-slate-200 text-base sm:text-lg mt-2 max-w-2xl">
            {store.tagline}
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {storeProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
            <p className="text-slate-500">Nenhum produto cadastrado nesta loja ainda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {storeProducts.map((product) => (
              <article
                key={product.id}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:shadow-lg hover:border-slate-300 transition-all duration-300"
              >
                <div className="overflow-hidden h-52 bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      {product.category}
                    </span>
                    <h3 className="font-semibold text-base text-slate-900 leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-500">Estoque: {product.stock}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-lg font-bold text-slate-900">
                      {formatBRL(product.price)}
                    </span>
                    <button
                      onClick={() => addToCart(product)}
                      className={`text-white px-3.5 py-2 rounded-lg text-sm font-medium hover:opacity-95 transition ${
                        store.accent || "bg-slate-900"
                      }`}
                    >
                      Adicionar
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {isCartOpen && (
        <div className="fixed inset-0 z-30 flex justify-end bg-slate-950/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <h2 className="font-bold text-lg text-slate-900">Seu pedido</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {orderDone ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-5 rounded-xl text-sm">
                  <p className="font-bold text-base">Pedido registrado!</p>
                  <p className="mt-1.5">
                    Código: <span className="font-mono font-semibold">{orderDone}</span>
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <p className="text-sm text-slate-500 text-center mt-16">
                  Seu carrinho está vazio.
                </p>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b border-slate-100 pb-4 gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-slate-900 truncate">{item.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {formatBRL(item.price * item.qty)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="p-1.5 border border-slate-200 rounded-md hover:bg-slate-100 text-slate-700"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-semibold w-6 text-center text-slate-900">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="p-1.5 border border-slate-200 rounded-md hover:bg-slate-100 text-slate-700"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
                <div className="flex justify-between font-bold text-slate-900 text-base">
                  <span>Total</span>
                  <span>{formatBRL(total)}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className={`w-full text-white py-3 rounded-lg font-semibold hover:opacity-95 transition ${
                    store.accent || "bg-slate-900"
                  }`}
                >
                  {user ? "Confirmar pedido" : "Entrar para finalizar"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}