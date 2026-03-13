import { useState, useEffect } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const INITIAL_PRODUCTS = [
  { id: 1, name: "Whey Protein Gold", brand: "NutriPro", category: "Proteínas", price: 12500, originalPrice: 15000, rating: 4.8, reviews: 234, seller: "SupplementStore BA", sellerId: "s1", image: "🥛", stock: 45, badge: "MÁS VENDIDO", desc: "Proteína de suero de alta calidad, 25g por porción. Sabor chocolate.", anmat: "RC-23049", active: true },
  { id: 2, name: "Omega 3 Ultra", brand: "OmegaLab", category: "Omega 3", price: 5800, originalPrice: 7200, rating: 4.9, reviews: 189, seller: "Vida Sana Shop", sellerId: "s2", image: "🐟", stock: 120, badge: "OFERTA", desc: "1000mg EPA+DHA por cápsula. 90 cápsulas. Certificado ANMAT.", anmat: "RC-18821", active: true },
  { id: 3, name: "Magnesio Bisglicinato", brand: "MineralPlus", category: "Minerales", price: 3200, originalPrice: 3200, rating: 4.7, reviews: 98, seller: "NutriZone", sellerId: "s3", image: "💊", stock: 67, badge: null, desc: "Alta absorción. 200mg de magnesio elemental por cápsula.", anmat: "RC-20134", active: true },
  { id: 4, name: "Creatina Monohidrato", brand: "PowerFuel", category: "Rendimiento", price: 8900, originalPrice: 10500, rating: 4.9, reviews: 412, seller: "SupplementStore BA", sellerId: "s1", image: "⚡", stock: 89, badge: "TOP RATED", desc: "Creatina micronizada 100% pura. 5g por porción. 60 porciones.", anmat: "RC-19903", active: true },
  { id: 5, name: "Barra Proteica Coco", brand: "FitBar", category: "Barritas", price: 890, originalPrice: 1100, rating: 4.5, reviews: 76, seller: "FitSnacks AR", sellerId: "s4", image: "🍫", stock: 200, badge: "NUEVO", desc: "20g proteína, sin azúcar agregada. Sabor coco y chocolate negro.", anmat: "RC-22801", active: true },
  { id: 6, name: "Vitamina D3 + K2", brand: "VitaCore", category: "Vitaminas", price: 4100, originalPrice: 4100, rating: 4.8, reviews: 145, seller: "Vida Sana Shop", sellerId: "s2", image: "☀️", stock: 55, badge: null, desc: "5000 UI de D3 + 100mcg de K2 MK7. Máxima absorción.", anmat: "RC-21567", active: true },
  { id: 7, name: "Pre-Workout Extreme", brand: "PowerFuel", category: "Rendimiento", price: 11200, originalPrice: 13000, rating: 4.6, reviews: 203, seller: "SupplementStore BA", sellerId: "s1", image: "🔥", stock: 34, badge: "OFERTA", desc: "Cafeína + beta-alanina + citrulina. 30 servicios.", anmat: "RC-20987", active: true },
  { id: 8, name: "Colágeno Hidrolizado", brand: "NutriPro", category: "Recuperación", price: 6500, originalPrice: 6500, rating: 4.7, reviews: 167, seller: "NutriZone", sellerId: "s3", image: "💪", stock: 78, badge: null, desc: "10g de colágeno tipo I y III por porción. Con vitamina C.", anmat: "RC-19234", active: true },
  { id: 9, name: "Barra Energética Avena", brand: "FitBar", category: "Barritas", price: 750, originalPrice: 950, rating: 4.4, reviews: 54, seller: "FitSnacks AR", sellerId: "s4", image: "🌾", stock: 300, badge: "NUEVO", desc: "Avena + miel + frutos secos. 15g proteína. Sin conservantes.", anmat: "RC-23112", active: true },
  { id: 10, name: "BCAA 2:1:1", brand: "MineralPlus", category: "Recuperación", price: 7200, originalPrice: 8500, rating: 4.6, reviews: 88, seller: "NutriZone", sellerId: "s3", image: "🧪", stock: 60, badge: "OFERTA", desc: "Aminoácidos de cadena ramificada. 30 servicios. Sabor limón.", anmat: "RC-22340", active: true },
];

const SELLERS = {
  s1: { name: "SupplementStore BA", email: "ventas@suppba.com", rating: 4.8, sales: 1243, joined: "Enero 2023" },
  s2: { name: "Vida Sana Shop", email: "info@vidasana.com", rating: 4.9, sales: 876, joined: "Marzo 2023" },
  s3: { name: "NutriZone", email: "hola@nutrizone.ar", rating: 4.7, sales: 654, joined: "Junio 2023" },
  s4: { name: "FitSnacks AR", email: "ventas@fitsnacks.ar", rating: 4.5, sales: 423, joined: "Septiembre 2023" },
};

const INITIAL_ORDERS = [
  { id: "ORD-001", date: "2024-01-15", buyer: "Juan García", email: "juan@email.com", items: [{ name: "Whey Protein Gold", qty: 2, price: 12500 }, { name: "Creatina Monohidrato", qty: 1, price: 8900 }], total: 33900, status: "entregado", sellerId: "s1" },
  { id: "ORD-002", date: "2024-01-18", buyer: "María López", email: "maria@email.com", items: [{ name: "Omega 3 Ultra", qty: 1, price: 5800 }], total: 5800, status: "en camino", sellerId: "s2" },
  { id: "ORD-003", date: "2024-01-20", buyer: "Carlos Ruiz", email: "carlos@email.com", items: [{ name: "Magnesio Bisglicinato", qty: 3, price: 3200 }], total: 9600, status: "pendiente", sellerId: "s3" },
  { id: "ORD-004", date: "2024-01-21", buyer: "Ana Torres", email: "ana@email.com", items: [{ name: "Pre-Workout Extreme", qty: 1, price: 11200 }, { name: "BCAA 2:1:1", qty: 1, price: 7200 }], total: 18400, status: "pendiente", sellerId: "s1" },
];

const categories = ["Todos", "Proteínas", "Omega 3", "Minerales", "Vitaminas", "Barritas", "Rendimiento", "Recuperación"];

const COMMISSION = 0.08; // 8% comisión del marketplace

// ─── STYLES ──────────────────────────────────────────────────────────────────
const G = {
  bg: "#080808", card: "#101010", border: "#1c1c1c", border2: "#242424",
  text: "#f0ede8", muted: "#555", muted2: "#888", accent: "#c8ff57",
  accent2: "#a8e040", red: "#ff5252", blue: "#52a8ff", gold: "#ffc940",
  success: "#3dffa0", warning: "#ffaa00",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{background:${G.bg};}
  ::-webkit-scrollbar{width:3px;height:3px;}
  ::-webkit-scrollbar-track{background:#0a0a0a;}
  ::-webkit-scrollbar-thumb{background:${G.accent};border-radius:2px;}
  input,select,textarea{font-family:'Syne',sans-serif;}
  .pc{transition:transform .18s,box-shadow .18s,border-color .18s;cursor:pointer;}
  .pc:hover{transform:translateY(-3px);box-shadow:0 8px 32px rgba(200,255,87,.12);border-color:#2a2a2a!important;}
  .btn-primary{transition:all .15s;cursor:pointer;border:none;}
  .btn-primary:hover{background:${G.accent2}!important;transform:scale(1.02);}
  .btn-ghost{transition:all .15s;cursor:pointer;}
  .btn-ghost:hover{background:#1a1a1a!important;color:${G.text}!important;}
  .nav-item{transition:all .15s;cursor:pointer;}
  .nav-item:hover{color:${G.accent}!important;}
  .tab{transition:all .15s;cursor:pointer;border:none;}
  .tab:hover{color:${G.text}!important;}
  .row-hover{transition:background .12s;}
  .row-hover:hover{background:#141414;}
  @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
  @keyframes slideRight{from{opacity:0;transform:translateX(100%)}to{opacity:1;transform:translateX(0)}}
  @keyframes slideLeft{from{opacity:0;transform:translateX(-100%)}to{opacity:1;transform:translateX(0)}}
  @keyframes pop{0%{opacity:0;transform:translateY(12px) scale(.97)}100%{opacity:1;transform:translateY(0) scale(1)}}
  @keyframes notif{0%{opacity:0;transform:translateY(10px)}15%{opacity:1;transform:translateY(0)}85%{opacity:1}100%{opacity:0}}
  .fade-up{animation:fadeUp .3s ease both;}
  .slide-right{animation:slideRight .25s ease both;}
  .pop{animation:pop .2s ease both;}
  .notif-anim{animation:notif 2.5s ease forwards;}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
  .pulse{animation:pulse 1.5s infinite;}
`;

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const fmt = (n) => "$" + n.toLocaleString("es-AR");
const statusColor = (s) => ({ entregado: G.success, "en camino": G.blue, pendiente: G.warning, cancelado: G.red }[s] || G.muted);
const statusLabel = (s) => ({ entregado: "✓ Entregado", "en camino": "🚚 En camino", pendiente: "⏳ Pendiente", cancelado: "✕ Cancelado" }[s] || s);

// ─── COMPONENTS ──────────────────────────────────────────────────────────────
function Badge({ children, color = G.accent }) {
  return <span style={{ background: color + "22", color, border: `1px solid ${color}44`, borderRadius: 4, fontSize: 9, fontWeight: 700, padding: "2px 7px", letterSpacing: .8 }}>{children}</span>;
}

function Input({ label, value, onChange, placeholder, type = "text", style = {} }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <p style={{ fontSize: 11, color: G.muted2, marginBottom: 5, letterSpacing: .5 }}>{label}</p>}
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: "100%", background: "#0d0d0d", border: `1px solid ${G.border2}`, borderRadius: 8, padding: "10px 14px", color: G.text, fontSize: 13, outline: "none", fontFamily: "'Syne'", ...style }} />
    </div>
  );
}

function Select({ label, value, onChange, options, style = {} }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <p style={{ fontSize: 11, color: G.muted2, marginBottom: 5, letterSpacing: .5 }}>{label}</p>}
      <select value={value} onChange={e => onChange(e.target.value)}
        style={{ width: "100%", background: "#0d0d0d", border: `1px solid ${G.border2}`, borderRadius: 8, padding: "10px 14px", color: G.text, fontSize: 13, outline: "none", cursor: "pointer", fontFamily: "'Syne'", ...style }}>
        {options.map(o => <option key={o.value || o} value={o.value || o}>{o.label || o}</option>)}
      </select>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("shop"); // shop | checkout | seller | admin
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [checkoutData, setCheckoutData] = useState({ name: "", email: "", phone: "", address: "", city: "", payment: "tarjeta", cardNum: "", cardName: "", cardExp: "", cardCvv: "" });
  const [notification, setNotification] = useState(null);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("Todos");
  const [sortBy, setSortBy] = useState("relevancia");
  const [sellerFilter, setSellerFilter] = useState("Todos");
  const [currentSeller, setCurrentSeller] = useState("s1");
  const [newProduct, setNewProduct] = useState({ name: "", brand: "", category: "Proteínas", price: "", originalPrice: "", desc: "", anmat: "", stock: "", image: "💊" });
  const [adminTab, setAdminTab] = useState("overview");
  const [orderFilter, setOrderFilter] = useState("todos");
  const [completedOrder, setCompletedOrder] = useState(null);

  const notify = (msg) => { setNotification(msg); setTimeout(() => setNotification(null), 2500); };

  const addToCart = (product) => {
    setCart(prev => {
      const e = prev.find(i => i.id === product.id);
      return e ? prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i) : [...prev, { ...product, qty: 1 }];
    });
    notify(`✓ ${product.name} agregado`);
  };
  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, delta) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const allSellers = ["Todos", ...Object.values(SELLERS).map(s => s.name)];
  const filtered = products.filter(p => p.active)
    .filter(p => catFilter === "Todos" || p.category === catFilter)
    .filter(p => sellerFilter === "Todos" || p.seller === sellerFilter)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sortBy === "precio-asc" ? a.price - b.price : sortBy === "precio-desc" ? b.price - a.price : sortBy === "rating" ? b.rating - a.rating : 0);

  const handleCheckout = () => {
    const orderId = "ORD-" + String(orders.length + 1).padStart(3, "0");
    const newOrder = {
      id: orderId, date: new Date().toISOString().split("T")[0],
      buyer: checkoutData.name, email: checkoutData.email,
      items: cart.map(i => ({ name: i.name, qty: i.qty, price: i.price })),
      total: cartTotal, status: "pendiente", sellerId: cart[0]?.sellerId || "s1",
    };
    setOrders(prev => [...prev, newOrder]);
    setCompletedOrder(newOrder);
    setCart([]);
    setCheckoutStep(1);
    setCheckoutData({ name: "", email: "", phone: "", address: "", city: "", payment: "tarjeta", cardNum: "", cardName: "", cardExp: "", cardCvv: "" });
    setView("success");
  };

  const addProduct = () => {
    if (!newProduct.name || !newProduct.price) return notify("Completá nombre y precio");
    const prod = { ...newProduct, id: Date.now(), price: +newProduct.price, originalPrice: +(newProduct.originalPrice || newProduct.price), stock: +(newProduct.stock || 0), rating: 5.0, reviews: 0, badge: "NUEVO", seller: SELLERS[currentSeller].name, sellerId: currentSeller, active: true };
    setProducts(prev => [...prev, prod]);
    setNewProduct({ name: "", brand: "", category: "Proteínas", price: "", originalPrice: "", desc: "", anmat: "", stock: "", image: "💊" });
    notify("✓ Producto publicado");
  };

  const toggleProduct = (id) => setProducts(prev => prev.map(p => p.id === id ? { ...p, active: !p.active } : p));
  const updateOrderStatus = (id, status) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const myCommission = totalRevenue * COMMISSION;
  const sellerOrders = orders.filter(o => o.sellerId === currentSeller);
  const sellerRevenue = sellerOrders.reduce((s, o) => s + o.total, 0);
  const sellerProducts = products.filter(p => p.sellerId === currentSeller);

  // ── NAV ──
  const Nav = () => (
    <header style={{ background: "#080808cc", backdropFilter: "blur(12px)", borderBottom: `1px solid ${G.border}`, position: "sticky", top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", gap: 16, height: 60 }}>
        <button onClick={() => setView("shop")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 20, color: G.accent, letterSpacing: -0.5 }}>SUPLI</span>
          <span style={{ fontFamily: "'DM Mono'", fontSize: 10, color: G.muted, letterSpacing: 2, marginTop: 2 }}>MARKET</span>
        </button>

        <div style={{ flex: 1, maxWidth: 380, position: "relative" }}>
          <span style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", fontSize: 12, color: G.muted }}>⌕</span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar suplementos..."
            style={{ width: "100%", background: "#0d0d0d", border: `1px solid ${G.border}`, borderRadius: 8, padding: "8px 12px 8px 30px", color: G.text, fontSize: 12, outline: "none", fontFamily: "'Syne'" }} />
        </div>

        <div style={{ flex: 1 }} />

        {["shop", "seller", "admin"].map(v => (
          <button key={v} className="nav-item" onClick={() => setView(v)}
            style={{ background: "none", border: "none", fontSize: 12, fontWeight: 600, color: view === v ? G.accent : G.muted, letterSpacing: .5, fontFamily: "'Syne'", padding: "6px 10px" }}>
            {{ shop: "🛍 TIENDA", seller: "🏪 VENDEDOR", admin: "📊 ADMIN" }[v]}
          </button>
        ))}

        <button onClick={() => setCartOpen(true)} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 8, padding: "7px 14px", color: G.text, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontFamily: "'Syne'", fontWeight: 600 }}>
          🛒
          {cartCount > 0 && <span style={{ background: G.accent, color: G.bg, borderRadius: 999, width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800 }}>{cartCount}</span>}
        </button>
      </div>
    </header>
  );

  // ── SHOP VIEW ──
  const ShopView = () => (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px 60px" }}>
      {/* Hero */}
      <div style={{ padding: "48px 0 32px", borderBottom: `1px solid ${G.border}`, marginBottom: 28 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontFamily: "'DM Mono'", fontSize: 10, color: G.accent, letterSpacing: 2 }}>AR · BUENOS AIRES</span>
          <span style={{ color: G.border, fontSize: 10 }}>—</span>
          <span style={{ fontFamily: "'DM Mono'", fontSize: 10, color: G.muted, letterSpacing: 1 }}>PRODUCTOS ANMAT VERIFICADOS</span>
        </div>
        <h1 style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 48, lineHeight: 1, letterSpacing: -1.5, marginBottom: 12 }}>
          TODO LO QUE<br /><span style={{ color: G.accent }}>TU CUERPO NECESITA.</span>
        </h1>
        <p style={{ color: G.muted2, fontSize: 14, maxWidth: 420 }}>El marketplace de suplementos más grande de Argentina. Vendedores verificados, productos registrados.</p>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 20, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {categories.map(cat => (
            <button key={cat} className="tab" onClick={() => setCatFilter(cat)}
              style={{ padding: "6px 14px", borderRadius: 999, fontSize: 11, fontWeight: 600, background: catFilter === cat ? G.accent : "transparent", color: catFilter === cat ? G.bg : G.muted, border: catFilter === cat ? "none" : `1px solid ${G.border}`, fontFamily: "'Syne'" }}>
              {cat}
            </button>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <select value={sellerFilter} onChange={e => setSellerFilter(e.target.value)} style={{ background: "#0d0d0d", border: `1px solid ${G.border}`, borderRadius: 8, padding: "6px 10px", color: G.muted2, fontSize: 11, outline: "none", cursor: "pointer", fontFamily: "'Syne'" }}>
          {allSellers.map(s => <option key={s}>{s}</option>)}
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ background: "#0d0d0d", border: `1px solid ${G.border}`, borderRadius: 8, padding: "6px 10px", color: G.muted2, fontSize: 11, outline: "none", cursor: "pointer", fontFamily: "'Syne'" }}>
          {[["relevancia", "Relevancia"], ["precio-asc", "Menor precio"], ["precio-desc", "Mayor precio"], ["rating", "Mejor rating"]].map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <span style={{ fontFamily: "'DM Mono'", fontSize: 10, color: G.muted }}>{filtered.length} productos</span>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
        {filtered.map((p, i) => {
          const disc = p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : null;
          return (
            <div key={p.id} className="pc fade-up" onClick={() => setSelectedProduct(p)}
              style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 12, overflow: "hidden", animationDelay: `${i * 0.04}s` }}>
              <div style={{ background: "#0d0d0d", height: 130, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, position: "relative" }}>
                {p.image}
                {p.badge && <span style={{ position: "absolute", top: 8, left: 8, background: { "MÁS VENDIDO": G.accent, "OFERTA": G.red, "TOP RATED": G.gold, "NUEVO": G.blue }[p.badge] || G.accent, color: G.bg, fontSize: 8, fontWeight: 800, padding: "2px 7px", borderRadius: 3, letterSpacing: 1, fontFamily: "'DM Mono'" }}>{p.badge}</span>}
                {disc && <span style={{ position: "absolute", top: 8, right: 8, background: G.red, color: "#fff", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 3, fontFamily: "'DM Mono'" }}>-{disc}%</span>}
              </div>
              <div style={{ padding: 14 }}>
                <p style={{ fontFamily: "'DM Mono'", fontSize: 9, color: G.accent, letterSpacing: 1, marginBottom: 4 }}>{p.brand} · {p.category}</p>
                <h3 style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 14, marginBottom: 3, lineHeight: 1.25 }}>{p.name}</h3>
                <p style={{ fontSize: 10, color: G.muted, marginBottom: 8 }}>{p.seller}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 10 }}>
                  <span style={{ color: G.gold, fontSize: 10 }}>{"★".repeat(Math.round(p.rating))}</span>
                  <span style={{ fontFamily: "'DM Mono'", fontSize: 9, color: G.muted }}>{p.rating} ({p.reviews})</span>
                </div>
                <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
                  <div>
                    {disc && <p style={{ fontSize: 10, color: G.muted, textDecoration: "line-through", fontFamily: "'DM Mono'" }}>{fmt(p.originalPrice)}</p>}
                    <p style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 18 }}>{fmt(p.price)}</p>
                  </div>
                  <button className="btn-primary" onClick={e => { e.stopPropagation(); addToCart(p); }}
                    style={{ background: G.accent, color: G.bg, borderRadius: 7, padding: "7px 12px", fontSize: 11, fontWeight: 800, fontFamily: "'Syne'" }}>
                    + AGREGAR
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  // ── CART SIDEBAR ──
  const CartSidebar = () => (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex" }}>
      <div onClick={() => setCartOpen(false)} style={{ flex: 1, background: "rgba(0,0,0,.75)" }} />
      <div className="slide-right" style={{ width: 400, background: "#0a0a0a", borderLeft: `1px solid ${G.border}`, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px 24px", borderBottom: `1px solid ${G.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 18, letterSpacing: -0.5 }}>CARRITO {cartCount > 0 && <span style={{ color: G.accent }}>({cartCount})</span>}</span>
          <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", color: G.muted, cursor: "pointer", fontSize: 18 }}>✕</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "8px 24px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: G.muted }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>🛒</div>
              <p style={{ fontSize: 13 }}>Tu carrito está vacío</p>
            </div>
          ) : cart.map(item => (
            <div key={item.id} style={{ padding: "14px 0", borderBottom: `1px solid ${G.border}`, display: "flex", gap: 12 }}>
              <span style={{ fontSize: 32, minWidth: 40, textAlign: "center" }}>{item.image}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontFamily: "'Syne'", fontWeight: 600, fontSize: 13, marginBottom: 2 }}>{item.name}</p>
                <p style={{ fontFamily: "'DM Mono'", fontSize: 10, color: G.muted }}>{fmt(item.price)} c/u</p>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                  <button onClick={() => updateQty(item.id, -1)} style={{ background: G.border, border: "none", color: G.text, width: 22, height: 22, borderRadius: 4, cursor: "pointer", fontSize: 12 }}>−</button>
                  <span style={{ fontFamily: "'DM Mono'", fontSize: 12, minWidth: 16, textAlign: "center" }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)} style={{ background: G.border, border: "none", color: G.text, width: 22, height: 22, borderRadius: 4, cursor: "pointer", fontSize: 12 }}>+</button>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", justifyContent: "space-between" }}>
                <button onClick={() => removeFromCart(item.id)} style={{ background: "none", border: "none", color: G.muted, cursor: "pointer", fontSize: 14 }}>✕</button>
                <p style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 14, color: G.accent }}>{fmt(item.price * item.qty)}</p>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div style={{ padding: 24, borderTop: `1px solid ${G.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: G.muted }}>Subtotal</span>
              <span style={{ fontFamily: "'DM Mono'", fontSize: 12 }}>{fmt(cartTotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <span style={{ fontSize: 12, color: G.muted }}>Envío</span>
              <span style={{ fontFamily: "'DM Mono'", fontSize: 12, color: G.success }}>GRATIS</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, paddingTop: 12, borderTop: `1px solid ${G.border}` }}>
              <span style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 15 }}>Total</span>
              <span style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 22, color: G.accent }}>{fmt(cartTotal)}</span>
            </div>
            <button className="btn-primary" onClick={() => { setCartOpen(false); setView("checkout"); }}
              style={{ width: "100%", background: G.accent, color: G.bg, border: "none", borderRadius: 10, padding: 14, fontSize: 13, fontWeight: 800, fontFamily: "'Syne'", letterSpacing: .5 }}>
              FINALIZAR COMPRA →
            </button>
          </div>
        )}
      </div>
    </div>
  );

  // ── CHECKOUT VIEW ──
  const CheckoutView = () => {
    const steps = ["Datos", "Envío", "Pago", "Confirmar"];
    const canNext = () => {
      if (checkoutStep === 1) return checkoutData.name && checkoutData.email && checkoutData.phone;
      if (checkoutStep === 2) return checkoutData.address && checkoutData.city;
      if (checkoutStep === 3) return checkoutData.payment === "transferencia" || (checkoutData.cardNum.length >= 16 && checkoutData.cardName && checkoutData.cardExp && checkoutData.cardCvv);
      return true;
    };
    return (
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "40px 24px" }}>
        <button onClick={() => setView("shop")} style={{ background: "none", border: "none", color: G.muted, cursor: "pointer", fontSize: 12, marginBottom: 24, display: "flex", alignItems: "center", gap: 6, fontFamily: "'Syne'" }}>
          ← Volver a la tienda
        </button>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 28 }}>
          {/* Left */}
          <div>
            {/* Steps */}
            <div style={{ display: "flex", gap: 0, marginBottom: 32 }}>
              {steps.map((s, i) => (
                <div key={s} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: checkoutStep > i + 1 ? G.accent : checkoutStep === i + 1 ? G.accent : G.border, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: checkoutStep >= i + 1 ? G.bg : G.muted, fontFamily: "'DM Mono'" }}>
                      {checkoutStep > i + 1 ? "✓" : i + 1}
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 600, color: checkoutStep === i + 1 ? G.text : G.muted, fontFamily: "'Syne'" }}>{s}</span>
                  </div>
                  {i < steps.length - 1 && <div style={{ flex: 1, height: 1, background: checkoutStep > i + 1 ? G.accent : G.border, margin: "0 10px" }} />}
                </div>
              ))}
            </div>

            <div className="pop" style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 14, padding: 28 }}>
              {checkoutStep === 1 && (
                <div>
                  <h2 style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 20, marginBottom: 20 }}>Tus datos</h2>
                  <Input label="NOMBRE COMPLETO" value={checkoutData.name} onChange={v => setCheckoutData(p => ({ ...p, name: v }))} placeholder="Juan García" />
                  <Input label="EMAIL" type="email" value={checkoutData.email} onChange={v => setCheckoutData(p => ({ ...p, email: v }))} placeholder="juan@email.com" />
                  <Input label="TELÉFONO" value={checkoutData.phone} onChange={v => setCheckoutData(p => ({ ...p, phone: v }))} placeholder="+54 11 1234-5678" />
                </div>
              )}
              {checkoutStep === 2 && (
                <div>
                  <h2 style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 20, marginBottom: 20 }}>Dirección de envío</h2>
                  <Input label="DIRECCIÓN" value={checkoutData.address} onChange={v => setCheckoutData(p => ({ ...p, address: v }))} placeholder="Av. Corrientes 1234, Piso 3" />
                  <Input label="CIUDAD" value={checkoutData.city} onChange={v => setCheckoutData(p => ({ ...p, city: v }))} placeholder="Buenos Aires" />
                  <div style={{ background: "#0d0d0d", border: `1px solid ${G.border2}`, borderRadius: 8, padding: 14, marginTop: 8 }}>
                    <p style={{ fontSize: 11, color: G.success, fontWeight: 600 }}>🚚 Envío gratis a todo el país</p>
                    <p style={{ fontSize: 11, color: G.muted, marginTop: 4 }}>Entrega estimada: 3-5 días hábiles</p>
                  </div>
                </div>
              )}
              {checkoutStep === 3 && (
                <div>
                  <h2 style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 20, marginBottom: 20 }}>Método de pago</h2>
                  <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
                    {[["tarjeta", "💳 Tarjeta"], ["transferencia", "🏦 Transferencia"], ["mp", "🔵 Mercado Pago"]].map(([v, l]) => (
                      <button key={v} onClick={() => setCheckoutData(p => ({ ...p, payment: v }))}
                        style={{ flex: 1, padding: "10px 8px", borderRadius: 8, border: checkoutData.payment === v ? `2px solid ${G.accent}` : `1px solid ${G.border}`, background: checkoutData.payment === v ? G.accent + "11" : "transparent", color: checkoutData.payment === v ? G.accent : G.muted, fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "'Syne'" }}>
                        {l}
                      </button>
                    ))}
                  </div>
                  {checkoutData.payment === "tarjeta" && (
                    <div>
                      <Input label="NÚMERO DE TARJETA" value={checkoutData.cardNum} onChange={v => setCheckoutData(p => ({ ...p, cardNum: v.replace(/\D/g, "").slice(0, 16) }))} placeholder="4444 4444 4444 4444" />
                      <Input label="NOMBRE EN LA TARJETA" value={checkoutData.cardName} onChange={v => setCheckoutData(p => ({ ...p, cardName: v }))} placeholder="JUAN GARCIA" />
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                        <Input label="VENCIMIENTO" value={checkoutData.cardExp} onChange={v => setCheckoutData(p => ({ ...p, cardExp: v }))} placeholder="MM/AA" />
                        <Input label="CVV" value={checkoutData.cardCvv} onChange={v => setCheckoutData(p => ({ ...p, cardCvv: v.slice(0, 4) }))} placeholder="123" />
                      </div>
                    </div>
                  )}
                  {checkoutData.payment === "transferencia" && (
                    <div style={{ background: "#0d0d0d", border: `1px solid ${G.border2}`, borderRadius: 8, padding: 16 }}>
                      <p style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>Datos para transferir:</p>
                      <p style={{ fontFamily: "'DM Mono'", fontSize: 11, color: G.muted2, lineHeight: 1.8 }}>Banco: Galicia<br />CBU: 0070999230000012345678<br />Alias: SUPLIMARKET.AR<br />Titular: SupliMarket SA</p>
                    </div>
                  )}
                  {checkoutData.payment === "mp" && (
                    <div style={{ background: "#0d0d0d", border: `1px solid ${G.border2}`, borderRadius: 8, padding: 16, textAlign: "center" }}>
                      <p style={{ fontSize: 40, marginBottom: 8 }}>🔵</p>
                      <p style={{ fontSize: 13, fontWeight: 600 }}>Mercado Pago</p>
                      <p style={{ fontSize: 11, color: G.muted, marginTop: 4 }}>Al confirmar, serás redirigido a Mercado Pago para completar el pago de forma segura.</p>
                    </div>
                  )}
                </div>
              )}
              {checkoutStep === 4 && (
                <div>
                  <h2 style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 20, marginBottom: 20 }}>Confirmá tu pedido</h2>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
                    {[["Nombre", checkoutData.name], ["Email", checkoutData.email], ["Dirección", checkoutData.address], ["Ciudad", checkoutData.city], ["Pago", { tarjeta: "Tarjeta de crédito", transferencia: "Transferencia", mp: "Mercado Pago" }[checkoutData.payment]]].map(([k, v]) => (
                      <div key={k} style={{ background: "#0d0d0d", borderRadius: 8, padding: 12 }}>
                        <p style={{ fontSize: 10, color: G.muted, marginBottom: 3, fontFamily: "'DM Mono'", letterSpacing: 1 }}>{k.toUpperCase()}</p>
                        <p style={{ fontSize: 13, fontWeight: 600 }}>{v}</p>
                      </div>
                    ))}
                  </div>
                  <div style={{ background: G.accent + "11", border: `1px solid ${G.accent}33`, borderRadius: 8, padding: 14 }}>
                    <p style={{ fontSize: 12, color: G.accent, fontWeight: 600 }}>✓ Todo listo para confirmar tu compra</p>
                    <p style={{ fontSize: 11, color: G.muted, marginTop: 4 }}>Recibirás un email de confirmación con el seguimiento de tu pedido.</p>
                  </div>
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
                {checkoutStep > 1 && (
                  <button className="btn-ghost" onClick={() => setCheckoutStep(s => s - 1)}
                    style={{ background: "transparent", border: `1px solid ${G.border}`, borderRadius: 8, padding: "10px 20px", fontSize: 12, fontWeight: 600, color: G.muted, fontFamily: "'Syne'" }}>
                    ← Atrás
                  </button>
                )}
                <div style={{ flex: 1 }} />
                <button className="btn-primary" onClick={() => checkoutStep < 4 ? setCheckoutStep(s => s + 1) : handleCheckout()}
                  disabled={!canNext()}
                  style={{ background: canNext() ? G.accent : G.border, color: G.bg, border: "none", borderRadius: 8, padding: "10px 24px", fontSize: 12, fontWeight: 800, fontFamily: "'Syne'", opacity: canNext() ? 1 : 0.5 }}>
                  {checkoutStep === 4 ? "CONFIRMAR PEDIDO →" : "SIGUIENTE →"}
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 14, padding: 20, position: "sticky", top: 80 }}>
              <p style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 14, marginBottom: 16 }}>RESUMEN DEL PEDIDO</p>
              {cart.map(item => (
                <div key={item.id} style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "center" }}>
                  <span style={{ fontSize: 24 }}>{item.image}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.2 }}>{item.name}</p>
                    <p style={{ fontFamily: "'DM Mono'", fontSize: 10, color: G.muted }}>x{item.qty}</p>
                  </div>
                  <p style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 13 }}>{fmt(item.price * item.qty)}</p>
                </div>
              ))}
              <div style={{ borderTop: `1px solid ${G.border}`, paddingTop: 12, marginTop: 4 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 11, color: G.muted }}>Subtotal</span>
                  <span style={{ fontFamily: "'DM Mono'", fontSize: 11 }}>{fmt(cartTotal)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                  <span style={{ fontSize: 11, color: G.muted }}>Envío</span>
                  <span style={{ fontSize: 11, color: G.success, fontWeight: 600 }}>GRATIS</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "'Syne'", fontWeight: 700 }}>Total</span>
                  <span style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 20, color: G.accent }}>{fmt(cartTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ── SUCCESS VIEW ──
  const SuccessView = () => (
    <div style={{ maxWidth: 520, margin: "80px auto", padding: "0 24px", textAlign: "center" }} className="fade-up">
      <div style={{ fontSize: 72, marginBottom: 20 }}>🎉</div>
      <h2 style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 32, marginBottom: 8 }}>¡Pedido confirmado!</h2>
      <p style={{ color: G.muted2, marginBottom: 24 }}>Tu pedido <span style={{ fontFamily: "'DM Mono'", color: G.accent }}>{completedOrder?.id}</span> fue recibido correctamente.</p>
      <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 12, padding: 20, marginBottom: 24, textAlign: "left" }}>
        {completedOrder?.items.map((item, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: i < completedOrder.items.length - 1 ? `1px solid ${G.border}` : "none" }}>
            <span style={{ fontSize: 12 }}>{item.name} x{item.qty}</span>
            <span style={{ fontFamily: "'DM Mono'", fontSize: 12, color: G.accent }}>{fmt(item.price * item.qty)}</span>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 12, marginTop: 4 }}>
          <span style={{ fontFamily: "'Syne'", fontWeight: 700 }}>Total pagado</span>
          <span style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 18, color: G.accent }}>{fmt(completedOrder?.total || 0)}</span>
        </div>
      </div>
      <p style={{ fontSize: 12, color: G.muted, marginBottom: 24 }}>📧 Enviamos la confirmación a <strong>{completedOrder?.email}</strong></p>
      <button className="btn-primary" onClick={() => setView("shop")}
        style={{ background: G.accent, color: G.bg, border: "none", borderRadius: 10, padding: "13px 32px", fontSize: 13, fontWeight: 800, fontFamily: "'Syne'" }}>
        SEGUIR COMPRANDO →
      </button>
    </div>
  );

  // ── SELLER VIEW ──
  const SellerView = () => (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px 60px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <p style={{ fontFamily: "'DM Mono'", fontSize: 10, color: G.accent, letterSpacing: 2, marginBottom: 6 }}>PANEL DE VENDEDOR</p>
          <h1 style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 28 }}>{SELLERS[currentSeller].name}</h1>
          <p style={{ color: G.muted, fontSize: 12, marginTop: 4 }}>Miembro desde {SELLERS[currentSeller].joined}</p>
        </div>
        <Select value={currentSeller} onChange={setCurrentSeller} options={Object.entries(SELLERS).map(([k, v]) => ({ value: k, label: v.name }))} style={{ width: 200 }} />
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 28 }}>
        {[
          ["Ventas totales", sellerOrders.length, "📦"],
          ["Ingresos brutos", fmt(sellerRevenue), "💰"],
          ["Comisión plataforma (8%)", fmt(sellerRevenue * COMMISSION), "📊"],
          ["Ingreso neto", fmt(sellerRevenue * (1 - COMMISSION)), "✅"],
        ].map(([label, value, icon]) => (
          <div key={label} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 12, padding: 18 }}>
            <p style={{ fontSize: 16, marginBottom: 6 }}>{icon}</p>
            <p style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 20, color: G.accent, marginBottom: 4 }}>{value}</p>
            <p style={{ fontSize: 10, color: G.muted, letterSpacing: .3 }}>{label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Add product */}
        <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 14, padding: 24 }}>
          <p style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 15, marginBottom: 20 }}>➕ PUBLICAR PRODUCTO</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <Input label="NOMBRE" value={newProduct.name} onChange={v => setNewProduct(p => ({ ...p, name: v }))} placeholder="Whey Protein..." />
            <Input label="MARCA" value={newProduct.brand} onChange={v => setNewProduct(p => ({ ...p, brand: v }))} placeholder="NutriPro..." />
          </div>
          <Select label="CATEGORÍA" value={newProduct.category} onChange={v => setNewProduct(p => ({ ...p, category: v }))} options={categories.slice(1)} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            <Input label="PRECIO ($)" value={newProduct.price} onChange={v => setNewProduct(p => ({ ...p, price: v }))} placeholder="12500" type="number" />
            <Input label="PRECIO ORIGINAL" value={newProduct.originalPrice} onChange={v => setNewProduct(p => ({ ...p, originalPrice: v }))} placeholder="15000" type="number" />
            <Input label="STOCK" value={newProduct.stock} onChange={v => setNewProduct(p => ({ ...p, stock: v }))} placeholder="50" type="number" />
          </div>
          <Input label="REGISTRO ANMAT" value={newProduct.anmat} onChange={v => setNewProduct(p => ({ ...p, anmat: v }))} placeholder="RC-12345" />
          <div style={{ marginBottom: 14 }}>
            <p style={{ fontSize: 11, color: G.muted2, marginBottom: 5, letterSpacing: .5 }}>EMOJI / ÍCONO</p>
            <div style={{ display: "flex", gap: 8 }}>
              {["💊", "🥛", "🔥", "⚡", "🐟", "☀️", "🍫", "💪", "🌾", "🧪"].map(e => (
                <button key={e} onClick={() => setNewProduct(p => ({ ...p, image: e }))}
                  style={{ background: newProduct.image === e ? G.accent + "33" : "#0d0d0d", border: newProduct.image === e ? `2px solid ${G.accent}` : `1px solid ${G.border}`, borderRadius: 6, padding: "6px 8px", fontSize: 18, cursor: "pointer" }}>
                  {e}
                </button>
              ))}
            </div>
          </div>
          <textarea value={newProduct.desc} onChange={e => setNewProduct(p => ({ ...p, desc: e.target.value }))} placeholder="Descripción del producto..."
            style={{ width: "100%", background: "#0d0d0d", border: `1px solid ${G.border2}`, borderRadius: 8, padding: 12, color: G.text, fontSize: 12, outline: "none", fontFamily: "'Syne'", resize: "vertical", minHeight: 72, marginBottom: 14 }} />
          <button className="btn-primary" onClick={addProduct}
            style={{ width: "100%", background: G.accent, color: G.bg, border: "none", borderRadius: 10, padding: 13, fontSize: 12, fontWeight: 800, fontFamily: "'Syne'" }}>
            PUBLICAR PRODUCTO →
          </button>
        </div>

        {/* My products */}
        <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 14, padding: 24 }}>
          <p style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 15, marginBottom: 16 }}>MIS PRODUCTOS ({sellerProducts.length})</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 460, overflowY: "auto" }}>
            {sellerProducts.map(p => (
              <div key={p.id} className="row-hover" style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 8px", borderRadius: 8 }}>
                <span style={{ fontSize: 28 }}>{p.image}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</p>
                  <div style={{ display: "flex", gap: 8, marginTop: 3 }}>
                    <span style={{ fontFamily: "'DM Mono'", fontSize: 10, color: G.accent }}>{fmt(p.price)}</span>
                    <span style={{ fontSize: 10, color: G.muted }}>Stock: {p.stock}</span>
                  </div>
                </div>
                <button onClick={() => toggleProduct(p.id)}
                  style={{ background: p.active ? G.success + "22" : G.red + "22", border: `1px solid ${p.active ? G.success : G.red}44`, borderRadius: 6, padding: "4px 10px", color: p.active ? G.success : G.red, fontSize: 10, fontWeight: 700, cursor: "pointer", fontFamily: "'Syne'" }}>
                  {p.active ? "ACTIVO" : "PAUSADO"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Seller orders */}
      <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 14, padding: 24, marginTop: 20 }}>
        <p style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 15, marginBottom: 16 }}>MIS ÓRDENES</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {sellerOrders.length === 0 ? <p style={{ fontSize: 12, color: G.muted }}>Sin órdenes aún.</p> :
            sellerOrders.map(o => (
              <div key={o.id} className="row-hover" style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 8px", borderBottom: `1px solid ${G.border}` }}>
                <span style={{ fontFamily: "'DM Mono'", fontSize: 11, color: G.accent, minWidth: 80 }}>{o.id}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 12, fontWeight: 600 }}>{o.buyer}</p>
                  <p style={{ fontSize: 10, color: G.muted }}>{o.items.map(i => i.name).join(", ")}</p>
                </div>
                <span style={{ fontFamily: "'DM Mono'", fontSize: 12 }}>{fmt(o.total)}</span>
                <Badge color={statusColor(o.status)}>{statusLabel(o.status)}</Badge>
                <select value={o.status} onChange={e => updateOrderStatus(o.id, e.target.value)}
                  style={{ background: "#0d0d0d", border: `1px solid ${G.border}`, borderRadius: 6, padding: "4px 8px", color: G.muted2, fontSize: 10, outline: "none", cursor: "pointer", fontFamily: "'Syne'" }}>
                  {["pendiente", "en camino", "entregado", "cancelado"].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            ))}
        </div>
      </div>
    </div>
  );

  // ── ADMIN VIEW ──
  const AdminView = () => {
    const tabs = [["overview", "📊 Overview"], ["orders", "📦 Órdenes"], ["sellers", "🏪 Vendedores"], ["products", "🛒 Productos"]];
    const filteredOrders = orderFilter === "todos" ? orders : orders.filter(o => o.status === orderFilter);

    return (
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px 60px" }}>
        <div style={{ marginBottom: 28 }}>
          <p style={{ fontFamily: "'DM Mono'", fontSize: 10, color: G.accent, letterSpacing: 2, marginBottom: 6 }}>PANEL DE ADMINISTRACIÓN</p>
          <h1 style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 28 }}>SupliMarket HQ</h1>
        </div>

        {/* Admin tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 24, borderBottom: `1px solid ${G.border}`, paddingBottom: 0 }}>
          {tabs.map(([v, l]) => (
            <button key={v} className="tab" onClick={() => setAdminTab(v)}
              style={{ padding: "8px 16px", background: "none", color: adminTab === v ? G.accent : G.muted, fontSize: 11, fontWeight: 700, fontFamily: "'Syne'", borderBottom: adminTab === v ? `2px solid ${G.accent}` : "2px solid transparent", marginBottom: -1 }}>
              {l}
            </button>
          ))}
        </div>

        {adminTab === "overview" && (
          <div className="fade-up">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
              {[
                ["Ingresos Totales", fmt(totalRevenue), "💰", G.accent],
                ["Comisión SupliMarket (8%)", fmt(myCommission), "📈", G.success],
                ["Órdenes totales", orders.length, "📦", G.blue],
                ["Productos activos", products.filter(p => p.active).length, "🛒", G.gold],
              ].map(([label, value, icon, color]) => (
                <div key={label} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 12, padding: 20 }}>
                  <p style={{ fontSize: 20, marginBottom: 8 }}>{icon}</p>
                  <p style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 24, color, marginBottom: 4 }}>{value}</p>
                  <p style={{ fontSize: 10, color: G.muted }}>{label}</p>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 14, padding: 20 }}>
                <p style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 13, marginBottom: 16 }}>ÚLTIMAS ÓRDENES</p>
                {orders.slice(-4).reverse().map(o => (
                  <div key={o.id} className="row-hover" style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 6px", borderBottom: `1px solid ${G.border}` }}>
                    <span style={{ fontFamily: "'DM Mono'", fontSize: 10, color: G.accent }}>{o.id}</span>
                    <span style={{ flex: 1, fontSize: 12, fontWeight: 500 }}>{o.buyer}</span>
                    <span style={{ fontFamily: "'DM Mono'", fontSize: 11 }}>{fmt(o.total)}</span>
                    <Badge color={statusColor(o.status)}>{statusLabel(o.status)}</Badge>
                  </div>
                ))}
              </div>
              <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 14, padding: 20 }}>
                <p style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 13, marginBottom: 16 }}>RENDIMIENTO POR VENDEDOR</p>
                {Object.entries(SELLERS).map(([id, s]) => {
                  const rev = orders.filter(o => o.sellerId === id).reduce((sum, o) => sum + o.total, 0);
                  const pct = totalRevenue > 0 ? Math.round((rev / totalRevenue) * 100) : 0;
                  return (
                    <div key={id} style={{ marginBottom: 14 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                        <span style={{ fontSize: 12 }}>{s.name}</span>
                        <span style={{ fontFamily: "'DM Mono'", fontSize: 11, color: G.accent }}>{fmt(rev)}</span>
                      </div>
                      <div style={{ background: G.border, borderRadius: 999, height: 4 }}>
                        <div style={{ width: `${pct}%`, height: "100%", background: G.accent, borderRadius: 999, transition: "width .5s" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {adminTab === "orders" && (
          <div className="fade-up">
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              {["todos", "pendiente", "en camino", "entregado", "cancelado"].map(s => (
                <button key={s} className="tab" onClick={() => setOrderFilter(s)}
                  style={{ padding: "6px 14px", borderRadius: 999, background: orderFilter === s ? G.accent : "transparent", color: orderFilter === s ? G.bg : G.muted, border: orderFilter === s ? "none" : `1px solid ${G.border}`, fontSize: 10, fontWeight: 700, fontFamily: "'Syne'" }}>
                  {s.toUpperCase()}
                </button>
              ))}
            </div>
            <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 14, overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "100px 1fr 120px 140px 120px 120px", gap: 0, padding: "10px 20px", borderBottom: `1px solid ${G.border2}` }}>
                {["ID", "COMPRADOR / PRODUCTOS", "TOTAL", "VENDEDOR", "ESTADO", "ACCIÓN"].map(h => (
                  <p key={h} style={{ fontFamily: "'DM Mono'", fontSize: 9, color: G.muted, letterSpacing: 1 }}>{h}</p>
                ))}
              </div>
              {filteredOrders.map(o => (
                <div key={o.id} className="row-hover" style={{ display: "grid", gridTemplateColumns: "100px 1fr 120px 140px 120px 120px", gap: 0, padding: "14px 20px", borderBottom: `1px solid ${G.border}`, alignItems: "center" }}>
                  <span style={{ fontFamily: "'DM Mono'", fontSize: 11, color: G.accent }}>{o.id}</span>
                  <div>
                    <p style={{ fontSize: 12, fontWeight: 600 }}>{o.buyer}</p>
                    <p style={{ fontSize: 10, color: G.muted }}>{o.items.map(i => `${i.name} x${i.qty}`).join(", ")}</p>
                  </div>
                  <span style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 13 }}>{fmt(o.total)}</span>
                  <span style={{ fontSize: 11, color: G.muted2 }}>{SELLERS[o.sellerId]?.name}</span>
                  <Badge color={statusColor(o.status)}>{statusLabel(o.status)}</Badge>
                  <select value={o.status} onChange={e => updateOrderStatus(o.id, e.target.value)}
                    style={{ background: "#0d0d0d", border: `1px solid ${G.border}`, borderRadius: 6, padding: "4px 8px", color: G.muted2, fontSize: 10, outline: "none", cursor: "pointer", fontFamily: "'Syne'" }}>
                    {["pendiente", "en camino", "entregado", "cancelado"].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}

        {adminTab === "sellers" && (
          <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
            {Object.entries(SELLERS).map(([id, s]) => {
              const rev = orders.filter(o => o.sellerId === id).reduce((sum, o) => sum + o.total, 0);
              const prods = products.filter(p => p.sellerId === id);
              return (
                <div key={id} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 14, padding: 22 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                    <div>
                      <p style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{s.name}</p>
                      <p style={{ fontSize: 11, color: G.muted }}>{s.email}</p>
                    </div>
                    <Badge color={G.success}>VERIFICADO</Badge>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                    {[["Ventas", orders.filter(o => o.sellerId === id).length], ["Productos", prods.length], ["Rating", s.rating + "⭐"]].map(([l, v]) => (
                      <div key={l} style={{ background: "#0d0d0d", borderRadius: 8, padding: "10px 12px" }}>
                        <p style={{ fontFamily: "'Syne'", fontWeight: 700, fontSize: 16, color: G.accent }}>{v}</p>
                        <p style={{ fontSize: 10, color: G.muted }}>{l}</p>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, paddingTop: 14, borderTop: `1px solid ${G.border}` }}>
                    <span style={{ fontSize: 11, color: G.muted }}>Ingresos brutos</span>
                    <span style={{ fontFamily: "'Syne'", fontWeight: 700, color: G.accent }}>{fmt(rev)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                    <span style={{ fontSize: 11, color: G.muted }}>Comisión plataforma</span>
                    <span style={{ fontFamily: "'DM Mono'", fontSize: 11, color: G.red }}>- {fmt(rev * COMMISSION)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                    <span style={{ fontSize: 11, color: G.muted }}>Neto a pagar</span>
                    <span style={{ fontFamily: "'Syne'", fontWeight: 700, color: G.success }}>{fmt(rev * (1 - COMMISSION))}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {adminTab === "products" && (
          <div className="fade-up">
            <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 14, overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "40px 1fr 100px 100px 80px 80px 100px", padding: "10px 20px", borderBottom: `1px solid ${G.border2}` }}>
                {["", "PRODUCTO", "PRECIO", "MARCA", "STOCK", "RATING", "ESTADO"].map(h => (
                  <p key={h} style={{ fontFamily: "'DM Mono'", fontSize: 9, color: G.muted, letterSpacing: 1 }}>{h}</p>
                ))}
              </div>
              {products.map(p => (
                <div key={p.id} className="row-hover" style={{ display: "grid", gridTemplateColumns: "40px 1fr 100px 100px 80px 80px 100px", padding: "12px 20px", borderBottom: `1px solid ${G.border}`, alignItems: "center" }}>
                  <span style={{ fontSize: 24 }}>{p.image}</span>
                  <div>
                    <p style={{ fontSize: 12, fontWeight: 600 }}>{p.name}</p>
                    <p style={{ fontSize: 10, color: G.muted }}>{p.seller}</p>
                  </div>
                  <span style={{ fontFamily: "'DM Mono'", fontSize: 12, color: G.accent }}>{fmt(p.price)}</span>
                  <span style={{ fontSize: 11, color: G.muted2 }}>{p.brand}</span>
                  <span style={{ fontFamily: "'DM Mono'", fontSize: 11 }}>{p.stock}</span>
                  <span style={{ fontFamily: "'DM Mono'", fontSize: 11, color: G.gold }}>★{p.rating}</span>
                  <button onClick={() => toggleProduct(p.id)}
                    style={{ background: p.active ? G.success + "22" : G.red + "22", border: `1px solid ${p.active ? G.success : G.red}44`, borderRadius: 6, padding: "4px 10px", color: p.active ? G.success : G.red, fontSize: 9, fontWeight: 700, cursor: "pointer", fontFamily: "'Syne'" }}>
                    {p.active ? "ACTIVO" : "PAUSADO"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // ── PRODUCT MODAL ──
  const ProductModal = () => {
    if (!selectedProduct) return null;
    const p = selectedProduct;
    const disc = p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : null;
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={() => setSelectedProduct(null)}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.88)" }} />
        <div className="pop" onClick={e => e.stopPropagation()}
          style={{ background: "#0e0e0e", border: `1px solid ${G.border2}`, borderRadius: 16, maxWidth: 500, width: "100%", overflow: "hidden", position: "relative", zIndex: 1 }}>
          <div style={{ background: "#0a0a0a", height: 160, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80, position: "relative" }}>
            {p.image}
            {disc && <span style={{ position: "absolute", top: 12, right: 12, background: G.red, color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 4, fontFamily: "'DM Mono'" }}>-{disc}%</span>}
          </div>
          <div style={{ padding: 26 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
              <Badge>{p.category}</Badge>
              <Badge color={G.blue}>ANMAT {p.anmat}</Badge>
            </div>
            <h2 style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 22, marginBottom: 6 }}>{p.name}</h2>
            <p style={{ fontSize: 13, color: G.muted2, marginBottom: 14, lineHeight: 1.65 }}>{p.desc}</p>
            <div style={{ display: "flex", gap: 16, fontSize: 11, color: G.muted, marginBottom: 18 }}>
              <span>⭐ {p.rating} ({p.reviews} reseñas)</span>
              <span>📦 Stock: {p.stock}</span>
              <span>🏪 {p.seller}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                {disc && <p style={{ fontFamily: "'DM Mono'", fontSize: 11, color: G.muted, textDecoration: "line-through" }}>{fmt(p.originalPrice)}</p>}
                <p style={{ fontFamily: "'Syne'", fontWeight: 800, fontSize: 28, color: G.accent }}>{fmt(p.price)}</p>
              </div>
              <button className="btn-primary" onClick={() => { addToCart(p); setSelectedProduct(null); }}
                style={{ background: G.accent, color: G.bg, border: "none", borderRadius: 10, padding: "13px 24px", fontSize: 12, fontWeight: 800, fontFamily: "'Syne'" }}>
                AGREGAR AL CARRITO →
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ── RENDER ──
  return (
    <div style={{ fontFamily: "'Syne', sans-serif", background: G.bg, minHeight: "100vh", color: G.text }}>
      <style>{css}</style>
      <Nav />
      {view === "shop" && <ShopView />}
      {view === "checkout" && <CheckoutView />}
      {view === "success" && <SuccessView />}
      {view === "seller" && <SellerView />}
      {view === "admin" && <AdminView />}
      {cartOpen && <CartSidebar />}
      {selectedProduct && <ProductModal />}
      {notification && (
        <div className="notif-anim" style={{ position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)", background: G.accent, color: G.bg, padding: "12px 22px", borderRadius: 10, fontSize: 12, fontWeight: 700, zIndex: 300, whiteSpace: "nowrap", fontFamily: "'Syne'" }}>
          {notification}
        </div>
      )}
    </div>
  );
}
