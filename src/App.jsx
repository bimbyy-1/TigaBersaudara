
import { useState, useEffect } from "react";
import {
  ShoppingCart,
  Search,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  X,
  Store,
  ShoppingBag,
  Menu
} from "lucide-react";

const ADMIN_WA = "6281357000635";

const products = [
  {
    id: 1,
    name: "Beras Premium",
    category: "Beras",
    price: 72000,
    unit: "5 kg",
    image: "/images/beras.jpg"
  },
  {
    id: 2,
    name: "Minyak Goreng",
    category: "Minyak",
    price: 18000,
    unit: "2 liter",
    image: "/images/minyak-goreng.jpg"
  },
  {
    id: 3,
    name: "Gula Pasir",
    category: "Gula",
    price: 17000,
    unit: "1 kg",
    image: "/images/gula-pasir.jpg"
  },
  {
    id: 4,
    name: "Tepung Segitiga",
    category: "Tepung",
    price: 22000,
    unit: "renceng",
    image: "/images/tepung-segitiga.jpg"
  },
  {
    id: 5,
    name: "Kopi Bubuk",
    category: "Minuman",
    price: 14000,
    unit: "pcs",
    image: "/images/kopi-bubuk.jpg"
  },
  {
    id: 6,
    name: "Bumbu Instan",
    category: "Bumbu",
    price: 5000,
    unit: "per sachet",
    image: "/images/bumbu-instan.jpg"
  },
  {
    id: 7,
    name: "Mie Instan",
    category: "Makanan",
    price: 3500,
    unit: "pcs",
    image: "/images/mie-instan.jpg"
  }
];

const formatRupiah = (number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);

function App() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ttb-cart")) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [showCart, setShowCart] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("ttb-cart", JSON.stringify(cart));
  }, [cart]);

  const categories = [
    "Semua",
    "Beras",
    "Minyak",
    "Gula",
    "Perawatan",
    "Minuman",
    "Bumbu",
    "Makanan"
  ];

  const filteredProducts = products.filter((product) => {
    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "Semua" ||
      product.category === category;

    return matchSearch && matchCategory;
  });

  const totalItems = cart.reduce(
    (total, item) => total + item.qty,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const addToCart = (product) => {
    const existing = cart.find(
      (item) => item.id === product.id
    );

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id, amount) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty + amount }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const sendWhatsApp = (items) => {
    if (!items.length) return;

    const detail = items.map(
      (item, index) =>
        `${index + 1}. ${item.name}\n` +
        `   Jumlah: ${item.qty} ${item.unit}\n` +
        `   Harga: ${formatRupiah(item.price * item.qty)}`
    ).join("\n\n");

    const total = items.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );

    const message =
      `Halo Admin Tiga Bersaudara!\n\n` +
      `Saya ingin memesan produk berikut:\n\n` +
      `${detail}\n\n` +
      `Total Pesanan: ${formatRupiah(total)}\n\n` +
      `Mohon konfirmasi ketersediaan produk dan pembayaran. Terima kasih.`;

    const url =
      `https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <div className="topbar">
        Belanja kebutuhan sehari-hari lebih mudah bersama Tiga Bersaudara!
      </div>

      <header className="header">
        <div className="container navbar">

          <a href="#home" className="logo">
            <div className="logo-icon">
              <Store size={27} />
            </div>
            <div>
              <h2>Tiga Bersaudara</h2>
              <span>TOKO SEMBAKO</span>
            </div>
          </a>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu />
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Beranda</a>
            <a href="#produk" onClick={() => setMenuOpen(false)}>Produk</a>
            <a href="#tentang" onClick={() => setMenuOpen(false)}>Tentang Kami</a>
          </nav>

          <button
            className="cart-button"
            onClick={() => setShowCart(true)}
          >
            <ShoppingCart size={19} />
            Keranjang
            <span>{totalItems}</span>
          </button>

        </div>
      </header>

      <section className="hero" id="home">
        <div className="container hero-content">

          <div className="hero-text">
            <span className="badge">TOKO SEMBAKO PILIHAN KELUARGA</span>

            <h1>
              Kebutuhan Harian,
              <span> Lebih Mudah di Sini.</span>
            </h1>

            <p>
              Temukan berbagai kebutuhan rumah tangga
              dengan harga terjangkau. Belanja praktis
              dan pesan langsung melalui WhatsApp!
            </p>

            <a href="#produk" className="primary-button">
              Mulai Belanja →
            </a>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
              alt="Berbagai kebutuhan sembako"
            />
            <div className="floating-card">
              <ShoppingBag size={25} />
              <div>
                <strong>Belanja Praktis</strong>
                <small>Pesan dari rumah</small>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="features">
        <div className="container feature-grid">
          <div>
            <span>🛒</span>
            <div>
              <strong>Produk Lengkap</strong>
              <p>Kebutuhan sehari-hari</p>
            </div>
          </div>

          <div>
            <span>💬</span>
            <div>
              <strong>Pesan Mudah</strong>
              <p>Melalui WhatsApp admin</p>
            </div>
          </div>

          <div>
            <span>🏪</span>
            <div>
              <strong>Belanja Praktis</strong>
              <p>Tanpa proses rumit</p>
            </div>
          </div>
        </div>
      </section>

      <section className="products-section container" id="produk">

        <div className="section-heading">
          <div>
            <span className="section-label">PRODUK KAMI</span>
            <h2>Temukan Kebutuhanmu</h2>
            <p>Pilih produk favoritmu dan masukkan ke keranjang.</p>
          </div>

          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Cari produk..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "category active" : "category"}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>

              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentElement.classList.add("image-error");
                  }}
                />
                <span className="product-label">Produk Pilihan</span>
              </div>

              <div className="product-info">
                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <p className="product-unit">
                  Satuan: {product.unit}
                </p>

                <div className="product-price">
                  {formatRupiah(product.price)}
                </div>

                <div className="product-actions">
                  <button
                    className="add-button"
                    onClick={() => addToCart(product)}
                  >
                    <Plus size={17} />
                    Keranjang
                  </button>

                  <button
                    className="buy-button"
                    onClick={() =>
                      sendWhatsApp([
                        { ...product, qty: 1 }
                      ])
                    }
                  >
                    <MessageCircle size={17} />
                    Pesan
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="empty-search">
            Produk tidak ditemukan.
          </div>
        )}

      </section>

      <section className="contact-banner">
        <div className="container banner-content">
          <div>
            <span>ADA YANG INGIN DITANYAKAN?</span>
            <h2>Hubungi Admin Kami!</h2>
            <p>Kami siap membantu kebutuhan belanjamu.</p>
          </div>

          <a
            href={`https://wa.me/${ADMIN_WA}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={20} />
            Chat WhatsApp
          </a>
        </div>
      </section>

      <section className="about-section container" id="tentang">
        <div className="about-icon">🏪</div>
        <div>
          <span className="section-label">TENTANG KAMI</span>
          <h2>Tiga Bersaudara</h2>
          <p>
            Tiga Bersaudara adalah toko yang menyediakan
            berbagai kebutuhan sehari-hari, mulai dari
            bahan pokok hingga kebutuhan rumah tangga.
            Kami berkomitmen memberikan pengalaman
            belanja yang praktis dan mudah.
          </p>
        </div>
      </section>

      <footer>
        <div className="container footer-content">
          <h3>Tiga Bersaudara</h3>
          <p>© 2026 Tiga Bersaudara. All Rights Reserved.</p>
          <p>WhatsApp: 0813 5700 0635</p>
        </div>
      </footer>

      {/* KERANJANG BELANJA */}

      {showCart && (
        <div
          className="cart-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowCart(false);
            }
          }}
        >
          <div className="cart-panel">

            <div className="cart-header">
              <div>
                <h2>Keranjang Belanja</h2>
                <p>{totalItems} produk dipilih</p>
              </div>

              <button
                className="close-button"
                onClick={() => setShowCart(false)}
              >
                <X />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={60} />
                <h3>Keranjang Masih Kosong</h3>
                <p>Silakan pilih produk terlebih dahulu.</p>

                <button
                  className="primary-button"
                  onClick={() => {
                    setShowCart(false);
                    document.getElementById("produk").scrollIntoView({
                      behavior: "smooth"
                    });
                  }}
                >
                  Mulai Belanja
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>

                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <p>{formatRupiah(item.price)}</p>

                        <div className="quantity">
                          <button onClick={() => updateQty(item.id, -1)}>
                            <Minus size={14} />
                          </button>

                          <span>{item.qty}</span>

                          <button onClick={() => updateQty(item.id, 1)}>
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      <button
                        className="delete-button"
                        onClick={() => removeItem(item.id)}
                        title="Hapus produk"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>
                  ))}
                </div>

                <div className="cart-footer">
                  <div className="total-row">
                    <span>Total Pesanan</span>
                    <strong>{formatRupiah(totalPrice)}</strong>
                  </div>

                  <p className="cart-note">
                    Ongkos kirim dan stok akan dikonfirmasi admin.
                  </p>

                  <button
                    className="checkout-button"
                    onClick={() => sendWhatsApp(cart)}
                  >
                    <MessageCircle size={20} />
                    Pesan Sekarang
                  </button>

                  <button
                    className="clear-button"
                    onClick={() => setCart([])}
                  >
                    Kosongkan Keranjang
                  </button>
                </div>
              </>
            )}

          </div>
        </div>
      )}

    </>
  );
}

export default App;
