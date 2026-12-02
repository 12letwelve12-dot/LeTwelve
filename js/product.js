(() => {
const id=new URLSearchParams(location.search).get("id");
Promise.resolve(window.LETWELVE_PRODUCTS||[]).then(products=>{
const p=products.find(x=>x.id===id),root=document.getElementById("productDetail");if(!p){root.innerHTML='<h1>Producto no encontrado</h1><a href="shop.html">Volver a Shop All</a>';return;}
document.title=p.name+" — LeTwelve";
renderCrossSell(products,p);renderSetUpgrade(products,p);const im=document.getElementById("detailImage");im.src=p.image;im.alt=p.name;im.loading="eager";
const name=document.getElementById("detailName");name.textContent=p.name;name.dataset.es=p.name;name.dataset.en=({"Sudadera negra":"Black Hoodie","Pantalón negro":"Black Joggers","Sudadera camuflaje":"Camo Hoodie","Pantalón camuflaje":"Camo Joggers"}[p.name]||p.name);
document.getElementById("detailTag").textContent=p.tag+" / LETWELVE";
const price=document.getElementById("detailPrice");
if(p.kind==="set"&&p.old){
 const saving=p.old-p.price;
 price.classList.add("detail-price-sale");
 price.innerHTML='<span class="detail-price-main"><del>'+p.old+' €</del><strong>'+p.price+' €</strong><em class="detail-sale-badge">-5%</em></span><span class="detail-saving">AHORRAS '+saving+' € AL COMPRAR EL CONJUNTO</span>';
}else{
 price.classList.remove("detail-price-sale");
 price.textContent=p.price+" €";
}
const desc=document.getElementById("detailDescription");desc.textContent=p.desc;desc.dataset.es=p.desc;desc.dataset.en=({"Black Tracksuit":"Black LeTwelve tracksuit. A complete urban outfit designed for comfort and a distinctive identity.","Sudadera negra":"Black LeTwelve hoodie, designed to pair with the matching joggers or wear on its own.","Pantalón negro":"Black LeTwelve joggers. A comfortable and versatile piece to complete your urban outfit.","Camo Tracksuit":"Complete LeTwelve camo tracksuit. A distinctive urban look, designed to be worn together or separately.","Sudadera camuflaje":"LeTwelve camouflage hoodie, available to purchase separately.","Pantalón camuflaje":"LeTwelve camouflage joggers, available to purchase separately."}[p.name]||p.desc);
document.getElementById("detailNote").textContent=p.note||"Prenda disponible para comprar por separado.";document.dispatchEvent(new Event("letwelve-product-loaded"));
document.getElementById("detailAdd").onclick=()=>{let size=$("#detailSize").value,qty=Math.max(1,Math.min(10,+$("#detailQty").value||1)),msg=$("#detailMessage");if(!size){msg.textContent="Selecciona una talla antes de añadir el producto.";return;}if(!window.LetwelveCart){msg.textContent="No se ha podido iniciar el carrito. Recarga la página.";return;}window.LetwelveCart.add({id:p.id,name:p.name,size,price:p.price,image:p.image,sku:p.id+"-"+size,qty});msg.textContent="✓ Producto añadido al carrito.";};
}).catch(err=>{let m=document.getElementById("detailMessage");if(m)m.textContent="No se ha podido cargar el producto. Comprueba que products.json y assets están subidos junto a la web.";console.error(err);});
function renderSetUpgrade(products,current){
const old=document.getElementById("setUpgrade");if(old)old.remove();
if(current.kind==="set")return;
const set=products.find(item=>item.kind==="set"&&item.tag===current.tag);
if(!set)return;
const box=document.createElement("a");box.id="setUpgrade";box.className="set-upgrade";box.href="producto.html?id="+encodeURIComponent(set.id);
box.innerHTML='<span class="set-upgrade-copy"><strong>Conviértelo en un conjunto</strong><small>Completa tu look con las dos prendas a juego</small></span><span class="set-upgrade-action">VER CONJUNTO ↗</span>';
const info=document.querySelector(".product-detail-info");const note=document.getElementById("detailNote");
if(info&&note)note.insertAdjacentElement("afterend",box);
}
function renderCrossSell(products,current){
const section=document.getElementById("crossSell"),grid=document.getElementById("crossSellGrid");
if(!section||!grid)return;
const others=products.filter(item=>item.id!==current.id);
if(!others.length){section.hidden=true;return;}
grid.innerHTML=others.map(item=>'<a class="cross-sell-card" href="producto.html?id='+encodeURIComponent(item.id)+'"><div class="cross-sell-image"><img src="'+item.image+'" alt="'+item.name+'" loading="lazy"></div><div class="cross-sell-meta"><h3>'+item.name+'</h3><span>'+item.price+' €</span></div></a>').join("");
}
function $(s){return document.querySelector(s);}
})();