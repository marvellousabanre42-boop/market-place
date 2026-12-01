const products = [
 {id:1,name:"The Solstice Earrings",category:"Accessories",price:28500,shape:"✧",bg:"linear-gradient(145deg,#d9c8a9,#f0e7d8)",desc:"A golden finishing touch"},
 {id:2,name:"Sunday Ritual Candle",category:"Lifestyle",price:32000,shape:"◉",bg:"linear-gradient(145deg,#e4d7c2,#bca88b)",desc:"A softer kind of evening"},
 {id:3,name:"The Everyday Tote",category:"Style",price:45000,shape:"▱",bg:"linear-gradient(145deg,#b8a58c,#e8dfd0)",desc:"Room for all your plans"},
 {id:4,name:"Golden Hour Bracelet",category:"Accessories",price:38000,shape:"◎",bg:"linear-gradient(145deg,#c5a36d,#f1e2bd)",desc:"Delicate, never ordinary"},
 {id:5,name:"Still Life Diffuser",category:"Lifestyle",price:26500,shape:"♧",bg:"linear-gradient(145deg,#d5c9b6,#f1e9dc)",desc:"Bring calm into your space"},
 {id:6,name:"The Muse Scarf",category:"Style",price:35000,shape:"〰",bg:"linear-gradient(145deg,#c7b49c,#eee2d1)",desc:"A little art in every fold"},
 {id:7,name:"Aurelle Pendant",category:"Accessories",price:52000,shape:"◇",bg:"linear-gradient(145deg,#ad956f,#e8d4ac)",desc:"Your signature, in gold"},
 {id:8,name:"Sunday Journal",category:"Lifestyle",price:18000,shape:"▤",bg:"linear-gradient(145deg,#d8cbb8,#f5eee2)",desc:"Space for your next idea"}
];
let cart = JSON.parse(localStorage.getItem("aurelle-cart") || "[]");
let activeFilter = "All";
const money = n => "₦" + n.toLocaleString("en-NG");
const grid = document.getElementById("productGrid");
function renderProducts(){
 const term = document.getElementById("searchInput").value.toLowerCase();
 const shown = products.filter(p => (activeFilter==="All" || p.category===activeFilter) && (p.name.toLowerCase().includes(term)||p.category.toLowerCase().includes(term)));
 grid.innerHTML = shown.length ? shown.map((p,i)=>`<article class="product-card"><div class="product-image" style="background:${p.bg}"><span class="number">0${i+1} / AURELLE</span><span class="shape">${p.shape}</span><button class="add-btn" data-add="${p.id}">Add to bag +</button></div><div class="product-info"><small>${p.category}</small><h3>${p.name}</h3><p>${p.desc}</p><b>${money(p.price)}</b></div></article>`).join("") : '<div class="no-results">No pieces found. Try another search.</div>';
}
function saveCart(){localStorage.setItem("aurelle-cart",JSON.stringify(cart));renderCart()}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0), total=cart.reduce((s,x)=>s+x.price*x.qty,0);
 document.getElementById("cartCount").textContent=count;
 document.getElementById("drawerCount").textContent=`(${count})`;
 document.getElementById("subtotal").textContent=money(total);
 const area=document.getElementById("cartItems");
 area.innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><div class="cart-thumb">${x.shape}</div><div><h4>${x.name}</h4><small>${money(x.price)}</small><div class="qty"><button data-qty="${x.id}" data-change="-1">−</button><span>${x.qty}</span><button data-qty="${x.id}" data-change="1">+</button></div></div><b>${money(x.price*x.qty)}</b></div>`).join(""):'<p class="empty-cart">Your bag is waiting for something lovely.</p>';
}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
grid.addEventListener("click",e=>{const id=Number(e.target.dataset.add);if(!id)return;const p=products.find(x=>x.id===id), item=cart.find(x=>x.id===id);item?item.qty++:cart.push({...p,qty:1});saveCart();toast("Lovely choice — added to your bag.")});
document.getElementById("cartItems").addEventListener("click",e=>{const id=Number(e.target.dataset.qty);if(!id)return;const item=cart.find(x=>x.id===id);item.qty+=Number(e.target.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart()});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;renderProducts()}));
document.querySelectorAll("[data-filter-link]").forEach(a=>a.addEventListener("click",()=>{activeFilter=a.dataset.filterLink;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderProducts()}));
document.getElementById("searchInput").addEventListener("input",renderProducts);
const drawer=document.getElementById("cartDrawer"),overlay=document.getElementById("overlay");
function openCart(){drawer.classList.add("open");overlay.classList.add("show")}function closeCart(){drawer.classList.remove("open");overlay.classList.remove("show")}
document.getElementById("cartOpen").addEventListener("click",openCart);document.getElementById("cartClose").addEventListener("click",closeCart);overlay.addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",()=>{if(!cart.length){toast("Your bag is empty.");return}const lines=cart.map(x=>`${x.qty} x ${x.name} — ${money(x.price*x.qty)}`).join("\n");const total=cart.reduce((s,x)=>s+x.price*x.qty,0);const message=`Hello AURELLE, I'd like to place an order:\n${lines}\nTotal: ${money(total)}\n\nPlease share the next steps.`;const url="https://wa.me/?text="+encodeURIComponent(message);window.open(url,"_blank");});
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletterMessage").textContent="Thank you for joining our list.";e.target.reset()});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.getElementById("searchToggle").addEventListener("click",()=>{document.getElementById("shop").scrollIntoView({behavior:"smooth"});setTimeout(()=>document.getElementById("searchInput").focus(),500)});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
renderProducts();renderCart();
