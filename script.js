
/* CONFIGURE SEU WHATSAPP AQUI */
const WHATSAPP = "5511999999999";

const products = [
 {
  id:1,
  name:"Fone Bluetooth Premium",
  cat:"Eletrônicos",
  price:189.90,
  old:249.90,
  off:"24% OFF",
  emoji:"🎧",
  ship:true
 },
 {
  id:2,
  name:"Smartwatch Urban",
  cat:"Eletrônicos",
  price:219,
  old:289,
  off:"24% OFF",
  emoji:"⌚",
  ship:true
 },
 {
  id:3,
  name:"Tênis Move Run",
  cat:"Esportes",
  price:249.90,
  old:329.90,
  off:"24% OFF",
  emoji:"👟",
  ship:false
 },
 {
  id:4,
  name:"Smartphone 128GB",
  cat:"Eletrônicos",
  price:1199,
  old:1399,
  off:"14% OFF",
  emoji:"📱",
  ship:true
 },
 {
  id:5,
  name:"Air Fryer Compact 4L",
  cat:"Casa",
  price:329,
  old:399,
  off:"18% OFF",
  emoji:"🍟",
  ship:true
 },
 {
  id:6,
  name:"Jaqueta Essential",
  cat:"Moda",
  price:159.90,
  old:219.90,
  off:"27% OFF",
  emoji:"🧥",
  ship:false
 },
 {
  id:7,
  name:"Kit Skin Care",
  cat:"Beleza",
  price:89.90,
  old:119.90,
  off:"25% OFF",
  emoji:"🧴",
  ship:true
 },
 {
  id:8,
  name:"Óculos Urban",
  cat:"Acessórios",
  price:79.90,
  old:109.90,
  off:"27% OFF",
  emoji:"🕶️",
  ship:true
 },
 {
  id:9,
  name:"Luminária Aura",
  cat:"Casa",
  price:99.90,
  old:139.90,
  off:"29% OFF",
  emoji:"💡",
  ship:false
 },
 {
  id:10,
  name:"Mochila Everyday",
  cat:"Acessórios",
  price:139.90,
  old:179.90,
  off:"22% OFF",
  emoji:"🎒",
  ship:true
 }
];

let cart = [];

const money = value =>
 value.toLocaleString("pt-BR", {
  style:"currency",
  currency:"BRL"
 });

const grid = document.getElementById("productGrid");

/* MOSTRAR PRODUTOS */
function render(list = products) {

 grid.innerHTML = list.length
 ? list.map(p => `

 <article class="product">

  <div class="visual">

   <span class="tag">${p.off}</span>

   <button class="wish"
    title="Favorito"
    onclick="this.textContent=this.textContent==='♡'?'♥':'♡'">
    ♡
   </button>

   <span class="emoji">${p.emoji}</span>

  </div>

  <div class="pinfo">

   <p class="pname">${p.name}</p>

   <div class="old">${money(p.old)}</div>

   <div class="price">
    ${money(p.price)}
    <span class="off">${p.off}</span>
   </div>

   <div class="install">
    ou em até 3x sem juros
   </div>

   ${p.ship
    ? '<span class="ship">✓ Frete grátis</span>'
    : '<span class="ship" style="background:#eef3ff;color:#3264b6">Oferta especial</span>'
   }

   <div class="rating">
    <b>★</b> 4,8 &nbsp; · &nbsp; ${p.cat}
   </div>

   <button class="add" onclick="add(${p.id})">
    Adicionar ao carrinho +
   </button>

  </div>

 </article>

 `).join("")
 : "<p>Nenhum produto encontrado. Tente outra busca.</p>";

}

/* ADICIONAR AO CARRINHO */
function add(id) {

 let product = products.find(p => p.id === id);

 let item = cart.find(p => p.id === id);

 if (item) {
  item.qty++;
 } else {
  cart.push({...product, qty:1});
 }

 renderCart();

}

/* ALTERAR QUANTIDADE */
function change(id, delta) {

 let item = cart.find(p => p.id === id);

 if (!item) return;

 item.qty += delta;

 cart = cart.filter(p => p.qty > 0);

 renderCart();

}

/* ATUALIZAR CARRINHO */
function renderCart() {

 document.getElementById("count").textContent =
 cart.reduce((sum,p) => sum + p.qty, 0);

 document.getElementById("cartTotal").textContent =
 money(cart.reduce((sum,p) => sum + p.price * p.qty, 0));

 document.getElementById("cartItems").innerHTML = cart.length

 ? cart.map(p => `

 <div class="cartrow">

  <div style="
   width:56px;
   height:56px;
   background:#f1f6ff;
   border-radius:9px;
   display:grid;
   place-items:center;
   font-size:27px">
   ${p.emoji}
  </div>

  <div>

   <strong>${p.name}</strong>

   <small>${money(p.price)} cada</small>

   <div class="qty">

    <button onclick="change(${p.id},-1)">−</button>

    ${p.qty}

    <button onclick="change(${p.id},1)">+</button>

   </div>

  </div>

  <b>${money(p.price * p.qty)}</b>

 </div>

 `).join("")

 : `
 <div class="empty">
  Seu carrinho está vazio.<br>
  Adicione seus achados favoritos!
 </div>
 `;

}

/* ABRIR CARRINHO */
function openCart() {

 document.getElementById("cartPanel").classList.add("open");

 document.getElementById("overlay").classList.add("show");

}

/* FECHAR CARRINHO */
function closeCart() {

 document.getElementById("cartPanel").classList.remove("open");

 document.getElementById("overlay").classList.remove("show");

}

/* FINALIZAR PEDIDO */
function checkout() {

 if (!cart.length) {
  alert("Seu carrinho está vazio.");
  return;
 }

 if (WHATSAPP === "5511999999999") {
  alert("Antes, configure seu WhatsApp no código.");
  return;
 }

 let message = "Olá! Quero fazer um pedido na eLoja:\n\n";

 cart.forEach(p => {
  message += `• ${p.name} x${p.qty} — ${money(p.price*p.qty)}\n`;
 });

 message += `\nTotal: ${money(
  cart.reduce((sum,p) => sum + p.price*p.qty, 0)
 )}`;

 window.open(
  "https://wa.me/" + WHATSAPP +
  "?text=" + encodeURIComponent(message),
  "_blank"
 );

}

/* FILTRAR CATEGORIAS */
document.getElementById("categoryList").addEventListener("click", e => {

 let button = e.target.closest("[data-cat]");

 if (!button) return;

 document.querySelectorAll(".cat").forEach(item => {
  item.classList.remove("active");
 });

 button.classList.add("active");

 let category = button.dataset.cat;

 document.getElementById("productsTitle").textContent =
 category === "Todos" ? "Achados da eLoja" : category;

 render(
  category === "Todos"
  ? products
  : products.filter(p => p.cat === category)
 );

});

/* PESQUISAR PRODUTOS */
document.getElementById("searchForm").addEventListener("submit", e => {

 e.preventDefault();

 let query = document
  .getElementById("searchInput")
  .value.toLowerCase()
  .trim();

 document.getElementById("productsTitle").textContent =
 query ? "Resultados da busca" : "Achados da eLoja";

 render(
  products.filter(p =>
   (p.name + " " + p.cat).toLowerCase().includes(query)
  )
 );

});

/* MOSTRAR TODOS */
document.getElementById("showAll").addEventListener("click", () => {

 document.getElementById("searchInput").value = "";

 document.querySelectorAll(".cat").forEach(item => {
  item.classList.toggle("active", item.dataset.cat === "Todos");
 });

 document.getElementById("productsTitle").textContent = "Achados da eLoja";

 render();

});

/* INICIAR SITE */
render();
renderCart();
