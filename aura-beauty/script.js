// Banco de Dados de Produtos
const products = [
    {
        id: 1,
        name: "Sérum Iluminador Aura Rose",
        category: "serums",
        price: 189.00,
        oldPrice: 220.00,
        rating: 5.0,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
        tags: ["Luminosidade", "Rejuvenescimento"],
        skinType: "Todos os tipos de pele",
        ingredients: "Vitamina C Estabilizada 15%, Ácido Hialurônico e Extrato de Rosa Mosqueta.",
        description: "Sérum concentrado de alta absorção que uniforme o tom, devolve o brilho radiante natural e combate radicais livres.",
        badge: "Mais Vendido"
    },
    {
        id: 2,
        name: "Elixir Nutritivo Cristalino",
        category: "elixirs",
        price: 215.00,
        oldPrice: null,
        rating: 4.9,
        reviews: 94,
        image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=600&q=80",
        tags: ["Hidratação", "Luminosidade"],
        skinType: "Pele Seca e Mista",
        ingredients: "Óleo Secco de Azeitona Squalane, Óleo de Semente de Camélia e Esqualano Vegetal.",
        description: "Toque aveludado que repõe lipídios essenciais sem engordurar, proporcionando toque sedoso duradouro.",
        badge: "Destaque"
    },
    {
        id: 3,
        name: "Máscara de Argila Rosa & Quartzo",
        category: "masks",
        price: 139.00,
        oldPrice: 160.00,
        rating: 4.8,
        reviews: 72,
        image: "https://images.unsplash.com/photo-1567928257065-2650d0353018?auto=format&fit=crop&w=600&q=80",
        tags: ["Rejuvenescimento"],
        skinType: "Pele Mista e Oleosa",
        ingredients: "Argila Rosa Francesa, Pó de Quartzo Rosa e Extrato de Camomila.",
        description: "Detox suave que desobstrui poros, acalma a pele e restaura o viço natural em apenas 10 minutos.",
        badge: null
    },
    {
        id: 4,
        name: "Cleansing Balm Botânico Nude",
        category: "cleansing",
        price: 125.00,
        oldPrice: null,
        rating: 4.9,
        reviews: 105,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
        tags: ["Hidratação"],
        skinType: "Todos os tipos",
        ingredients: "Manteiga de Karité, Óleo de Girassol Orgânico e Vitamina E.",
        description: "Bálsamo de limpeza que derrete a maquiagem e impurezas sem agredir a barreira de proteção cutânea.",
        badge: "Novo"
    },
    {
        id: 5,
        name: "Óleo Facial Seco Dourado",
        category: "elixirs",
        price: 198.00,
        oldPrice: 230.00,
        rating: 5.0,
        reviews: 61,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80",
        tags: ["Luminosidade"],
        skinType: "Rosto e Colo",
        ingredients: "Óleo de Jojoba, Partículas Iluminadoras de Mica e Óleo de Argan.",
        description: "Proporciona um acabamento iluminado bronze-dourado sutil enquanto nutre intensamente a pele.",
        badge: null
    },
    {
        id: 6,
        name: "Sérum Anti-idade Niacinamida + Bakuchiol",
        category: "serums",
        price: 229.00,
        oldPrice: null,
        rating: 4.9,
        reviews: 83,
        image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80",
        tags: ["Rejuvenescimento", "Hidratação"],
        skinType: "Pele Madura ou Sensível",
        ingredients: "Bakuchiol 2% (Retinol Vegetal), Niacinamida 5% e Peptídeos.",
        description: "Renovação celular potente sem irritação. Reduz linhas finas e uniformiza a textura do rosto.",
        badge: "Alta Eficácia"
    }
];

// Estado Global
let cart = [];
let wishlist = [];
let activeCategory = 'all';
let activeTags = [];
let isCouponApplied = false;
let quizAnswers = {};

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    updateWishlistUI();
});

// Toast de Notificação
function showToast(message, title = "Aura Beauty", icon = "fa-sparkles") {
    const toast = document.getElementById('toast');
    document.getElementById('toast-title').innerText = title;
    document.getElementById('toast-message').innerText = message;
    document.getElementById('toast-icon').innerHTML = `<i class="fas ${icon}"></i>`;
    
    toast.classList.remove('translate-y-24', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
        toast.classList.remove('translate-y-0', 'opacity-100');
        toast.classList.add('translate-y-24', 'opacity-0');
    }, 3200);
}

// Renderização do Grid de Produtos
function renderProducts(itemsToRender = getFilteredProducts()) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';

    if (itemsToRender.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full text-center py-16">
                <i class="fas fa-gem text-4xl text-aura-rose mb-3"></i>
                <p class="text-aura-muted font-serif-title text-sm">Nenhum produto encontrado com os filtros selecionados.</p>
            </div>
        `;
        return;
    }

    itemsToRender.forEach(product => {
        const isWish = wishlist.some(item => item.id === product.id);
        const card = document.createElement('div');
        card.className = "group bg-aura-nude rounded-3xl p-5 border border-aura-rose/20 shadow-sm hover:shadow-2xl hover:border-aura-rose/60 transition-all duration-500 flex flex-col justify-between relative overflow-hidden";
        
        card.innerHTML = `
            ${product.badge ? `<span class="absolute top-7 left-7 z-10 bg-aura-deep text-aura-rose text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-aura-rose/30">${product.badge}</span>` : ''}
            
            <button onclick="toggleWishlist(${product.id})" class="absolute top-7 right-7 z-10 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-aura-deep hover:text-aura-rose transition-colors shadow-md">
                <i class="${isWish ? 'fas text-aura-rose' : 'far'} fa-heart"></i>
            </button>

            <div>
                <!-- Imagem -->
                <div class="relative h-64 w-full rounded-2xl overflow-hidden bg-aura-sand/50 mb-5 cursor-pointer" onclick="openQuickView(${product.id})">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700">
                    <div class="absolute inset-0 bg-aura-deep/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span class="bg-white/90 backdrop-blur-md text-aura-deep text-xs font-semibold px-4 py-2 rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                            <i class="fas fa-eye mr-1.5 text-aura-gold"></i> Visualização Rápida
                        </span>
                    </div>
                </div>

                <!-- Avaliação -->
                <div class="flex items-center space-x-1 text-aura-gold text-xs mb-1">
                    <i class="fas fa-star"></i>
                    <span class="font-bold text-aura-deep ml-1">${product.rating}</span>
                    <span class="text-aura-muted text-[11px]">(${product.reviews})</span>
                </div>

                <h3 class="font-serif-title font-bold text-sm text-aura-deep line-clamp-1 group-hover:text-aura-gold transition-colors cursor-pointer" onclick="openQuickView(${product.id})">${product.name}</h3>
                <p class="text-xs text-aura-muted line-clamp-2 mt-1.5 leading-relaxed font-light">${product.description}</p>
            </div>

            <div class="mt-5 pt-4 border-t border-aura-rose/20 flex items-center justify-between">
                <div>
                    <span class="font-serif-title font-bold text-base text-aura-deep">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                    ${product.oldPrice ? `<span class="text-xs text-aura-muted/60 line-through ml-1">R$ ${product.oldPrice.toFixed(2).replace('.', ',')}</span>` : ''}
                </div>

                <button onclick="addToCart(${product.id})" class="bg-aura-deep text-aura-rose hover:bg-aura-gold hover:text-white p-3 rounded-full transition-all duration-300 shadow-md" title="Adicionar ao Carrinho">
                    <i class="fas fa-plus text-xs"></i>
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filtros e Seleção
function getFilteredProducts() {
    return products.filter(product => {
        const matchCategory = activeCategory === 'all' || product.category === activeCategory;
        const matchTags = activeTags.length === 0 || activeTags.every(tag => product.tags.includes(tag));
        return matchCategory && matchTags;
    });
}

function filterCategory(category) {
    activeCategory = category;
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.classList.remove('bg-aura-deep', 'text-white');
        btn.classList.add('bg-white', 'text-aura-deep');
    });
    event.target.classList.remove('bg-white', 'text-aura-deep');
    event.target.classList.add('bg-aura-deep', 'text-white');

    renderProducts();
}

function toggleTag(tag) {
    const index = activeTags.indexOf(tag);
    if (index > -1) {
        activeTags.splice(index, 1);
        event.target.classList.remove('bg-aura-rose/30', 'font-bold');
    } else {
        activeTags.push(tag);
        event.target.classList.add('bg-aura-rose/30', 'font-bold');
    }
    renderProducts();
}

function resetFilters() {
    activeCategory = 'all';
    activeTags = [];
    document.querySelectorAll('.tag-btn').forEach(btn => btn.classList.remove('bg-aura-rose/30', 'font-bold'));
    renderProducts();
}

function sortProducts() {
    const val = document.getElementById('sort-select').value;
    let list = [...getFilteredProducts()];

    if (val === 'price-low') list.sort((a, b) => a.price - b.price);
    else if (val === 'price-high') list.sort((a, b) => b.price - a.price);
    else if (val === 'rating') list.sort((a, b) => b.rating - a.rating);
    else list.sort((a, b) => b.reviews - a.reviews);

    renderProducts(list);
}

// Busca com Autocomplete
function handleSearch() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const resultsBox = document.getElementById('search-results');

    if (query.length < 2) {
        resultsBox.classList.add('hidden');
        return;
    }

    const matches = products.filter(p => p.name.toLowerCase().includes(query) || p.ingredients.toLowerCase().includes(query));
    
    if (matches.length > 0) {
        resultsBox.innerHTML = matches.map(p => `
            <div onclick="openQuickView(${p.id})" class="flex items-center space-x-3 p-2.5 hover:bg-aura-sand/60 rounded-xl cursor-pointer transition-colors">
                <img src="${p.image}" class="w-10 h-10 rounded-lg object-cover">
                <div>
                    <h5 class="text-xs font-serif-title font-bold text-aura-deep">${p.name}</h5>
                    <span class="text-[10px] text-aura-gold font-semibold">R$ ${p.price.toFixed(2).replace('.', ',')}</span>
                </div>
            </div>
        `).join('');
        resultsBox.classList.remove('hidden');
    } else {
        resultsBox.innerHTML = `<div class="p-3 text-xs text-aura-muted text-center">Nenhum produto encontrado.</div>`;
        resultsBox.classList.remove('hidden');
    }
}

function handleSearchMobile() {
    const query = document.getElementById('search-input-mobile').value.toLowerCase();
    const resultsBox = document.getElementById('search-results-mobile');

    if (query.length < 2) {
        resultsBox.classList.add('hidden');
        return;
    }

    const matches = products.filter(p => p.name.toLowerCase().includes(query));
    
    if (matches.length > 0) {
        resultsBox.innerHTML = matches.map(p => `
            <div onclick="openQuickView(${p.id}); toggleMobileMenu();" class="flex items-center space-x-3 p-2 hover:bg-aura-sand rounded-lg cursor-pointer">
                <img src="${p.image}" class="w-8 h-8 rounded object-cover">
                <span class="text-xs font-serif-title text-aura-deep">${p.name}</span>
            </div>
        `).join('');
        resultsBox.classList.remove('hidden');
    } else {
        resultsBox.classList.add('hidden');
    }
}

// Modal Quick View
function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('quickview-modal');
    const container = document.getElementById('quickview-content');

    container.innerHTML = `
        <div class="h-80 md:h-full bg-aura-sand/50 relative">
            <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">
        </div>
        <div class="p-6 md:p-8 flex flex-col justify-between space-y-4">
            <div>
                <span class="text-[10px] font-bold tracking-widest text-aura-gold uppercase">Aura Beauty Lab</span>
                <h3 class="font-serif-title text-2xl font-bold text-aura-deep mt-1">${product.name}</h3>
                
                <div class="flex items-center space-x-2 text-aura-gold text-xs my-2">
                    <i class="fas fa-star"></i>
                    <span class="font-bold text-aura-deep">${product.rating}</span>
                    <span class="text-aura-muted">(${product.reviews} avaliações)</span>
                </div>

                <div class="my-3">
                    <span class="text-xl font-serif-title font-bold text-aura-deep">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                    ${product.oldPrice ? `<span class="text-sm text-aura-muted line-through ml-2">R$ ${product.oldPrice.toFixed(2).replace('.', ',')}</span>` : ''}
                </div>

                <p class="text-xs text-aura-muted leading-relaxed mb-4">${product.description}</p>

                <div class="space-y-2 text-xs border-t border-aura-rose/20 pt-3">
                    <p><strong class="text-aura-deep">Tipo de Pele:</strong> ${product.skinType}</p>
                    <p><strong class="text-aura-deep">Ativos Principais:</strong> ${product.ingredients}</p>
                </div>
            </div>

            <div class="pt-4 border-t border-aura-rose/20 flex items-center space-x-3">
                <button onclick="addToCart(${product.id}); closeQuickView();" class="flex-grow bg-aura-deep text-aura-rose py-3.5 rounded-full font-bold text-xs tracking-widest uppercase hover:bg-aura-gold hover:text-white transition-colors shadow-lg">
                    Adicionar ao Carrinho
                </button>
            </div>
        </div>
    `;

    modal.classList.remove('hidden');
}

function closeQuickView() {
    document.getElementById('quickview-modal').classList.add('hidden');
}

// Drawers
function toggleCartDrawer() {
    const panel = document.getElementById('cart-panel');
    const overlay = document.getElementById('cart-overlay');
    const isOpen = !panel.classList.contains('translate-x-full');

    if (isOpen) {
        panel.classList.add('translate-x-full');
        overlay.classList.add('opacity-0', 'pointer-events-none');
    } else {
        panel.classList.remove('translate-x-full');
        overlay.classList.remove('opacity-0', 'pointer-events-none');
    }
}

function toggleWishlistDrawer() {
    const panel = document.getElementById('wishlist-panel');
    const overlay = document.getElementById('wishlist-overlay');
    const isOpen = !panel.classList.contains('translate-x-full');

    if (isOpen) {
        panel.classList.add('translate-x-full');
        overlay.classList.add('opacity-0', 'pointer-events-none');
    } else {
        panel.classList.remove('translate-x-full');
        overlay.classList.remove('opacity-0', 'pointer-events-none');
    }
}

// Operações de Carrinho
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    showToast(`${product.name} foi adicionado ao seu carrinho!`);
}

function updateQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }

    updateCartUI();
}

function applyCoupon() {
    const code = document.getElementById('coupon-input').value.trim().toUpperCase();
    if (code === 'AURA10') {
        isCouponApplied = true;
        showToast("Cupom AURA10 aplicado (10% OFF)!", "Desconto Especial");
        updateCartUI();
    } else {
        showToast("Cupom inválido. Experimente 'AURA10'", "Erro", "fa-exclamation-circle");
    }
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartBadge = document.getElementById('cart-badge');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartDiscount = document.getElementById('cart-discount');
    const discountRow = document.getElementById('discount-row');
    const cartTotal = document.getElementById('cart-total');
    const shippingText = document.getElementById('shipping-text');
    const shippingBar = document.getElementById('shipping-bar');

    const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
    cartBadge.innerText = totalItems;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="text-center py-16 text-aura-muted">
                <i class="fas fa-shopping-bag text-4xl mb-3 text-aura-rose/50"></i>
                <p class="text-xs font-serif-title">Seu carrinho está vazio.</p>
            </div>
        `;
        cartSubtotal.innerText = "R$ 0,00";
        cartTotal.innerText = "R$ 0,00";
        shippingBar.style.width = "0%";
        shippingText.innerText = "Faltam R$ 250,00 para Frete Grátis";
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="flex items-center space-x-3 p-3 bg-aura-sand/40 rounded-2xl border border-aura-rose/20">
            <img src="${item.image}" class="w-14 h-14 rounded-xl object-cover">
            <div class="flex-grow">
                <h4 class="text-xs font-serif-title font-bold text-aura-deep line-clamp-1">${item.name}</h4>
                <span class="text-xs text-aura-gold font-semibold">R$ ${item.price.toFixed(2).replace('.', ',')}</span>
                <div class="flex items-center space-x-2 mt-2">
                    <button onclick="updateQuantity(${item.id}, -1)" class="w-5 h-5 bg-white rounded-full flex items-center justify-center text-xs text-aura-deep">-</button>
                    <span class="text-xs font-bold px-1">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)" class="w-5 h-5 bg-white rounded-full flex items-center justify-center text-xs text-aura-deep">+</button>
                </div>
            </div>
            <button onclick="updateQuantity(${item.id}, -${item.quantity})" class="text-aura-muted hover:text-red-400 text-xs p-1">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    let discount = 0;

    if (isCouponApplied) {
        discount = subtotal * 0.10;
        discountRow.classList.remove('hidden');
        cartDiscount.innerText = `-R$ ${discount.toFixed(2).replace('.', ',')}`;
    }

    const total = subtotal - discount;
    cartSubtotal.innerText = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    cartTotal.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;

    // Frete
    const threshold = 250;
    const progress = Math.min((subtotal / threshold) * 100, 100);
    shippingBar.style.width = `${progress}%`;

    if (subtotal >= threshold) {
        shippingText.innerHTML = `<span class="text-aura-rose font-bold">✨ Parabéns! Você ganhou Frete Grátis!</span>`;
    } else {
        const diff = threshold - subtotal;
        shippingText.innerText = `Faltam R$ ${diff.toFixed(2).replace('.', ',')} para Frete Grátis`;
    }
}

// Operações de Wishlist
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const index = wishlist.findIndex(item => item.id === productId);

    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`Removido dos Favoritos`, "Aura");
    } else {
        wishlist.push(product);
        showToast(`Salvo na sua Lista de Desejos!`, "Aura Wishlist", "fa-heart");
    }

    updateWishlistUI();
    renderProducts();
}

function updateWishlistUI() {
    const badge = document.getElementById('wishlist-badge');
    const itemsContainer = document.getElementById('wishlist-items');

    badge.innerText = wishlist.length;
    badge.style.opacity = wishlist.length > 0 ? "1" : "0";

    if (wishlist.length === 0) {
        itemsContainer.innerHTML = `
            <div class="text-center py-16 text-aura-muted">
                <i class="far fa-heart text-4xl mb-3 text-aura-rose/50"></i>
                <p class="text-xs font-serif-title">Sua lista de desejos está vazia.</p>
            </div>
        `;
        return;
    }

    itemsContainer.innerHTML = wishlist.map(item => `
        <div class="flex items-center space-x-3 p-3 bg-aura-sand/40 rounded-2xl border border-aura-rose/20">
            <img src="${item.image}" class="w-14 h-14 rounded-xl object-cover">
            <div class="flex-grow">
                <h4 class="text-xs font-serif-title font-bold text-aura-deep line-clamp-1">${item.name}</h4>
                <span class="text-xs text-aura-gold font-semibold">R$ ${item.price.toFixed(2).replace('.', ',')}</span>
            </div>
            <button onclick="addToCart(${item.id})" class="bg-aura-deep text-aura-rose px-3 py-1.5 rounded-full text-[10px] font-bold uppercase">
                Mover
            </button>
        </div>
    `).join('');
}

// Lógica do Quiz
function selectQuizOption(step, option) {
    quizAnswers[`step${step}`] = option;
    document.getElementById(`quiz-step-${step}`).classList.add('hidden');

    const progressEl = document.getElementById('quiz-progress');

    if (step === 1) {
        progressEl.style.width = '66%';
        document.getElementById('quiz-step-2').classList.remove('hidden');
    } else if (step === 2) {
        progressEl.style.width = '100%';
        document.getElementById('quiz-step-3').classList.remove('hidden');
    } else if (step === 3) {
        showQuizResults();
    }
}

function showQuizResults() {
    document.getElementById('quiz-step-3').classList.add('hidden');
    const resultEl = document.getElementById('quiz-result');
    const recsContainer = document.getElementById('quiz-recommendations');

    const matched = products.filter(p => p.tags.includes(quizAnswers.step2) || p.category === 'serums').slice(0, 2);

    recsContainer.innerHTML = matched.map(p => `
        <div class="p-4 bg-white/10 rounded-2xl border border-aura-rose/30 flex items-center space-x-3 text-left">
            <img src="${p.image}" class="w-16 h-16 rounded-xl object-cover">
            <div>
                <h4 class="text-xs font-serif-title font-bold text-white">${p.name}</h4>
                <span class="text-xs text-aura-rose font-semibold">R$ ${p.price.toFixed(2).replace('.', ',')}</span>
                <button onclick="addToCart(${p.id})" class="mt-2 block bg-aura-rose text-aura-deep px-3 py-1 rounded-full text-[10px] font-bold uppercase">
                    Adicionar
                </button>
            </div>
        </div>
    `).join('');

    resultEl.classList.remove('hidden');
}

function resetQuiz() {
    quizAnswers = {};
    document.getElementById('quiz-progress').style.width = '33%';
    document.getElementById('quiz-result').classList.add('hidden');
    document.getElementById('quiz-step-1').classList.remove('hidden');
}

// Checkout Simulado
function checkout() {
    if (cart.length === 0) {
        showToast("Adicione produtos antes de finalizar!", "Atenção", "fa-exclamation-circle");
        return;
    }
    showToast("Conectando ao ambiente de pagamento seguro...", "Aura Checkout", "fa-spinner animate-spin");
    setTimeout(() => {
        cart = [];
        updateCartUI();
        toggleCartDrawer();
        showToast("Pedido efetuado com sucesso! Um e-mail de confirmação foi enviado.", "Compra Concluída", "fa-check-circle");
    }, 2200);
}

function handleNewsletter(e) {
    e.preventDefault();
    const input = document.getElementById('newsletter-email');
    if (input.value) {
        showToast("Obrigado por se inscrever no Clube VIP Aura!", "Bem-vinda(o)", "fa-envelope");
        input.value = '';
    }
}

function toggleMobileMenu() {
    document.getElementById('mobile-menu').classList.toggle('hidden');
}
