// Dados dos produtos
const products = [
    {
        id: 1,
        name: "Processador AMD Ryzen 7 5800X",
        category: "processador",
        store: "Loja Tech",
        price: "R$ 1.899,00",
        priceChange: -5.2,
        icon: "fas fa-microchip",
        specifications: {
            "Marca": "AMD",
            "Modelo": "Ryzen 7 5800X",
            "Socket": "AM4",
            "Núcleos": "8",
            "Threads": "16",
            "Frequência Base": "3.8 GHz",
            "Frequência Turbo": "4.7 GHz",
            "Cache L3": "32 MB",
            "TDP": "105W",
            "Tecnologia": "7nm Zen 3"
        },
        storePrices: [
            { store: "Loja Tech", price: "R$ 1.899,00" },
            { store: "PC Componentes", price: "R$ 1.949,00" },
            { store: "Digital Center", price: "R$ 1.879,00" }
        ]
    },
    {
        id: 2,
        name: "Placa de Vídeo RTX 4070 Ti",
        category: "placa-video",
        store: "PC Componentes",
        price: "R$ 4.599,00",
        priceChange: 2.1,
        icon: "fas fa-desktop",
        specifications: {
            "Marca": "NVIDIA",
            "Modelo": "GeForce RTX 4070 Ti",
            "Memória": "12 GB GDDR6X",
            "Barramento": "192-bit",
            "Clock Base": "2.31 GHz",
            "Clock Boost": "2.61 GHz",
            "CUDA Cores": "7680",
            "TDP": "285W",
            "Conectores": "3x DisplayPort, 1x HDMI"
        },
        storePrices: [
            { store: "PC Componentes", price: "R$ 4.599,00" },
            { store: "Gamer Shop", price: "R$ 4.699,00" },
            { store: "Mega PC", price: "R$ 4.549,00" }
        ]
    },
    {
        id: 3,
        name: "Memória RAM 32GB DDR5",
        category: "memoria",
        store: "Hardware Express",
        price: "R$ 899,00",
        priceChange: -8.7,
        icon: "fas fa-memory",
        specifications: {
            "Marca": "Corsair",
            "Modelo": "Vengeance RGB",
            "Capacidade": "32GB (2x16GB)",
            "Tipo": "DDR5",
            "Velocidade": "5600MHz",
            "Timings": "CL36",
            "Voltagem": "1.25V",
            "Dissipador": "Com dissipador de calor RGB"
        },
        storePrices: [
            { store: "Hardware Express", price: "R$ 899,00" },
            { store: "Memory Express", price: "R$ 929,00" },
            { store: "TechStore", price: "R$ 879,00" }
        ]
    },
    {
        id: 4,
        name: "SSD NVMe 1TB",
        category: "armazenamento",
        store: "TechStore",
        price: "R$ 429,00",
        priceChange: -12.3,
        icon: "fas fa-hdd",
        specifications: {
            "Marca": "Samsung",
            "Modelo": "970 EVO Plus",
            "Capacidade": "1TB",
            "Interface": "NVMe PCIe Gen3 x4",
            "Leitura": "3.500 MB/s",
            "Gravação": "3.300 MB/s",
            "TBW": "600 TB",
            "Garantia": "5 anos"
        },
        storePrices: [
            { store: "TechStore", price: "R$ 429,00" },
            { store: "Storage Pro", price: "R$ 449,00" },
            { store: "Digital Center", price: "R$ 419,00" }
        ]
    },
    {
        id: 5,
        name: "Processador Intel i5-13600K",
        category: "processador",
        store: "Digital Center",
        price: "R$ 1.799,00",
        priceChange: 3.5,
        icon: "fas fa-microchip",
        specifications: {
            "Marca": "Intel",
            "Modelo": "Core i5-13600K",
            "Socket": "LGA 1700",
            "Núcleos P": "6 (Performance)",
            "Núcleos E": "8 (Efficiency)",
            "Threads": "20",
            "Frequência P-Core": "3.5 GHz (Base) / 5.1 GHz (Turbo)",
            "Frequência E-Core": "2.6 GHz (Base) / 3.9 GHz (Turbo)",
            "Cache": "24 MB Intel Smart Cache",
            "TDP": "125W (Base) / 181W (Turbo)"
        },
        storePrices: [
            { store: "Digital Center", price: "R$ 1.799,00" },
            { store: "Loja Tech", price: "R$ 1.849,00" },
            { store: "PC Componentes", price: "R$ 1.769,00" }
        ]
    },
    {
        id: 6,
        name: "Placa de Vídeo RX 7800 XT",
        category: "placa-video",
        store: "Mega PC",
        price: "R$ 3.999,00",
        priceChange: -7.8,
        icon: "fas fa-desktop",
        specifications: {
            "Marca": "AMD",
            "Modelo": "Radeon RX 7800 XT",
            "Memória": "16 GB GDDR6",
            "Barramento": "256-bit",
            "Clock Jogo": "2.124 MHz",
            "Clock Boost": "2.430 MHz",
            "Stream Processors": "3840",
            "TDP": "263W",
            "Conectores": "2x DisplayPort 2.1, 2x HDMI 2.1"
        },
        storePrices: [
            { store: "Mega PC", price: "R$ 3.999,00" },
            { store: "Gamer Shop", price: "R$ 4.099,00" },
            { store: "PC Componentes", price: "R$ 3.949,00" }
        ]
    },
    {
        id: 7,
        name: "Placa Mãe B550 Gaming",
        category: "outros",
        store: "Componentes Online",
        price: "R$ 1.199,00",
        priceChange: -4.2,
        icon: "fas fa-server",
        specifications: {
            "Marca": "ASUS",
            "Modelo": "ROG Strix B550-F Gaming",
            "Soquete": "AM4",
            "Chipset": "AMD B550",
            "Memória": "4x DDR4 até 5100MHz (OC)",
            "Slots PCIe": "1x PCIe 4.0 x16, 2x PCIe 3.0 x1",
            "Armazenamento": "2x M.2, 6x SATA 6Gb/s",
            "Rede": "2.5G Ethernet, Wi-Fi 6",
            "Áudio": "ROG SupremeFX 7.1 Surround Sound"
        },
        storePrices: [
            { store: "Componentes Online", price: "R$ 1.199,00" },
            { store: "TechStore", price: "R$ 1.249,00" },
            { store: "Digital Center", price: "R$ 1.179,00" }
        ]
    },
    {
        id: 8,
        name: "Water Cooler 240mm",
        category: "outros",
        store: "Cooler Master",
        price: "R$ 549,00",
        priceChange: 1.2,
        icon: "fas fa-fan",
        specifications: {
            "Marca": "Cooler Master",
            "Modelo": "MasterLiquid ML240L V2",
            "Tipo": "Water Cooler All-in-One",
            "Radiador": "240mm",
            "Fans": "2x 120mm MF120 Halo",
            "Compatibilidade": "Intel LGA 1200/115x, AMD AM4/AM5",
            "RPM Fans": "650-1800 RPM ±10%",
            "Ruído": "6-27 dBA",
            "Garantia": "2 anos"
        },
        storePrices: [
            { store: "Cooler Master", price: "R$ 549,00" },
            { store: "Componentes Online", price: "R$ 569,00" },
            { store: "TechStore", price: "R$ 529,00" }
        ]
    },
    {
        id: 9,
        name: "Fonte 750W 80 Plus Gold",
        category: "outros",
        store: "Energy Tech",
        price: "R$ 699,00",
        priceChange: -5.5,
        icon: "fas fa-bolt",
        specifications: {
            "Marca": "Corsair",
            "Modelo": "RM750x (2021)",
            "Potência": "750W",
            "Eficiência": "80 Plus Gold",
            "Modular": "Completamente Modular",
            "Ventoinha": "135mm Magnetic Levitation",
            "Proteções": "OPP, OVP, UVP, SCP, OCP, OTP",
            "Conectores": "1x 24-pin ATX, 4x 8-pin CPU, 6x 8-pin PCIe",
            "Garantia": "10 anos"
        },
        storePrices: [
            { store: "Energy Tech", price: "R$ 699,00" },
            { store: "PC Componentes", price: "R$ 729,00" },
            { store: "Digital Center", price: "R$ 679,00" }
        ]
    },
    {
        id: 10,
        name: "RTX 4060 Ti 8GB",
        category: "placa-video",
        store: "Gamer Shop",
        price: "R$ 2.899,00",
        priceChange: -9.1,
        icon: "fas fa-gamepad",
        specifications: {
            "Marca": "NVIDIA",
            "Modelo": "GeForce RTX 4060 Ti",
            "Memória": "8 GB GDDR6",
            "Barramento": "128-bit",
            "Clock Base": "2.31 GHz",
            "Clock Boost": "2.54 GHz",
            "CUDA Cores": "4352",
            "TDP": "160W",
            "DLSS": "DLSS 3 com Frame Generation"
        },
        storePrices: [
            { store: "Gamer Shop", price: "R$ 2.899,00" },
            { store: "PC Componentes", price: "R$ 2.949,00" },
            { store: "Mega PC", price: "R$ 2.849,00" }
        ]
    },
    {
        id: 11,
        name: "Memória RAM 16GB DDR4",
        category: "memoria",
        store: "Memory Express",
        price: "R$ 349,00",
        priceChange: 2.3,
        icon: "fas fa-memory",
        specifications: {
            "Marca": "Kingston",
            "Modelo": "FURY Beast",
            "Capacidade": "16GB (2x8GB)",
            "Tipo": "DDR4",
            "Velocidade": "3200MHz",
            "Timings": "CL16",
            "Voltagem": "1.35V",
            "Compatibilidade": "Intel XMP, AMD Ryzen"
        },
        storePrices: [
            { store: "Memory Express", price: "R$ 349,00" },
            { store: "Hardware Express", price: "R$ 359,00" },
            { store: "TechStore", price: "R$ 339,00" }
        ]
    },
    {
        id: 12,
        name: "HD 2TB 7200RPM",
        category: "armazenamento",
        store: "Storage Pro",
        price: "R$ 389,00",
        priceChange: -3.7,
        icon: "fas fa-hdd",
        specifications: {
            "Marca": "Seagate",
            "Modelo": "BarraCuda",
            "Capacidade": "2TB",
            "Interface": "SATA 6Gb/s",
            "Velocidade": "7200 RPM",
            "Cache": "256 MB",
            "Formato": "3.5 Polegadas",
            "MTBF": "1.000.000 horas"
        },
        storePrices: [
            { store: "Storage Pro", price: "R$ 389,00" },
            { store: "TechStore", price: "R$ 399,00" },
            { store: "Digital Center", price: "R$ 379,00" }
        ]
    },
    {
        id: 13,
        name: "Placa de Vídeo RTX 4090",
        category: "placa-video",
        store: "Ultra Gaming",
        price: "R$ 8.999,00",
        priceChange: -2.5,
        icon: "fas fa-desktop",
        specifications: {
            "Marca": "NVIDIA",
            "Modelo": "GeForce RTX 4090",
            "Memória": "24 GB GDDR6X",
            "Barramento": "384-bit",
            "Clock Base": "2.23 GHz",
            "Clock Boost": "2.52 GHz",
            "CUDA Cores": "16384",
            "TDP": "450W",
            "Conectores": "3x DisplayPort 1.4a, 1x HDMI 2.1"
        },
        storePrices: [
            { store: "Ultra Gaming", price: "R$ 8.999,00" },
            { store: "Gamer Shop", price: "R$ 9.199,00" },
            { store: "PC Componentes", price: "R$ 8.899,00" }
        ]
    },
    {
        id: 14,
        name: "Processador AMD Ryzen 9 7950X",
        category: "processador",
        store: "Tech Elite",
        price: "R$ 3.299,00",
        priceChange: -4.8,
        icon: "fas fa-microchip",
        specifications: {
            "Marca": "AMD",
            "Modelo": "Ryzen 9 7950X",
            "Socket": "AM5",
            "Núcleos": "16",
            "Threads": "32",
            "Frequência Base": "4.5 GHz",
            "Frequência Turbo": "5.7 GHz",
            "Cache L2+L3": "80 MB",
            "TDP": "170W",
            "Tecnologia": "5nm Zen 4"
        },
        storePrices: [
            { store: "Tech Elite", price: "R$ 3.299,00" },
            { store: "Digital Center", price: "R$ 3.399,00" },
            { store: "PC Componentes", price: "R$ 3.249,00" }
        ]
    }
];

// Elementos do modal
const modal = document.getElementById('product-modal');
const closeModal = document.querySelector('.close-modal');
const modalProductName = document.getElementById('modal-product-name');
const modalProductTitle = document.getElementById('modal-product-title');
const modalProductIcon = document.getElementById('modal-product-icon');
const modalProductPrice = document.getElementById('modal-product-price');
const modalSpecs = document.getElementById('modal-specs');
const modalStorePrices = document.getElementById('modal-store-prices');
const modalAlertBtn = document.getElementById('modal-alert-btn');
const modalBuyBtn = document.getElementById('modal-buy-btn');

// Função para abrir o modal com os detalhes do produto
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Preencher informações básicas
    modalProductName.textContent = product.name;
    modalProductTitle.textContent = product.name;
    modalProductIcon.className = product.icon;
    modalProductPrice.textContent = product.price;
    
    // Preencher especificações
    modalSpecs.innerHTML = '';
    for (const [key, value] of Object.entries(product.specifications)) {
        const li = document.createElement('li');
        li.innerHTML = `<span class="spec-name">${key}:</span><span class="spec-value">${value}</span>`;
        modalSpecs.appendChild(li);
    }
    
    // Preencher preços das lojas
    modalStorePrices.innerHTML = '';
    product.storePrices.forEach(storePrice => {
        const storeDiv = document.createElement('div');
        storeDiv.className = 'store-price';
        storeDiv.innerHTML = `
            <span class="store-name">${storePrice.store}</span>
            <span class="store-price-value">${storePrice.price}</span>
        `;
        modalStorePrices.appendChild(storeDiv);
    });
    
    // Configurar botões
    modalAlertBtn.onclick = () => {
        alert(`Alerta criado para ${product.name} com preço alvo de ${product.price}`);
        closeModal.click();
    };
    
    modalBuyBtn.onclick = () => {
        alert(`Redirecionando para ${product.store} para comprar ${product.name}`);
        closeModal.click();
    };
    
    // Mostrar modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Função para fechar o modal
function closeProductModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Event listeners para o modal
closeModal.addEventListener('click', closeProductModal);
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeProductModal();
    }
});

// Função para renderizar produtos
function renderProducts(productsToRender) {
    const productsContainer = document.getElementById('products-container');
    productsContainer.innerHTML = '';
    
    if (!productsToRender || productsToRender.length === 0) {
        productsContainer.innerHTML = '<p class="no-products">Nenhum produto encontrado para esta categoria.</p>';
        return;
    }
    
    productsToRender.forEach(product => {
        const priceChangeClass = product.priceChange >= 0 ? 'positive' : 'negative';
        const priceChangeSymbol = product.priceChange >= 0 ? '+' : '';
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-category', product.category);
        
        productCard.innerHTML = `
            <div class="product-image">
                <i class="${product.icon}"></i>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-store">
                    <i class="fas fa-store"></i> ${product.store}
                </div>
                <div class="product-price">${product.price}</div>
                <div class="price-history">
                    <span>Variação: </span>
                    <span class="price-change ${priceChangeClass}">${priceChangeSymbol}${product.priceChange}%</span>
                </div>
                <div class="product-actions">
                    <button class="btn view-details-btn" data-id="${product.id}">Ver Detalhes</button>
                    <button class="btn btn-outline alert-btn" data-id="${product.id}">
                        <i class="fas fa-bell"></i>
                    </button>
                </div>
            </div>
        `;
        
        productsContainer.appendChild(productCard);
    });
    
    // Adicionar event listeners aos produtos
    addProductEventListeners();
}

// Função para adicionar event listeners aos produtos
function addProductEventListeners() {
    // Botões de detalhes
    document.querySelectorAll('.view-details-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            openProductModal(productId);
        });
    });
    
    // Botões de alerta
    document.querySelectorAll('.alert-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const product = products.find(p => p.id === productId);
            if (product) {
                alert(`Alerta adicionado para ${product.name}!`);
            }
        });
    });
}

// Função para filtrar produtos por categoria
function filterProductsByCategory(category) {
    if (category === 'all') {
        return products;
    }
    return products.filter(product => product.category === category);
}

// Função para atualizar contadores de categoria
function updateCategoryCounts() {
    const categories = ['all', 'processador', 'placa-video', 'memoria', 'armazenamento', 'outros'];
    
    categories.forEach(category => {
        const count = category === 'all' 
            ? products.length 
            : products.filter(product => product.category === category).length;
        
        const categoryElement = document.querySelector(`.category-card[data-category="${category}"] .category-count`);
        if (categoryElement) {
            categoryElement.textContent = `${count} produto${count !== 1 ? 's' : ''}`;
        }
    });
}

// Função para executar busca
function performSearch() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase().trim();
    const currentCategory = document.querySelector('.category-card.active')?.getAttribute('data-category') || 'all';
    
    let productsToSearch = currentCategory === 'all' ? products : filterProductsByCategory(currentCategory);
    
    if (searchTerm === '') {
        renderProducts(productsToSearch);
    } else {
        const filteredProducts = productsToSearch.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.store.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
        renderProducts(filteredProducts);
    }
}

// Função para validar email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Configurar filtros de categoria
function setupCategoryFilters() {
    // Filtro por cards de categoria
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            setActiveCategory(category);
            const filteredProducts = filterProductsByCategory(category);
            renderProducts(filteredProducts);
        });
    });
    
    // Filtro por select
    document.getElementById('category-select').addEventListener('change', function() {
        const category = this.value;
        setActiveCategory(category);
        const filteredProducts = filterProductsByCategory(category);
        renderProducts(filteredProducts);
    });
}

// Definir categoria ativa
function setActiveCategory(category) {
    // Remover classe active de todos os cards
    document.querySelectorAll('.category-card').forEach(c => {
        c.classList.remove('active');
    });
    
    // Adicionar classe active ao card correspondente
    const activeCard = document.querySelector(`.category-card[data-category="${category}"]`);
    if (activeCard) {
        activeCard.classList.add('active');
    }
    
    // Atualizar o select
    document.getElementById('category-select').value = category;
}

// Configurar busca
function setupSearch() {
    document.getElementById('search-button').addEventListener('click', performSearch);
    document.getElementById('search-input').addEventListener('keyup', function(e) {
        if (e.key === 'Enter') performSearch();
    });
}

// Configurar formulário de alerta
function setupAlertForm() {
    document.getElementById('alert-button').addEventListener('click', function() {
        const product = document.getElementById('product').value.trim();
        const targetPrice = document.getElementById('target-price').value.trim();
        const email = document.getElementById('email').value.trim();
        
        if (product && targetPrice && email) {
            if (validateEmail(email)) {
                alert(`Alerta cadastrado!\nProduto: ${product}\nPreço Alvo: R$ ${targetPrice}\nE-mail: ${email}`);
                // Limpar formulário
                document.getElementById('product').value = '';
                document.getElementById('target-price').value = '';
                document.getElementById('email').value = '';
            } else {
                alert('Por favor, insira um e-mail válido.');
            }
        } else {
            alert('Por favor, preencha todos os campos.');
        }
    });
}

// Configurar links de categoria no footer
function setupFooterCategoryLinks() {
    document.querySelectorAll('.footer-column a[data-category]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.getAttribute('data-category');
            
            // Rolar até a seção de produtos
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            
            // Atualizar categoria ativa e filtrar produtos
            setActiveCategory(category);
            const filteredProducts = filterProductsByCategory(category);
            renderProducts(filteredProducts);
        });
    });
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Configurar filtros
    setupCategoryFilters();
    
    // Configurar busca
    setupSearch();
    
    // Configurar formulário de alerta
    setupAlertForm();
    
    // Configurar links do footer
    setupFooterCategoryLinks();
    
    // Renderizar todos os produtos inicialmente
    renderProducts(products);
    updateCategoryCounts();
    
    // Definir categoria "all" como ativa inicialmente
    setActiveCategory('all');
});

// Integração com API (opcional - descomente se necessário)
/*
const API_BASE_URL = 'http://localhost:5000/api';

// Função para carregar produtos da API
async function loadProductsFromAPI(category = 'all') {
    try {
        let url = `${API_BASE_URL}/products`;
        if (category !== 'all') {
            url += `?category=${category}`;
        }
        
        const response = await fetch(url);
        const productsFromAPI = await response.json();
        renderProducts(productsFromAPI);
        updateCategoryCounts();
    } catch (error) {
        console.error('Erro ao carregar produtos da API:', error);
        // Fallback para dados locais
        const filteredProducts = filterProductsByCategory(category);
        renderProducts(filteredProducts);
    }
}

// Para usar a API, substitua as chamadas de filterProductsByCategory por loadProductsFromAPI
*/