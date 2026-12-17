import { Link } from "react-router-dom";
import { Store, LogIn, ArrowRight } from "lucide-react";
import { useStore } from "../context/StoreContext";

export default function Home() {
  const { stores } = useStore();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="max-w-5xl mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-xl">
          <Store className="text-blue-400" />
          <span>MultiStore SaaS</span>
        </div>
        <Link
          to="/login"
          className="flex items-center gap-2 bg-white text-slate-950 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-200 transition"
        >
          <LogIn size={16} />
          Entrar
        </Link>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12 space-y-12">
        <div className="max-w-2xl space-y-4">
          <span className="inline-block text-xs uppercase tracking-wider bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full">
            Plataforma Multi-tenant
          </span>
          <h1 className="text-4xl font-extrabold leading-tight">
            Cada cliente com sua própria loja, link e painel independente.
          </h1>
          <p className="text-slate-400 text-lg">
            Teste abaixo as vitrines independentes já cadastradas ou acesse o login como lojista para gerenciar produtos e pedidos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stores.map((store) => (
            <Link
              key={store.id}
              to={`/${store.slug}`}
              className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-600 transition flex flex-col"
            >
              <img
                src={store.banner}
                alt={store.name}
                className="h-40 w-full object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <h2 className="font-bold text-lg">{store.name}</h2>
                  <p className="text-sm text-slate-400">{store.tagline}</p>
                  <p className="text-xs text-slate-500 mt-2 font-mono">/{store.slug}</p>
                </div>
                <span className="flex items-center gap-1 text-sm font-medium text-blue-400">
                  Abrir loja <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}