const WHATSAPP = "556499946956";

const defaultProducts = [
  { id: 1, name: "Conjunto Safari Verde", category: "meninos", sizes: "1, 2, 3", soldOutSizes: "4", price: 89.90, status: "Novo", desc: "Conjunto infantil com camiseta verde e short estampado safari.", image: "assets/prod-menino-safari.png", images: ["assets/prod-menino-safari.png", "assets/prod-menino-laranja.png"] },
  { id: 2, name: "Conjunto Laranja Aventura", category: "meninos", sizes: "1, 2", soldOutSizes: "3, 4", price: 89.90, status: "Disponível", desc: "Conjunto infantil alegre com camiseta laranja e bermuda estampada.", image: "assets/prod-menino-laranja.png", images: ["assets/prod-menino-laranja.png", "assets/prod-menino-safari.png"] },
  { id: 3, name: "Vestido Bosque Encantado", category: "meninas", sizes: "1, 2, 3", soldOutSizes: "4", price: 99.90, status: "Novo", desc: "Vestido infantil rosa com estampa delicada de bosque.", image: "assets/prod-menina-vestido.png", images: ["assets/prod-menina-vestido.png", "assets/prod-menina-floral.png"] },
  { id: 4, name: "Conjunto Floral Bambi", category: "meninas", sizes: "1, 2", soldOutSizes: "3, 4", price: 89.90, status: "Disponível", desc: "Conjunto infantil floral com estampa fofa e acabamento confortável.", image: "assets/prod-menina-floral.png", images: ["assets/prod-menina-floral.png", "assets/prod-menina-vestido.png"] },
  { id: 5, name: "Vestido Floresta Rosa", category: "meninas", sizes: "", soldOutSizes: "1, 2, 3, 4", price: 99.90, status: "Esgotado", desc: "Vestido delicado com estampa de floresta e laço.", image: "assets/prod-menina-vestido.png", images: ["assets/prod-menina-vestido.png"] }
];

const defaultSiteSettings = {
  heroTitle: "Moda infantil delicada para momentos inesquecíveis.",
  heroText: "Peças escolhidas com carinho, conforto e qualidade para acompanhar os pequenos em cada fase da infância.",
  storyTitle: "Uma marca criada para vestir a infância com amor.",
  storyText1: "A Lilluê Kids nasceu de um sonho cheio de amor: vestir a infância com delicadeza, conforto e significado. Mais do que vender roupas, a marca foi criada para fazer parte de momentos especiais — aqueles dias simples, mas que ficam guardados na memória da família.",
  storyText2: "Cada peça é escolhida com carinho, pensando na liberdade da criança, no cuidado dos pais e na beleza de cada fase da infância. A Lilluê Kids acredita que infância combina com leveza, encanto e afeto, transformando o ato de vestir em uma experiência cheia de cuidado, amor e boas lembranças.",
  howTitle: "Loja 100% online",
  collectionsTitle: "Escolha por estilo",
  collectionsText: "Uma navegação simples para a cliente encontrar rápido o que procura.",
  catalogTitle: "Destaques da Lilluê Kids",
  catalogText: "Produtos de exemplo para apresentação. Depois o painel admin controla fotos, tamanhos, descrição e preço.",
  arrivalsTitle: "Peças recém-chegadas",
  arrivalsText: "Uma área pensada para destacar os lançamentos da semana e incentivar a cliente a voltar sempre.",
  sizesTitle: "Não sabe qual tamanho escolher?",
  sizesText: "Essa tabela ajuda a cliente na decisão. Depois podemos trocar pelas medidas oficiais da loja.",
  feedbackTitle: "Quem compra, se encanta",
  feedbackText: "Espaço para depoimentos, fotos de clientes e prints de elogios.",
  banner1Tag: "✨ Novidades da semana",
  banner1Title: "Peças delicadas para vestir momentos especiais.",
  banner1Text: "Confira os lançamentos da Lilluê Kids e monte sua sacola com carinho.",
  banner1Image: "assets/prod-menina-vestido.png",
  banner2Tag: "🎀 Coleção meninas",
  banner2Title: "Charme, conforto e delicadeza em cada detalhe.",
  banner2Text: "Vestidos e conjuntos selecionados para encantar.",
  banner2Image: "assets/prod-menina-floral.png",
  banner3Tag: "⭐ Coleção meninos",
  banner3Title: "Conforto para pequenos aventureiros.",
  banner3Text: "Peças leves e estilosas para acompanhar a infância.",
  banner3Image: "assets/prod-menino-laranja.png"
};


const defaultFeedbacks = [
  { id: 1, name: "Cliente Lilluê", stars: 5, status: "Aprovado", text: "Atendimento muito carinhoso e as peças são lindas!", image: "" },
  { id: 2, name: "Cliente Lilluê", stars: 5, status: "Aprovado", text: "Chegou tudo certinho, bem embalado e com muito capricho.", image: "" },
  { id: 3, name: "Cliente Lilluê", stars: 5, status: "Aprovado", text: "Amei a qualidade. Minha filha ficou uma princesa.", image: "" }
];

let currentFeedbackImage = "";

function getFeedbacks(){
  const saved = localStorage.getItem("lillue_feedbacks");
  if(!saved){
    localStorage.setItem("lillue_feedbacks", JSON.stringify(defaultFeedbacks));
    return defaultFeedbacks;
  }
  try { return JSON.parse(saved); } catch { return defaultFeedbacks; }
}

function setFeedbacks(feedbacks){
  localStorage.setItem("lillue_feedbacks", JSON.stringify(feedbacks));
}

function starsText(count){
  return "★".repeat(Number(count || 5));
}

function renderFeedbacks(){
  const grid = document.getElementById("feedbackGrid");
  if(!grid) return;

  const approved = getFeedbacks().filter(item => item.status === "Aprovado");

  grid.innerHTML = approved.length ? approved.map(item => `
    <article class="feedbackCard">
      ${item.image ? `<img src="${item.image}" alt="${item.name}">` : ""}
      <span>${starsText(item.stars)}</span>
      <p>“${item.text}”</p>
      <strong>${item.name}</strong>
    </article>
  `).join("") : `<div class="emptyState">Nenhum feedback aprovado ainda.</div>`;
}

function renderFeedbackAdmin(){
  const grid = document.getElementById("feedbackAdminGrid");
  if(!grid) return;

  const filter = document.getElementById("feedbackAdminFilter")?.value || "todos";
  const feedbacks = getFeedbacks();
  const filtered = filter === "todos" ? feedbacks : feedbacks.filter(item => item.status === filter);

  grid.innerHTML = filtered.length ? filtered.map(item => {
    const index = feedbacks.findIndex(f => f.id === item.id);
    return `
      <article class="feedbackAdminCard">
        <div class="feedbackAdminTop">
          ${item.image ? `<img src="${item.image}" alt="${item.name}">` : `<div class="feedbackNoImage">💬</div>`}
          <div>
            <span class="statusPill">${item.status}</span>
            <h3>${item.name}</h3>
            <small>${starsText(item.stars)}</small>
          </div>
        </div>
        <p>“${item.text}”</p>
        <div class="adminProductActions">
          <button class="actionBtn edit" onclick="loadFeedbackForEdit(${index})">Editar</button>
          <button class="actionBtn edit" onclick="toggleFeedbackStatus(${index})">${item.status === "Aprovado" ? "Ocultar" : "Aprovar"}</button>
          <button class="actionBtn delete" onclick="deleteFeedback(${index})">Excluir</button>
        </div>
      </article>
    `;
  }).join("") : `<div class="emptyState">Nenhum feedback encontrado.</div>`;
}

function clearFeedbackForm(){
  const form = document.getElementById("feedbackForm");
  if(!form) return;

  form.reset();
  document.getElementById("feedbackEditingIndex").value = "";
  document.getElementById("feedbackSaveBtn").textContent = "Salvar feedback";
  document.getElementById("feedbackCancelBtn").style.display = "none";
  currentFeedbackImage = "";
  const preview = document.getElementById("feedbackPreview");
  if(preview) preview.innerHTML = "Sem foto";
}

function loadFeedbackForEdit(index){
  const feedbacks = getFeedbacks();
  const item = feedbacks[index];
  if(!item) return;

  document.getElementById("feedbackEditingIndex").value = index;
  document.getElementById("feedbackName").value = item.name;
  document.getElementById("feedbackStars").value = item.stars;
  document.getElementById("feedbackStatus").value = item.status;
  document.getElementById("feedbackTextInput").value = item.text;
  document.getElementById("feedbackSaveBtn").textContent = "Salvar alterações";
  document.getElementById("feedbackCancelBtn").style.display = "inline-flex";

  currentFeedbackImage = item.image || "";
  const preview = document.getElementById("feedbackPreview");
  if(preview){
    preview.innerHTML = currentFeedbackImage
      ? `<div class="feedbackPreviewItem"><img src="${currentFeedbackImage}" alt="${item.name}"><button type="button" onclick="removeFeedbackImage()">×</button></div>`
      : "Sem foto";
  }

  document.getElementById("feedbacks-admin")?.scrollIntoView({behavior:"smooth", block:"start"});
}

function removeFeedbackImage(){
  currentFeedbackImage = "";
  const preview = document.getElementById("feedbackPreview");
  if(preview) preview.innerHTML = "Sem foto";
}

function deleteFeedback(index){
  const feedbacks = getFeedbacks();
  if(!feedbacks[index]) return;
  if(!confirm("Excluir este feedback?")) return;

  feedbacks.splice(index, 1);
  setFeedbacks(feedbacks);
  renderFeedbackAdmin();
  renderFeedbacks();
}

function toggleFeedbackStatus(index){
  const feedbacks = getFeedbacks();
  if(!feedbacks[index]) return;

  feedbacks[index].status = feedbacks[index].status === "Aprovado" ? "Pendente" : "Aprovado";
  setFeedbacks(feedbacks);
  renderFeedbackAdmin();
  renderFeedbacks();
}

function setupFeedbackAdmin(){
  const form = document.getElementById("feedbackForm");
  if(!form) return;

  const imageInput = document.getElementById("feedbackImageInput");
  const preview = document.getElementById("feedbackPreview");

  imageInput?.addEventListener("change", () => {
    const file = imageInput.files[0];
    if(!file) return;

    const reader = new FileReader();
    reader.onload = e => {
      currentFeedbackImage = e.target.result;
      if(preview){
        preview.innerHTML = `<div class="feedbackPreviewItem"><img src="${currentFeedbackImage}" alt="Prévia"><button type="button" onclick="removeFeedbackImage()">×</button></div>`;
      }
    };
    reader.readAsDataURL(file);
  });

  form.addEventListener("submit", e => {
    e.preventDefault();

    const feedbacks = getFeedbacks();
    const editingIndex = document.getElementById("feedbackEditingIndex").value;

    const feedback = {
      id: editingIndex !== "" ? feedbacks[Number(editingIndex)].id : Date.now(),
      name: document.getElementById("feedbackName").value,
      stars: Number(document.getElementById("feedbackStars").value),
      status: document.getElementById("feedbackStatus").value,
      text: document.getElementById("feedbackTextInput").value,
      image: currentFeedbackImage
    };

    if(editingIndex !== ""){
      feedbacks[Number(editingIndex)] = feedback;
      alert("Feedback atualizado com sucesso!");
    } else {
      feedbacks.unshift(feedback);
      alert("Feedback salvo com sucesso!");
    }

    setFeedbacks(feedbacks);
    clearFeedbackForm();
    renderFeedbackAdmin();
    renderFeedbacks();
  });

  document.getElementById("feedbackCancelBtn")?.addEventListener("click", clearFeedbackForm);
  document.getElementById("feedbackAdminFilter")?.addEventListener("change", renderFeedbackAdmin);

  document.getElementById("resetFeedbacksBtn")?.addEventListener("click", () => {
    if(confirm("Restaurar feedbacks de exemplo?")){
      setFeedbacks(defaultFeedbacks);
      clearFeedbackForm();
      renderFeedbackAdmin();
      renderFeedbacks();
    }
  });
}

let currentImagesData = [];
let currentImageData = "";
let selectedModalSize = "";
let selectedModalProductId = null;
let currentBanner = 0;

function money(value){
  return Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function normalize(text){
  return String(text || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function parseSizes(text){
  return String(text || "").split(",").map(s => s.trim()).filter(Boolean);
}

function getSiteSettings(){
  const saved = localStorage.getItem("lillue_site_settings");
  if(!saved){
    localStorage.setItem("lillue_site_settings", JSON.stringify(defaultSiteSettings));
    return defaultSiteSettings;
  }
  try { return { ...defaultSiteSettings, ...JSON.parse(saved) }; }
  catch { return defaultSiteSettings; }
}
function setSiteSettings(settings){
  localStorage.setItem("lillue_site_settings", JSON.stringify({ ...defaultSiteSettings, ...settings }));
}
function applySiteSettings(){
  const settings = getSiteSettings();
  document.querySelectorAll("[data-setting]").forEach(el => {
    const key = el.dataset.setting;
    if(settings[key] !== undefined) el.textContent = settings[key];
  });
}
function loadContentAdmin(){
  const settings = getSiteSettings();
  const map = {
    settingHeroTitle: "heroTitle", settingHeroText: "heroText",
    settingStoryTitle: "storyTitle", settingStoryText1: "storyText1", settingStoryText2: "storyText2",
    settingCollectionsTitle: "collectionsTitle", settingCollectionsText: "collectionsText",
    settingCatalogTitle: "catalogTitle", settingCatalogText: "catalogText",
    settingArrivalsTitle: "arrivalsTitle", settingArrivalsText: "arrivalsText",
    settingSizesTitle: "sizesTitle", settingSizesText: "sizesText",
    settingFeedbackTitle: "feedbackTitle", settingFeedbackText: "feedbackText",
    settingBanner1Tag: "banner1Tag", settingBanner1Title: "banner1Title", settingBanner1Text: "banner1Text",
    settingBanner2Tag: "banner2Tag", settingBanner2Title: "banner2Title", settingBanner2Text: "banner2Text",
    settingBanner3Tag: "banner3Tag", settingBanner3Title: "banner3Title", settingBanner3Text: "banner3Text"
  };
  Object.entries(map).forEach(([id, key]) => {
    const input = document.getElementById(id);
    if(input) input.value = settings[key] || "";
  });
  
}
function saveSettingsFromIds(ids){
  const settings = getSiteSettings();
  ids.forEach(([id, key]) => {
    const input = document.getElementById(id);
    if(input) settings[key] = input.value;
  });
  setSiteSettings(settings);
  applySiteSettings();
}

function getProducts(){
  const saved = localStorage.getItem("lillue_products");
  if(!saved){
    localStorage.setItem("lillue_products", JSON.stringify(defaultProducts));
    return defaultProducts;
  }
  try { 
    return JSON.parse(saved).map(p => ({ ...p, images: p.images || [p.image].filter(Boolean), soldOutSizes: p.soldOutSizes || "" })); 
  } catch { return defaultProducts; }
}
function setProducts(products){ localStorage.setItem("lillue_products", JSON.stringify(products)); }
function getCart(){ try { return JSON.parse(localStorage.getItem("lillue_cart") || "[]"); } catch { return []; } }
function setCart(cart){ localStorage.setItem("lillue_cart", JSON.stringify(cart)); }
function productTag(product){
  if(product.status === "Promoção") return "Promoção";
  if(product.status === "Novo") return "Novo";
  if(product.status === "Esgotado") return "Esgotado";
  return "Disponível";
}
function renderSizePreview(product){
  const available = parseSizes(product.sizes);
  const soldOut = parseSizes(product.soldOutSizes);
  const all = [...available.map(size => ({ size, sold: false })), ...soldOut.map(size => ({ size, sold: true }))];
  return all.length ? `<div class="sizes">${all.map(item => `<span class="${item.sold ? "sizeSold" : ""}">${item.size}${item.sold ? '<small>Esgotado</small>' : ""}</span>`).join("")}</div>` : "";
}
function productCard(product){
  const tag = productTag(product);
  const soldOutProduct = normalize(product.status) === "esgotado";
  const safeDesc = (product.desc || "Peça selecionada com carinho pela Lilluê Kids.").replace(/"/g, '&quot;');
  return `
    <article class="productCard" 
      data-id="${product.id}" data-category="${product.category}" data-status="${normalize(product.status)}"
      data-image="${product.image}" data-images='${JSON.stringify(product.images || [product.image]).replace(/'/g, "&apos;")}'
      data-name="${product.name}" data-desc="${safeDesc}" data-sizes="${product.sizes || ""}" 
      data-soldout="${product.soldOutSizes || ""}" data-price="${money(product.price)}" 
      data-pricevalue="${product.price}" data-catlabel="${product.category}" tabindex="0" role="button"
      aria-label="Abrir detalhes do produto ${product.name}">
      <div class="productImg">
        <span class="tag ${tag === "Promoção" ? "promo" : tag === "Esgotado" ? "sold" : ""}">${tag}</span>
        <img src="${product.image}" alt="${product.name}">
        <span class="zoomHint">Clique para ver detalhes</span>
      </div>
      <div class="cardBody">
        <span class="catLabel">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.desc || "Peça selecionada com carinho pela Lilluê Kids."}</p>
        ${renderSizePreview(product)}
        <div class="price">${money(product.price)}</div>
        <div class="cardActions">
          ${soldOutProduct
            ? `<button class="addCartBtn soldOutBtn" disabled>Esgotado</button>`
            : `<button class="addCartBtn" onclick="event.stopPropagation(); openProductModalFromCard(this.closest('.productCard'));">🛍️ Ver detalhes e escolher</button>`
          }
        </div>
      </div>
    </article>`;
}
function filterProducts(products, filter, search=""){
  const q = normalize(search);
  return products.filter(p => {
    const status = normalize(p.status), cat = normalize(p.category);
    const matchesSearch = !q || normalize(`${p.name} ${p.category} ${p.status} ${p.desc}`).includes(q);
    let matchesFilter = true;
    if(filter && filter !== "todos"){
      if(filter === "promocao") matchesFilter = status.includes("promocao");
      else if(filter === "novidade" || filter === "novo") matchesFilter = status.includes("novo");
      else if(filter === "esgotado") matchesFilter = status.includes("esgotado");
      else matchesFilter = cat === normalize(filter);
    }
    return matchesSearch && matchesFilter;
  });
}
function renderProducts(filter = "todos"){
  const container = document.getElementById("products");
  if(!container) return;
  const filtered = filterProducts(getProducts(), filter);
  container.innerHTML = filtered.map(productCard).join("") || `<div class="emptyState">Nenhum produto encontrado nessa categoria.</div>`;
  bindProductModal();
}
function addToCartById(id, chosenSize){
  const product = getProducts().find(p => Number(p.id) === Number(id));
  if(!product) return;
  if(normalize(product.status) === "esgotado"){ alert("Essa peça está esgotada no momento."); return; }
  if(!chosenSize){ alert("Selecione um tamanho disponível."); return; }
  const availableSizes = parseSizes(product.sizes);
  if(!availableSizes.includes(chosenSize)){ alert("Esse tamanho não está disponível."); return; }
  const cart = getCart();
  const existing = cart.find(item => Number(item.id) === Number(id) && item.selectedSize === chosenSize);
  if(existing) existing.qty += 1;
  else cart.push({ id: product.id, name: product.name, price: product.price, selectedSize: chosenSize, image: product.image, qty: 1 });
  setCart(cart); renderCart(); closeProductModal(); openCart();
}
function removeCartItem(id, size){
  setCart(getCart().filter(item => !(Number(item.id) === Number(id) && item.selectedSize === size)));
  renderCart();
}
function changeCartQty(id, size, delta){
  const cart = getCart();
  const item = cart.find(item => Number(item.id) === Number(id) && item.selectedSize === size);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) setCart(cart.filter(i => !(Number(i.id) === Number(id) && i.selectedSize === size)));
  else setCart(cart);
  renderCart();
}

function getCheckoutData(){
  return {
    name: (document.getElementById("clientName")?.value || "").trim(),
    city: (document.getElementById("clientCity")?.value || "").trim(),
    delivery: document.getElementById("deliveryType")?.value || "",
    address: (document.getElementById("clientAddress")?.value || "").trim(),
    payment: document.getElementById("paymentType")?.value || "Não informado",
    note: (document.getElementById("clientNote")?.value || "").trim()
  };
}

function validateCheckout(cart){
  const data = getCheckoutData();
  if(!cart.length) return { ok:false, message:"Adicione uma peça na sacola." };
  if(!data.name) return { ok:false, message:"Informe o nome do cliente." };
  if(!data.city) return { ok:false, message:"Informe a cidade." };
  if(!data.delivery) return { ok:false, message:"Selecione entrega ou retirada." };
  if(data.delivery === "Entrega" && !data.address) return { ok:false, message:"Informe o endereço para entrega." };
  return { ok:true, message:"Tudo certo para enviar." };
}

function updateAddressVisibility(){
  const delivery = document.getElementById("deliveryType")?.value || "";
  const addressField = document.getElementById("addressField");
  if(addressField){
    addressField.style.display = delivery === "Entrega" ? "block" : "none";
  }
}

function saveCheckoutData(){
  const data = getCheckoutData();
  localStorage.setItem("lillue_checkout", JSON.stringify(data));
}

function loadCheckoutData(){
  try{
    const data = JSON.parse(localStorage.getItem("lillue_checkout") || "{}");
    if(document.getElementById("clientName")) document.getElementById("clientName").value = data.name || "";
    if(document.getElementById("clientCity")) document.getElementById("clientCity").value = data.city || "";
    if(document.getElementById("deliveryType")) document.getElementById("deliveryType").value = data.delivery || "";
    if(document.getElementById("clientAddress")) document.getElementById("clientAddress").value = data.address || "";
    if(document.getElementById("paymentType")) document.getElementById("paymentType").value = data.payment || "Não informado";
    if(document.getElementById("clientNote")) document.getElementById("clientNote").value = data.note || "";
  } catch {}
  updateAddressVisibility();
}

function renderCart(){
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + Number(item.qty || 0), 0);
  const total = cart.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.qty || 0), 0);

  const countEl = document.getElementById("cartCount");
  if(countEl) countEl.textContent = count;

  const itemsEl = document.getElementById("cartItems");
  if(itemsEl){
    itemsEl.innerHTML = cart.length ? cart.map(item => `
      <div class="cartItem">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <strong>${item.name}</strong>
          <span>Tamanho: ${item.selectedSize}</span>
          <small>${money(item.price)}</small>
          <div class="qtyControl">
            <button onclick="changeCartQty(${item.id}, '${item.selectedSize}', -1)">−</button>
            <b>${item.qty}</b>
            <button onclick="changeCartQty(${item.id}, '${item.selectedSize}', 1)">+</button>
            <button class="removeCart" onclick="removeCartItem(${item.id}, '${item.selectedSize}')">Remover</button>
          </div>
        </div>
      </div>`).join("") : `<div class="emptyCart">Sua sacola está vazia.<br>Escolha uma peça no catálogo.</div>`;
  }

  const totalEl = document.getElementById("cartTotal");
  if(totalEl) totalEl.textContent = `Total: ${money(total)}`;

  updateAddressVisibility();
  saveCheckoutData();

  const data = getCheckoutData();
  const validation = validateCheckout(cart);
  const whatsapp = document.getElementById("sendCartWhatsapp");

  if(whatsapp){
    if(validation.ok){
      const lines = cart.map((item, i) => `${i+1}. ${item.qty}x ${item.name} - Tam: ${item.selectedSize} - ${money(item.price)}`);
      const addressLine = data.delivery === "Entrega" ? `🏠 Endereço: ${data.address}\n` : "";
      const noteLine = data.note ? data.note : "Sem observação";

      const message = encodeURIComponent(`Olá, Lilluê Kids! 💕

Vim pelo site e gostaria de finalizar este pedido:

${lines.join("\n")}

💰 Total aproximado: ${money(total)}

👤 Nome: ${data.name}
📍 Cidade: ${data.city}
🚚 Opção: ${data.delivery}
${addressLine}💳 Pagamento preferido: ${data.payment}
📝 Observação: ${noteLine}

Pode confirmar a disponibilidade dos tamanhos e me passar os próximos passos?`);

      whatsapp.href = `https://wa.me/${WHATSAPP}?text=${message}`;
      whatsapp.classList.remove("disabled");
      whatsapp.textContent = "Enviar sacola no WhatsApp";
      whatsapp.title = "";
    } else {
      whatsapp.href = "#";
      whatsapp.classList.add("disabled");
      whatsapp.textContent = validation.message;
      whatsapp.title = validation.message;
    }
  }
}

function openCart(){ document.getElementById("cartDrawer")?.classList.add("open"); document.getElementById("cartBackdrop")?.classList.add("open"); }
function closeCart(){ document.getElementById("cartDrawer")?.classList.remove("open"); document.getElementById("cartBackdrop")?.classList.remove("open"); }

function renderModalSizes(card){
  const available = parseSizes(card.dataset.sizes);
  const soldOut = parseSizes(card.dataset.soldout);
  const box = document.getElementById("productModalSizes");
  if(!box) return;
  const all = [...available.map(size => ({ size, sold: false })), ...soldOut.map(size => ({ size, sold: true }))];
  box.innerHTML = all.map(item => `<button class="modalSizeBtn ${item.sold ? "soldOut" : ""}" ${item.sold ? "disabled" : ""} data-size="${item.size}" type="button">${item.size}${item.sold ? "<small>Esgotado</small>" : ""}</button>`).join("");
  selectedModalSize = "";
  document.querySelectorAll(".modalSizeBtn:not(.soldOut)").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".modalSizeBtn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected"); selectedModalSize = btn.dataset.size; updateModalButtons();
    });
  });
}
function renderModalGallery(card){
  const img = document.getElementById("productModalImage");
  const thumbs = document.getElementById("productModalThumbs");
  if(!img || !thumbs) return;
  let images = [];
  try { images = JSON.parse(card.dataset.images || "[]"); } catch { images = []; }
  if(!images.length) images = [card.dataset.image];
  img.src = images[0];
  thumbs.innerHTML = images.map((src, i) => `<button class="${i === 0 ? "active" : ""}" type="button" data-src="${src}"><img src="${src}" alt="Foto ${i+1}"></button>`).join("");
  thumbs.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      thumbs.querySelectorAll("button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      img.src = btn.dataset.src;
    });
  });
}
function updateModalButtons(){
  const cartBtn = document.getElementById("productModalCartBtn");
  const whatsappBtn = document.getElementById("productModalWhatsapp");
  const product = getProducts().find(p => Number(p.id) === Number(selectedModalProductId));
  if(!product) return;
  const soldOutProduct = normalize(product.status) === "esgotado";
  if(cartBtn){
    cartBtn.disabled = soldOutProduct || !selectedModalSize;
    cartBtn.textContent = soldOutProduct ? "Esgotado" : (selectedModalSize ? `🛍️ Adicionar tam. ${selectedModalSize} à sacola` : "🛍️ Selecione um tamanho");
  }
  if(whatsappBtn) whatsappBtn.style.display = "none";
}
function openProductModalFromCard(card){
  const modal = document.getElementById("productModal");
  if(!modal || !card) return;
  selectedModalProductId = Number(card.dataset.id);
  const product = getProducts().find(p => Number(p.id) === Number(selectedModalProductId));
  if(!product) return;
  document.getElementById("productModalTitle").textContent = card.dataset.name || "Produto";
  document.getElementById("productModalCategory").textContent = `${card.dataset.catlabel || ""} • ${productTag(product)}`;
  document.getElementById("productModalDesc").textContent = card.dataset.desc || "";
  document.getElementById("productModalPrice").textContent = card.dataset.price || "";
  renderModalGallery(card);
  renderModalSizes(card);
  const bottom = document.querySelector(".productModalBottom");
  if(bottom && !document.getElementById("productModalCartBtn")){
    const btn = document.createElement("button"); btn.id = "productModalCartBtn"; btn.className = "btn ghost"; btn.type = "button";
    bottom.insertBefore(btn, document.getElementById("productModalWhatsapp"));
  }
  const cartBtn = document.getElementById("productModalCartBtn");
  if(cartBtn) cartBtn.onclick = () => addToCartById(selectedModalProductId, selectedModalSize);
  updateModalButtons();
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); document.body.classList.add("modalOpen");
}
function closeProductModal(){
  const modal = document.getElementById("productModal");
  if(!modal) return;
  modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.classList.remove("modalOpen");
  selectedModalSize = ""; selectedModalProductId = null;
}
function bindProductModal(){
  document.querySelectorAll('.productCard').forEach(card => {
    card.addEventListener('click', (e) => { if(e.target.closest('.addCartBtn')) return; openProductModalFromCard(card); });
    card.addEventListener('keydown', (e) => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openProductModalFromCard(card); } });
  });
}

function adminCard(p, index){
  return `<article class="adminProductCard">
    <div class="adminProductPhoto"><img src="${p.image}" alt="${p.name}"><span class="statusPill">${p.status}</span></div>
    <div class="adminProductInfo">
      <span class="pill">${p.category}</span><h3>${p.name}</h3><p>${p.desc || "Sem descrição."}</p>
      <div class="adminProductMeta"><strong>${money(p.price)}</strong><span>Disp.: ${p.sizes || "-"}</span></div>
      <div class="adminProductMeta alt"><span>Esgot.: ${p.soldOutSizes || "-"}</span></div>
      <small>${(p.images || [p.image]).length} foto(s)</small>
      <div class="adminProductActions"><button class="actionBtn edit" onclick="loadProductForEdit(${index})">Editar</button><button class="actionBtn delete" onclick="deleteProduct(${index})">Excluir</button></div>
    </div>
  </article>`;
}
function renderAdmin(){
  const products = getProducts();
  const search = document.getElementById("adminSearch")?.value || "";
  const filter = document.getElementById("adminFilter")?.value || "todos";
  const filtered = filterProducts(products, filter, search);
  const tbody = document.getElementById("adminProducts");
  if(tbody){
    tbody.innerHTML = filtered.map((p) => {
      const realIndex = products.findIndex(item => item.id === p.id);
      return `<tr><td><img src="${p.image}" alt="${p.name}"></td><td><strong>${p.name}</strong><br><small>${p.desc || ""}</small></td><td><span class="pill">${p.category}</span></td><td><strong>Disp.:</strong> ${p.sizes || "-"}<br><small><strong>Esgot.:</strong> ${p.soldOutSizes || "-"}</small></td><td>${money(p.price)}</td><td><span class="statusPill">${p.status}</span></td><td><button class="actionBtn edit" onclick="loadProductForEdit(${realIndex})">Editar</button><button class="actionBtn delete" onclick="deleteProduct(${realIndex})">Excluir</button></td></tr>`;
    }).join("") || `<tr><td colspan="7">Nenhum produto encontrado.</td></tr>`;
  }
  const cards = document.getElementById("adminProductCards");
  if(cards){
    cards.innerHTML = filtered.map(p => adminCard(p, products.findIndex(item => item.id === p.id))).join("") || `<div class="emptyState">Nenhum produto encontrado.</div>`;
  }
  if(document.getElementById("statTotal")){
    document.getElementById("statTotal").textContent = products.length;
    document.getElementById("statMeninas").textContent = products.filter(p => p.category === "meninas").length;
    document.getElementById("statMeninos").textContent = products.filter(p => p.category === "meninos").length;
    document.getElementById("statPromo").textContent = products.filter(p => normalize(p.status).includes("promocao")).length;
  }
}
function clearForm(){
  const form = document.getElementById("productForm"); if(!form) return;
  form.reset(); document.getElementById("editingIndex").value = "";
  document.getElementById("formTitle").textContent = "Novo produto"; document.getElementById("formMode").textContent = "Criar item";
  document.getElementById("saveBtn").textContent = "Salvar produto";
  const cancelBtn = document.getElementById("cancelEditBtn"); if(cancelBtn) cancelBtn.style.display = "none";
  const preview = document.getElementById("preview"); if(preview) preview.innerHTML = "Clique para enviar<br>uma ou mais imagens";
  currentImageData = ""; currentImagesData = [];
}

function renderProductImagePreview(){
  const preview = document.getElementById("preview");
  if(!preview) return;

  if(!currentImagesData.length){
    preview.innerHTML = "Clique para enviar<br>uma ou mais imagens";
    return;
  }

  preview.innerHTML = `
    <div class="previewGrid removablePreview">
      ${currentImagesData.map((src, index) => `
        <div class="previewItem">
          <img src="${src}" alt="Foto ${index + 1}">
          <button type="button" onclick="removeProductImage(${index})" aria-label="Excluir foto">×</button>
          ${index === 0 ? '<span>Principal</span>' : ''}
        </div>
      `).join("")}
    </div>
  `;
}

function removeProductImage(index){
  currentImagesData.splice(index, 1);
  currentImageData = currentImagesData[0] || "";
  renderProductImagePreview();
}

function loadProductForEdit(index){
  const products = getProducts(); const p = products[index]; if(!p) return;
  document.getElementById("editingIndex").value = index;
  document.getElementById("name").value = p.name; document.getElementById("category").value = p.category;
  document.getElementById("sizes").value = p.sizes || ""; document.getElementById("soldOutSizes").value = p.soldOutSizes || "";
  document.getElementById("price").value = p.price; document.getElementById("status").value = p.status; document.getElementById("desc").value = p.desc || "";
  document.getElementById("formTitle").textContent = "Editar produto"; document.getElementById("formMode").textContent = "Modo edição"; document.getElementById("saveBtn").textContent = "Salvar alterações";
  const cancelBtn = document.getElementById("cancelEditBtn"); if(cancelBtn) cancelBtn.style.display = "inline-flex";
  const preview = document.getElementById("preview");
  currentImagesData = p.images || [p.image]; currentImageData = p.image;
  renderProductImagePreview();
  document.getElementById("cadastro")?.scrollIntoView({behavior:"smooth", block:"start"});
}
function deleteProduct(index){
  const products = getProducts(); if(!products[index]) return;
  if(!confirm(`Excluir "${products[index].name}"?`)) return;
  products.splice(index, 1); setProducts(products); renderAdmin(); renderProducts();
}



function removeBannerImage(key, previewId){
  const settings = getSiteSettings();
  settings[key] = "";
  setSiteSettings(settings);

  const preview = document.getElementById(previewId);
  if(preview) preview.innerHTML = "Sem imagem";

  applySiteSettings();
}

function loadBannerPreviews(){
  const settings = getSiteSettings();
  [
    ["banner1Preview", "banner1Image"],
    ["banner2Preview", "banner2Image"],
    ["banner3Preview", "banner3Image"]
  ].forEach(([previewId, key]) => {
    const preview = document.getElementById(previewId);
    if(preview && settings[key]){
      preview.innerHTML = `
        <div class="bannerPreviewItem">
          <img src="${settings[key]}" alt="Prévia do banner">
          <button type="button" onclick="removeBannerImage('${key}', '${previewId}')" aria-label="Excluir imagem">×</button>
        </div>
      `;
    }
  });
}

function setupBannerImageInput(inputId, key, previewId){
  const input = document.getElementById(inputId);
  const preview = document.getElementById(previewId);
  if(!input) return;

  input.addEventListener("change", () => {
    const file = input.files[0];
    if(!file) return;

    const reader = new FileReader();
    reader.onload = e => {
      const settings = getSiteSettings();
      settings[key] = e.target.result;
      setSiteSettings(settings);
      if(preview) preview.innerHTML = `
        <div class="bannerPreviewItem">
          <img src="${settings[key]}" alt="Prévia do banner">
          <button type="button" onclick="removeBannerImage('${key}', '${previewId}')" aria-label="Excluir imagem">×</button>
        </div>
      `;
      applySiteSettings();
    };
    reader.readAsDataURL(file);
  });
}

function setupBannerUploads(){
  setupBannerImageInput("banner1ImageInput", "banner1Image", "banner1Preview");
  setupBannerImageInput("banner2ImageInput", "banner2Image", "banner2Preview");
  setupBannerImageInput("banner3ImageInput", "banner3Image", "banner3Preview");
}


function initBannerCarousel(){
  const banners = document.querySelectorAll(".siteBanner");
  const dots = document.querySelectorAll("[data-banner-dot]");
  if(!banners.length) return;
  function show(i){
    currentBanner = i;
    banners.forEach((b, idx) => b.classList.toggle("active", idx === i));
    dots.forEach((d, idx) => d.classList.toggle("active", idx === i));
  }
  dots.forEach(dot => dot.addEventListener("click", () => show(Number(dot.dataset.bannerDot))));
  setInterval(() => show((currentBanner + 1) % banners.length), 5500);
}

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menuBtn"), nav = document.getElementById("nav");
  if(menuBtn && nav){
    menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
  }
  document.querySelectorAll(".filter").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active"); renderProducts(btn.dataset.filter);
    });
  });
  document.getElementById("adminSearch")?.addEventListener("input", renderAdmin);
  document.getElementById("adminFilter")?.addEventListener("change", renderAdmin);

  applySiteSettings(); renderProducts(); renderAdmin(); renderCart(); loadContentAdmin(); initBannerCarousel();

  document.getElementById("contentForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    saveSettingsFromIds([
      ["settingHeroTitle","heroTitle"],["settingHeroText","heroText"],["settingStoryTitle","storyTitle"],["settingStoryText1","storyText1"],["settingStoryText2","storyText2"],
      ["settingCollectionsTitle","collectionsTitle"],["settingCollectionsText","collectionsText"],["settingCatalogTitle","catalogTitle"],["settingCatalogText","catalogText"],
      ["settingArrivalsTitle","arrivalsTitle"],["settingArrivalsText","arrivalsText"],["settingSizesTitle","sizesTitle"],["settingSizesText","sizesText"],["settingFeedbackTitle","feedbackTitle"],["settingFeedbackText","feedbackText"]
    ]);
    alert("Textos do site salvos com sucesso!");
  });
  document.getElementById("bannerForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    saveSettingsFromIds([
      ["settingBanner1Tag","banner1Tag"],["settingBanner1Title","banner1Title"],["settingBanner1Text","banner1Text"],
      ["settingBanner2Tag","banner2Tag"],["settingBanner2Title","banner2Title"],["settingBanner2Text","banner2Text"],
      ["settingBanner3Tag","banner3Tag"],["settingBanner3Title","banner3Title"],["settingBanner3Text","banner3Text"]
    ]);
    alert("Banners salvos com sucesso!");
  });
  document.getElementById("resetContentBtn")?.addEventListener("click", () => {
    if(confirm("Restaurar textos originais do site?")){ setSiteSettings(defaultSiteSettings); loadContentAdmin(); applySiteSettings(); alert("Textos e banners restaurados."); }
  });

  document.getElementById("productModalClose")?.addEventListener("click", closeProductModal);
  document.getElementById("productModalBackdrop")?.addEventListener("click", closeProductModal);
  document.addEventListener("keydown", (e) => { if(e.key === "Escape"){ closeProductModal(); closeCart(); } });
  document.getElementById("cartFloat")?.addEventListener("click", openCart);
  document.getElementById("cartClose")?.addEventListener("click", closeCart);
  document.getElementById("cartBackdrop")?.addEventListener("click", closeCart);
  loadCheckoutData();
  document.querySelectorAll("#clientName,#clientCity,#deliveryType,#clientAddress,#paymentType,#clientNote").forEach(el => {
    el?.addEventListener("input", renderCart);
    el?.addEventListener("change", renderCart);
  });
  document.getElementById("clearCart")?.addEventListener("click", () => { if(confirm("Limpar todos os itens da sacola?")){ setCart([]); renderCart(); } });

  const imageInput = document.getElementById("imageInput"), preview = document.getElementById("preview");
  if(imageInput && preview){
    imageInput.addEventListener("change", () => {
      const files = [...imageInput.files];
      if(!files.length) return;
      Promise.all(files.map(file => new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = e => resolve(e.target.result);
        reader.readAsDataURL(file);
      }))).then(images => {
        currentImagesData = images; currentImageData = images[0];
        renderProductImagePreview();
      });
    });
  }
  const form = document.getElementById("productForm");
  if(form){
    form.addEventListener("submit", e => {
      e.preventDefault();
      const products = getProducts(); const editingIndex = document.getElementById("editingIndex").value;
      const availableSizes = parseSizes(document.getElementById("sizes").value).join(", ");
      const soldOutSizes = parseSizes(document.getElementById("soldOutSizes").value).join(", ");
      const product = {
        id: editingIndex !== "" ? products[Number(editingIndex)].id : Date.now(),
        name: document.getElementById("name").value, category: document.getElementById("category").value,
        sizes: availableSizes, soldOutSizes: soldOutSizes, price: Number(document.getElementById("price").value),
        status: document.getElementById("status").value, desc: document.getElementById("desc").value,
        image: currentImageData || "assets/prod-menina-floral.png",
        images: currentImagesData.length ? currentImagesData : [currentImageData || "assets/prod-menina-floral.png"]
      };
      if(editingIndex !== ""){ products[Number(editingIndex)] = product; alert("Produto atualizado com sucesso!"); }
      else { products.unshift(product); alert("Produto salvo com sucesso!"); }
      setProducts(products); clearForm(); renderAdmin(); renderProducts();
    });
  }
  document.getElementById("cancelEditBtn")?.addEventListener("click", clearForm);
  document.getElementById("resetBtn")?.addEventListener("click", () => {
    if(confirm("Restaurar produtos de exemplo?")){ setProducts(defaultProducts); clearForm(); renderAdmin(); renderProducts(); }
  });
});
