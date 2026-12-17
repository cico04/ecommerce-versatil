import { useState, useMemo } from "react";
import { ShoppingCart, X, Plus, Minus, ArrowLeft, LogIn } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { useParams, Link, useNavigate } from "react-router-dom";

export default function Storefront() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { stores, products, user, createOrder } = useStore();

  const store = stores.find((s) => s.slug === slug);
  const storeProducts = useMemo(
    () => (store ? products.filter((p) => p.storeId === store.id) : []),
    [products, store]
  );

  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderDone, setOrderDone] = useState(null);

  if (!store) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Loja não encontrada</h1>
        <Link to="/" className="text-blue-600 underline">Voltar para o início</Link>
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
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-10 bg-white border-b px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-slate-400 hover:text-slate-800">
              <ArrowLeft size={18} />
            </Link>
            <div>
              <h1 className="font-bold text-lg leading-none">{store.name}</h1>
              <span className="text-xs text-slate-500 font-mono">/{store.slug}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm text-slate-600 hover:text-slate-900 flex items-center gap-1"
            >
              <LogIn size={15} />
              <span className="hidden sm:inline">{user ? user.email : "Entrar"}</span>
            </Link>
            <button
              onClick={() => {
                setOrderDone(null);
                setIsCartOpen(true);
              }}
              className={`flex items-center gap-2 text-white px-4 py-2 rounded-lg text-sm font-medium ${store.accent}`}
            >
              <ShoppingCart size={16} />
              <span>{count}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Banner Hero */}
      <section className="relative h-56 w-full overflow-hidden bg-slate-900">
        <img
          src={store.banner}
          alt={store.name}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 max-w-5xl mx-auto px-4 flex flex-col justify-center text-white">
          <h2 className="text-3xl font-extrabold">{store.name}</h2>
          <p className="text-slate-200 mt-1">{store.tagline}</p>
        </div>
      </section>

      {/* Produtos */}
      <main className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {storeProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:shadow-md transition"
          >
            <div className="overflow-hidden h-48 bg-slate-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
              />
            </div>
            <div className="p-4 flex flex-col flex-1 justify-between gap-3">
              <div>
                <span className="text-xs text-slate-500">{product.category}</span>
                <h3 className="font-semibold text-base">{product.name}</h3>
                <p className="text-xs text-slate-400">Estoque: {product.stock}</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold">
                  R$ {product.price.toFixed(2).replace(".", ",")}
                </span>
                <button
                  onClick={() => addToCart(product)}
                  className={`text-white px-3 py-1.5 rounded-lg text-sm font-medium ${store.accent}`}
                >
                  Adicionar
                </button>
              </div>
            </div>
          </div>
        ))}
      </main>

      {/* Carrinho */}
      {isCartOpen && (
        <div className="fixed inset-0 z-20 flex justify-end bg-black/40">
          <div className="w-full max-w-sm bg-white h-full flex flex-col shadow-xl">
            <div className="p-4 border-b flex items-center justify-between">
              <h2 className="font-bold text-lg">Seu Pedido</h2>
              <button onClick={() => setIsCartOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {orderDone ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-sm">
                  <p className="font-bold">Pedido registrado!</p>
                  <p className="mt-1">Código: <span className="font-mono">{orderDone}</span></p>
                  <p className="text-xs mt-2">
                    Ele já aparece no painel interno do lojista em <span className="font-mono">/admin/{store.slug}</span>.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <p className="text-sm text-slate-500 text-center mt-10">Carrinho vazio.</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between border-b pb-3">
                    <div>
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-slate-500">
                        R$ {(item.price * item.qty).toFixed(2).replace(".", ",")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(item.id, -1)} className="p-1 border rounded">
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-medium w-5 text-center">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="p-1 border rounded">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-4 border-t space-y-3">
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>R$ {total.toFixed(2).replace(".", ",")}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className={`w-full text-white py-2.5 rounded-lg font-medium ${store.accent}`}
                >
                  {user ? "Confirmar Pedido" : "Entrar / Cadastrar para Comprar"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}