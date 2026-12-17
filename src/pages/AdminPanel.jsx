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
    return <div className="p-10 text-sm text-slate-500">Carregando painel...</div>;
  }

  if (!store) return <div className="p-10">Loja não encontrada.</div>;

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
    <div className="min-h-screen bg-slate-100">
      <header className="bg-slate-900 text-white px-4 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Painel do Lojista</p>
            <h1 className="font-bold text-lg">{store.name}</h1>
          </div>
          <Link
            to={`/${store.slug}`}
            className="flex items-center gap-1 text-sm bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg"
          >
            Ver loja <ExternalLink size={14} />
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        <div className="flex gap-2">
          <button
            onClick={() => setTab("produtos")}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              tab === "produtos" ? "bg-slate-900 text-white" : "bg-white border"
            }`}
          >
            Produtos ({storeProducts.length})
          </button>
          <button
            onClick={() => setTab("pedidos")}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              tab === "pedidos" ? "bg-slate-900 text-white" : "bg-white border"
            }`}
          >
            Pedidos ({storeOrders.length})
          </button>
        </div>

        {tab === "produtos" ? (
          <div className="space-y-6">
            <form
              onSubmit={handleAddProduct}
              className="bg-white p-4 rounded-xl border grid grid-cols-1 sm:grid-cols-6 gap-3"
            >
              <input
                required
                placeholder="Nome do produto"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm sm:col-span-2"
              />
              <input
                placeholder="Categoria"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm"
              />
              <input
                required
                type="number"
                step="0.01"
                placeholder="Preço (R$)"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm"
              />
              <input
                required
                type="number"
                min="0"
                placeholder="Estoque"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="bg-slate-900 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-slate-800"
              >
                Cadastrar
              </button>
            </form>

            <div className="bg-white rounded-xl border divide-y">
              {storeProducts.map((p) => (
                <div key={p.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm">{p.name}</p>
                    <p className="text-xs text-slate-500">
                      {p.category} • Estoque: {p.stock} • {formatBRL(p.price)}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="text-red-500 hover:bg-red-50 p-2 rounded-lg"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl border divide-y">
            {storeOrders.length === 0 ? (
              <p className="p-6 text-sm text-slate-500 text-center">
                Nenhum pedido registrado para esta loja ainda.
              </p>
            ) : (
              storeOrders.map((order) => (
                <div key={order.id} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-sm font-mono">{order.id}</p>
                    <p className="text-xs text-slate-500">
                      {order.customerEmail} • {order.createdAt}
                    </p>
                    <p className="text-xs mt-1">
                      {order.items.map((i) => `${i.qty}x ${i.name}`).join(", ")} —{" "}
                      <strong>{formatBRL(order.total)}</strong>
                    </p>
                  </div>
                  <button
                    onClick={() => toggleOrderStatus(order.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${
                      order.status === "concluido"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700"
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