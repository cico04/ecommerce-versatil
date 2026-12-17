import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export default function Login() {
  const { stores, login, register } = useStore();
  const navigate = useNavigate();

  const [role, setRole] = useState("cliente"); // "lojista" | "cliente"
  const [authMode, setAuthMode] = useState("login"); // "login" | "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [storeSlug, setStoreSlug] = useState(stores[0]?.slug || "");

  useEffect(() => {
    if (!storeSlug && stores.length > 0) {
      setStoreSlug(stores[0].slug);
    }
  }, [stores, storeSlug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok =
      authMode === "register"
        ? await register({ email, password, role, storeSlug })
        : await login({ email, password, role, storeSlug });

    if (!ok) return;

    if (role === "lojista") {
      navigate(`/admin/${storeSlug}`);
    } else {
      navigate(`/${storeSlug}`);
    }
  };

  const handleBrowseAsGuest = () => {
    if (!storeSlug) return;
    navigate(`/${storeSlug}`);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-sm border border-slate-200 p-6 space-y-5">
        <div>
          <Link to="/" className="text-xs text-slate-500 hover:underline">
            ← Voltar para início
          </Link>
          <h1 className="text-2xl font-bold mt-2">
            {authMode === "login" ? "Acessar Plataforma" : "Criar Conta"}
          </h1>
          <p className="text-sm text-slate-500">
            {authMode === "login"
              ? "Escolha seu perfil e a loja desejada."
              : "Cadastre-se com e-mail e senha para comprar."}
          </p>
        </div>

        {/* Seletor de Perfil */}
        <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setRole("cliente")}
            className={`py-2 text-sm font-medium rounded-md transition ${
              role === "cliente" ? "bg-white shadow text-slate-900" : "text-slate-500"
            }`}
          >
            Sou Cliente
          </button>
          <button
            type="button"
            onClick={() => setRole("lojista")}
            className={`py-2 text-sm font-medium rounded-md transition ${
              role === "lojista" ? "bg-white shadow text-slate-900" : "text-slate-500"
            }`}
          >
            Sou Lojista
          </button>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Loja</label>
            <select
              value={storeSlug}
              onChange={(e) => setStoreSlug(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
            >
              {stores.map((s) => (
                <option key={s.id} value={s.slug}>
                  {s.name} (/{s.slug})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">E-mail</label>
            <input
              type="email"
              required
              placeholder="seuemail@exemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Senha</label>
            <input
              type="password"
              required
              minLength={6}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 text-white py-2.5 rounded-lg font-medium hover:bg-slate-800 transition"
          >
            {authMode === "register"
              ? "Cadastrar e Continuar"
              : role === "lojista"
              ? "Entrar no Painel da Loja"
              : "Entrar na Loja"}
          </button>
        </form>

        {/* Alternar entre Login e Cadastro */}
        <div className="text-center text-sm text-slate-600">
          {authMode === "login" ? (
            <>
              Não tem conta?{" "}
              <button
                type="button"
                onClick={() => setAuthMode("register")}
                className="font-semibold text-slate-900 hover:underline"
              >
                Cadastrar
              </button>
            </>
          ) : (
            <>
              Já tem conta?{" "}
              <button
                type="button"
                onClick={() => setAuthMode("login")}
                className="font-semibold text-slate-900 hover:underline"
              >
                Fazer login
              </button>
            </>
          )}
        </div>

        {/* Opção de entrar sem login (apenas para cliente) */}
        {role === "cliente" && (
          <div className="pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={handleBrowseAsGuest}
              className="w-full border border-slate-300 text-slate-700 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition"
            >
              Entrar sem login (apenas navegar)
            </button>
            <p className="text-xs text-slate-400 text-center mt-2">
              Você pode ver os produtos, mas precisará se cadastrar para finalizar a compra.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}