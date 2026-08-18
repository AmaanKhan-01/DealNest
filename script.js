// DealNest Affiliate Configuration
// Replace ONLY the values marked with YOUR_... with your real links.
const CONFIG = {
  whatsappChannel: "YOUR_WHATSAPP_CHANNEL_LINK",
  currency: "₹",
};

// Add/update deals here.
// link = your EarnKaro Profit Link for that product.
const products = [
  {
    id: 1,
    name: "Compact Foldable Umbrella",
    category: "Daily Appriance",
    tag: "Best Seller",
    price: 299,
    old: 1999,
    rating: "4.5",
   image: "/image/umbrella.jpg",
    desc: "Comfortable And Big size Umbrella ",
    link: "https://bitli.in/QzKxdoJ",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    category: "Tech",
    tag: "Trending",
    price: 1499,
    old: 2499,
    rating: "4.6",
    icon: "⌨️",
    desc: "A practical pick for students, developers and gamers.",
    link: "YOUR_EARNKARO_LINK_2",
  },
  {
    id: 3,
    name: "College Backpack",
    category: "Lifestyle",
    tag: "Popular",
    price: 799,
    old: 1299,
    rating: "4.4",
    icon: "🎒",
    desc: "Spacious everyday backpack for college, work and travel.",
    link: "YOUR_EARNKARO_LINK_3",
  },
  {
    id: 4,
    name: "Smart Watch",
    category: "Electronics",
    tag: "Hot Deal",
    price: 1299,
    old: 2999,
    rating: "4.3",
    icon: "⌚",
    desc: "A stylish everyday smartwatch with useful features.",
    link: "YOUR_EARNKARO_LINK_4",
  },
  {
    id: 5,
    name: "Study Lamp",
    category: "Home",
    tag: "Student Pick",
    price: 599,
    old: 999,
    rating: "4.5",
    icon: "💡",
    desc: "Compact desk lamp for study and work sessions.",
    link: "YOUR_EARNKARO_LINK_5",
  },
  {
    id: 6,
    name: "Wireless Mouse",
    category: "Tech",
    tag: "Value Pick",
    price: 499,
    old: 899,
    rating: "4.4",
    icon: "🖱️",
    desc: "Simple wireless mouse for laptop and desktop use.",
    link: "YOUR_EARNKARO_LINK_6",
  },
  {
    id: 7,
    name: "Sneakers",
    category: "Lifestyle",
    tag: "Trending",
    price: 1199,
    old: 1999,
    rating: "4.2",
    icon: "👟",
    desc: "Casual everyday sneakers with a clean look.",
    link: "YOUR_EARNKARO_LINK_7",
  },
  {
    id: 8,
    name: "Air Fryer",
    category: "Home",
    tag: "Popular",
    price: 2499,
    old: 3999,
    rating: "4.6",
    icon: "🍳",
    desc: "Useful kitchen appliance for quick everyday cooking.",
    link: "YOUR_EARNKARO_LINK_8",
  },
  {
    id: 9,
    name: "Power Bank",
    category: "Tech",
    tag: "Deal",
    price: 899,
    old: 1499,
    rating: "4.5",
    icon: "🔋",
    desc: "Portable charging companion for daily travel.",
    link: "YOUR_EARNKARO_LINK_9",
  },
];

const productsEl = document.getElementById("products");
const emptyEl = document.getElementById("empty");
const countEl = document.getElementById("count");
const searchEl = document.getElementById("search");
let activeCategory = "All";
let saved = JSON.parse(localStorage.getItem("dealnestSaved") || "[]");

function isConfigured(link) {
  return link && !link.startsWith("YOUR_");
}

function discountPercent(price, old) {
  if (!old || old <= price) return 0;
  return Math.round(((old - price) / old) * 100);
}

function render() {
  const q = searchEl.value.trim().toLowerCase();
  const filtered = products.filter((p) => {
    const matchesCategory =
      activeCategory === "All" ||
      p.category === activeCategory ||
      (activeCategory === "Trending" && p.tag === "Trending");
    const text = (
      p.name +
      " " +
      p.category +
      " " +
      p.tag +
      " " +
      p.desc
    ).toLowerCase();
    return matchesCategory && text.includes(q);
  });

  countEl.textContent = `${filtered.length} product${filtered.length !== 1 ? "s" : ""}`;
  productsEl.innerHTML = filtered
    .map((p) => {
      const discount = discountPercent(p.price, p.old);
      const configured = isConfigured(p.link);
      const dealHref = configured ? p.link : "#";
      return `
    <article class="product">
      <div class="product-img">
      <img class="product-image" src="${p.image}" alt="${p.name}">
        ${discount ? `<span class="discount">-${discount}%</span>` : ""}
        <button class="heart ${saved.includes(p.id) ? "saved" : ""}" onclick="toggleSave(${p.id})" aria-label="Save product">${saved.includes(p.id) ? "♥" : "♡"}</button>
      </div>
      <div class="product-body">
        <span class="tag">${p.tag}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="meta"><div class="price">${CONFIG.currency}${p.price.toLocaleString("en-IN")} <span class="old">${CONFIG.currency}${p.old.toLocaleString("en-IN")}</span></div><span class="rating">★ ${p.rating}</span></div>
        <div class="deal-btn">
          <a class="btn primary" href="${dealHref}" target="_blank" rel="nofollow sponsored noopener" onclick="return handleDealClick(event, ${p.id})">${configured ? "View Deal →" : "View Deal →"}</a>
        </div>
      </div>
    </article>`;
    })
    .join("");
  emptyEl.classList.toggle("hidden", filtered.length !== 0);
}

function handleDealClick(event, id) {
  const product = products.find((p) => p.id === id);
  if (!product || !isConfigured(product.link)) {
    event.preventDefault();
    alert(
      "Is product ke link field mein apna EarnKaro Profit Link add karein.",
    );
    return false;
  }
  return true;
}

function toggleSave(id) {
  saved = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
  localStorage.setItem("dealnestSaved", JSON.stringify(saved));
  render();
}

document.querySelectorAll(".cat").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".cat")
      .forEach((x) => x.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    render();
  });
});

searchEl.addEventListener("input", render);

["waTop", "waBottom"].forEach((id) => {
  const el = document.getElementById(id);
  const configured = isConfigured(CONFIG.whatsappChannel);
  el.href = configured ? CONFIG.whatsappChannel : "#";
  el.addEventListener("click", (e) => {
    if (!configured) {
      e.preventDefault();
      alert(
        "script.js ke CONFIG.whatsappChannel mein apna WhatsApp Channel link add karein.",
      );
    }
  });
});

render();
