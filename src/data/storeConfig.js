export const ACTIVE_STORE = "tech"; // Troque para "pc" ou "food" para testar

const stores = {
  tech: {
    name: "VoltTech Store",
    tagline: "Smartphones e acessórios com garantia",
    accentClass: "bg-blue-600 hover:bg-blue-700",
    whatsappNumber: "5581999999999",
    categories: ["Todos", "Smartphones", "Acessórios"],
    products: [
      { id: 1, name: "Smartphone X Pro 256GB", category: "Smartphones", price: 3499.9, image: "https://placehold.co/400x300/1e293b/ffffff?text=Smartphone+X" },
      { id: 2, name: "Fone Bluetooth ANC", category: "Acessórios", price: 299.9, image: "https://placehold.co/400x300/1e293b/ffffff?text=Fone+ANC" },
      { id: 3, name: "Carregador Turbo 65W", category: "Acessórios", price: 149.9, image: "https://placehold.co/400x300/1e293b/ffffff?text=Carregador+65W" },
    ],
  },
  pc: {
    name: "CoreHardware",
    tagline: "Peças e upgrades para o seu setup",
    accentClass: "bg-purple-600 hover:bg-purple-700",
    whatsappNumber: "5581999999999",
    categories: ["Todos", "Processadores", "Placas de Vídeo", "Armazenamento"],
    products: [
      { id: 1, name: "Ryzen 5 5600X", category: "Processadores", price: 949.0, image: "https://placehold.co/400x300/2e1065/ffffff?text=Ryzen+5" },
      { id: 2, name: "RTX 4060 8GB", category: "Placas de Vídeo", price: 1999.0, image: "https://placehold.co/400x300/2e1065/ffffff?text=RTX+4060" },
      { id: 3, name: "SSD NVMe 1TB", category: "Armazenamento", price: 429.0, image: "https://placehold.co/400x300/2e1065/ffffff?text=SSD+1TB" },
    ],
  },
  food: {
    name: "Brava Burger",
    tagline: "Hambúrguer artesanal feito na brasa",
    accentClass: "bg-orange-600 hover:bg-orange-700",
    whatsappNumber: "5581999999999",
    categories: ["Todos", "Burgers", "Combos", "Bebidas"],
    products: [
      { id: 1, name: "Smash Duplo Bacon", category: "Burgers", price: 32.9, image: "https://placehold.co/400x300/7c2d12/ffffff?text=Smash+Bacon" },
      { id: 2, name: "Combo Clássico + Fritas", category: "Combos", price: 44.9, image: "https://placehold.co/400x300/7c2d12/ffffff?text=Combo+Classico" },
      { id: 3, name: "Refrigerante Lata 350ml", category: "Bebidas", price: 7.0, image: "https://placehold.co/400x300/7c2d12/ffffff?text=Refri+Lata" },
    ],
  },
};

export const currentStore = stores[ACTIVE_STORE];