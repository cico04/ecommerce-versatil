import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StoreProvider } from "./context/StoreContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Storefront from "./pages/Storefront";
import AdminPanel from "./pages/AdminPanel";

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin/:slug" element={<AdminPanel />} />
          <Route path="/:slug" element={<Storefront />} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}