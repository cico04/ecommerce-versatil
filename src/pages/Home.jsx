import { Link } from "react-router-dom";
import { Store, LogIn, ArrowRight } from "lucide-react";
import { useStore } from "../context/StoreContext";

export default function Home() {
  const { stores, loading } = useStore();

  return (
    <div className="min-h-screen w-full bg-[#090d16] text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-[#090d16]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 font-bold text-xl tracking-tight text-white">
            <span className="p-2 rounded-lg bg-blue-600/20 text-blue-400">
              <Store size={20} />
            </span>
            <span>MultiStore</span>
          </Link>
          <Link
            to="/login"
            className="flex items-center gap-2 bg-white text-slate-950 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-200 transition"
          >
            <LogIn size={16} />
            Entrar
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-14">
        <div className="max-w-3xl space-y-5">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
            Cada loja com seu próprio endereço, catálogo e painel.
          </h1>
          <p className="text-slate-300 text-lg sm:text-xl leading-relaxed">
            Escolha uma das lojas abaixo para navegar na vitrine ou acesse o login para gerenciar produtos e pedidos.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-80 rounded-2xl bg-slate-900/60 border border-slate-800 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {stores.map((store) => (
              <Link
                key={store.id}
                to={`/${store.slug}`}
                className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-blue-500/60 hover:-translate-y-1 transition-all duration-300 flex flex-col shadow-lg shadow-black/20"
              >
                <div className="h-48 w-full overflow-hidden bg-slate-800">
                  <img
                    src={store.banner}
                    alt={store.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="space-y-2">
                    <h2 className="font-bold text-xl text-white group-hover:text-blue-400 transition">
                      {store.name}
                    </h2>
                    <p className="text-sm text-slate-300 leading-relaxed">{store.tagline}</p>
                    <p className="text-xs text-slate-400 font-mono pt-1">/{store.slug}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 group-hover:gap-2.5 transition-all">
                    Abrir loja <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}