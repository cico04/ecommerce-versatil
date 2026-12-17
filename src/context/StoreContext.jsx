import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [stores, setStores] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("saas_user");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem("saas_user", JSON.stringify(user));
    else localStorage.removeItem("saas_user");
  }, [user]);

  const fetchAllData = async () => {
    setLoading(true);
    const [storesRes, productsRes, ordersRes] = await Promise.all([
      supabase.from("stores").select("*").order("created_at", { ascending: true }),
      supabase.from("products").select("*").order("created_at", { ascending: false }),
      supabase.from("orders").select("*").order("created_at", { ascending: false }),
    ]);

    if (storesRes.data) setStores(storesRes.data);

    if (productsRes.data) {
      setProducts(
        productsRes.data.map((p) => ({
          ...p,
          storeId: p.store_id,
          price: Number(p.price),
        }))
      );
    }

    if (ordersRes.data) {
      setOrders(
        ordersRes.data.map((o) => ({
          ...o,
          storeId: o.store_id,
          customerEmail: o.customer_email,
          total: Number(o.total),
          createdAt: new Date(o.created_at).toLocaleString("pt-BR"),
        }))
      );
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const login = async ({ email, password, role, storeSlug }) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert("Erro ao entrar: " + error.message);
      return false;
    }

    const userData = {
      id: data.user.id,
      email: data.user.email,
      role,
      storeSlug: storeSlug || null,
    };
    setUser(userData);
    return true;
  };

  const register = async ({ email, password, role, storeSlug }) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert("Erro ao cadastrar: " + error.message);
      return false;
    }

    const userData = {
      id: data.user?.id,
      email: data.user?.email || email,
      role,
      storeSlug: storeSlug || null,
    };
    setUser(userData);
    return true;
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const addProduct = async (product) => {
    const { data, error } = await supabase
      .from("products")
      .insert([
        {
          store_id: product.storeId,
          name: product.name,
          category: product.category,
          price: product.price,
          stock: product.stock,
          image: product.image,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Erro ao cadastrar produto:", error);
      return;
    }

    setProducts((prev) => [
      { ...data, storeId: data.store_id, price: Number(data.price) },
      ...prev,
    ]);
  };

  const deleteProduct = async (id) => {
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) {
      console.error("Erro ao excluir produto:", error);
      return;
    }
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const createOrder = async (order) => {
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const { data, error } = await supabase
      .from("orders")
      .insert([
        {
          id: orderId,
          store_id: order.storeId,
          customer_email: order.customerEmail,
          items: order.items,
          total: order.total,
          status: "pendente",
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Erro ao registrar pedido:", error);
      return null;
    }

    const formatted = {
      ...data,
      storeId: data.store_id,
      customerEmail: data.customer_email,
      total: Number(data.total),
      createdAt: new Date(data.created_at).toLocaleString("pt-BR"),
    };

    setOrders((prev) => [formatted, ...prev]);
    return formatted;
  };

  const toggleOrderStatus = async (orderId) => {
    const current = orders.find((o) => o.id === orderId);
    if (!current) return;
    const newStatus = current.status === "pendente" ? "concluido" : "pendente";

    const { error } = await supabase
      .from("orders")
      .update({ status: newStatus })
      .eq("id", orderId);

    if (error) {
      console.error("Erro ao atualizar status:", error);
      return;
    }

    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  return (
    <StoreContext.Provider
      value={{
        stores,
        products,
        orders,
        loading,
        user,
        login,
        register,
        logout,
        addProduct,
        deleteProduct,
        createOrder,
        toggleOrderStatus,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);