const WHATSAPP_LINK = "https://whatsapp.com/channel/0029VbBvnh81Hsq24EHhto2x";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    tag: "Best Seller",
    price: 999,
    old: 1999,
    rating: "4.5",
    icon: "🎧",
    desc: "Comfortable everyday headphones with a clean modern design.",
    link: "YOUR_AFFILIATE_LINK_1",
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
    link: "YOUR_AFFILIATE_LINK_2",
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
    link: "YOUR_AFFILIATE_LINK_3",
  },
  {
    id: 4,
    name: "Smart Watch",
    category: "Electronics",
    tag: "Hot Deal",
    price: 1299,
    old: 2999,
    rating: "4.3",
    Image: "⌚",
    desc: "A stylish everyday smartwatch with useful features.",
    link: "YOUR_AFFILIATE_LINK_4",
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
    link: "YOUR_AFFILIATE_LINK_5",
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
    link: "YOUR_AFFILIATE_LINK_6",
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
    link: "YOUR_AFFILIATE_LINK_7",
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
    link: "YOUR_AFFILIATE_LINK_8",
  },
  {
    id: 9,
    name: "Power Bank",
    category: "Trending",
    tag: "Deal",
    price: 899,
    old: 1499,
    rating: "4.5",
    icon: "🔋",
    desc: "Portable charging companion for daily travel.",
    link: "YOUR_AFFILIATE_LINK_9",
  },
];

const productsEl = document.getElementById("products");
const emptyEl = document.getElementById("empty");
const countEl = document.getElementById("count");
const searchEl = document.getElementById("search");
let activeCategory = "All";
let saved = JSON.parse(localStorage.getItem("dealnestSaved") || "[]");

function render() {
  const q = searchEl.value.trim().toLowerCase();
  const filtered = products.filter(
    (p) =>
      (activeCategory === "All" || p.category === activeCategory) &&
      (p.name + " " + p.category + " " + p.tag + " " + p.desc)
        .toLowerCase()
        .includes(q),
  );
  countEl.textContent = `${filtered.length} product${filtered.length !== 1 ? "s" : ""}`;
  productsEl.innerHTML = filtered
    .map(
      (p) => `
 <article class="product">
   <div class="product-img">
     ${p.icon}
     <button class="heart ${saved.includes(p.id) ? "saved" : ""}" onclick="toggleSave(${p.id})" aria-label="Save product">${saved.includes(p.id) ? "♥" : "♡"}</button>
   </div>
   <div class="product-body">
     <span class="tag">${p.tag}</span>
     <h3>${p.name}</h3>
     <p>${p.desc}</p>
     <div class="meta"><div class="price">₹${p.price.toLocaleString("en-IN")} <span class="old">₹${p.old.toLocaleString("en-IN")}</span></div><span class="rating">★ ${p.rating}</span></div>
     <div class="deal-btn"><a class="btn primary" href="${p.link}" target="_blank" rel="nofollow sponsored noopener">View Deal →</a></div>
   </div>
 </article>`,
    )
    .join("");
  emptyEl.classList.toggle("hidden", filtered.length !== 0);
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
  el.href =
    WHATSAPP_LINK === "YOUR_WHATSAPP_CHANNEL_LINK" ? "#" : WHATSAPP_LINK;
  el.addEventListener("click", (e) => {
    if (WHATSAPP_LINK === "YOUR_WHATSAPP_CHANNEL_LINK") {
      e.preventDefault();
      alert("script.js में अपना WhatsApp Channel link डालें।");
    }
  });
});
render();
