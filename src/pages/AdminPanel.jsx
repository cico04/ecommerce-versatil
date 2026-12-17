import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Trash2, CheckCircle2, Clock, ExternalLink } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { formatBRL } from "../utils/format";

export default function AdminPanel() {
  const { slug } = useParams();
  const { stores, products, orders, loading, addProduct, deleteProduct, toggleOrderStatus } =
    useStore();

  const store = stores.find((s) => s.slug === slug);
  const [tab, setTab] = useState("produtos");

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("10");

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center text-sm text-slate-600">
        Carregando painel...
      </div>
    );
  }

  if (!store) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center text-slate-900 font-medium">
        Loja não encontrada.
      </div>
    );
  }

  const storeProducts = products.filter((p) => p.storeId === store.id);
  const storeOrders = orders.filter((o) => o.storeId === store.id);

  const handleAddProduct = (e) => {
    e.preventDefault();
    addProduct({
      storeId: store.id,
      name,
      category: category || "Geral",
      price: Number(price),
      stock: Number(stock),
      image: store.banner,
    });
    setName("");
    setCategory("");
    setPrice("");
    setStock("10");
  };

  return (
    <div className="min-h-screen w-full bg-slate-100 text-slate-900">
      <header className="bg-[#090d16] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">
              Painel do Lojista
            </p>
            <h1 className="font-bold text-lg text-white leading-tight truncate">
              {store.name}
            </h1>
          </div>
          <Link
            to={`/${store.slug}`}
            className="flex items-center gap-1.5 text-sm font-medium bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition shrink-0"
          >
            Ver loja <ExternalLink size={14} />
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex gap-2">
          <button
            onClick={() => setTab("produtos")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              tab === "produtos"
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            Produtos ({storeProducts.length})
          </button>
          <button
            onClick={() => setTab("pedidos")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              tab === "pedidos"
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            Pedidos ({storeOrders.length})
          </button>
        </div>

        {tab === "produtos" ? (
          <div className="space-y-6">
            <form
              onSubmit={handleAddProduct}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3"
            >
              <input
                required
                placeholder="Nome do produto"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 lg:col-span-2 focus:outline-none focus:ring-2 focus:ring-slate-900/15"
              />
              <input
                placeholder="Categoria"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15"
              />
              <input
                required
                type="number"
                step="0.01"
                placeholder="Preço (R$)"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15"
              />
              <input
                required
                type="number"
                min="0"
                placeholder="Estoque"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15"
              />
              <button
                type="submit"
                className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-sm font-semibold hover:bg-slate-800 transition"
              >
                Cadastrar
              </button>
            </form>

            <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden shadow-xs">
              {storeProducts.map((p) => (
                <div
                  key={p.id}
                  className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-sm sm:text-base text-slate-900 truncate">
                      {p.name}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      {p.category} • Estoque: {p.stock} •{" "}
                      <span className="font-medium text-slate-700">{formatBRL(p.price)}</span>
                    </p>
                  </div>
                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="text-red-500 hover:bg-red-50 p-2.5 rounded-lg transition shrink-0"
                    title="Excluir produto"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden shadow-xs">
            {storeOrders.length === 0 ? (
              <p className="p-10 text-sm text-slate-500 text-center">
                Nenhum pedido registrado para esta loja ainda.
              </p>
            ) : (
              storeOrders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition"
                >
                  <div className="space-y-1">
                    <p className="font-bold text-sm font-mono text-slate-900">{order.id}</p>
                    <p className="text-xs text-slate-500">
                      {order.customerEmail} • {order.createdAt}
                    </p>
                    <p className="text-sm text-slate-700">
                      {order.items.map((i) => `${i.qty}x ${i.name}`).join(", ")} —{" "}
                      <strong className="text-slate-900">{formatBRL(order.total)}</strong>
                    </p>
                  </div>
                  <button
                    onClick={() => toggleOrderStatus(order.id)}
                    className={`flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition shrink-0 ${
                      order.status === "concluido"
                        ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200/70"
                        : "bg-amber-100 text-amber-800 hover:bg-amber-200/70"
                    }`}
                  >
                    {order.status === "concluido" ? (
                      <>
                        <CheckCircle2 size={14} /> Concluído
                      </>
                    ) : (
                      <>
                        <Clock size={14} /> Pendente
                      </>
                    )}
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}