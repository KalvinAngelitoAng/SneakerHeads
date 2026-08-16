// Wool Sneakers E-commerce - Main JavaScript
// Handles cart functionality, product filtering, and UI interactions

class WoolSneakersApp {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('woolCart')) || [];
        this.products = this.initializeProducts();
        this.filters = {
            size: [],
            color: [],
            priceRange: [0, 200],
            style: []
        };
        this.init();
    }

    init() {
        this.updateCartCounter();
        this.initializeEventListeners();
        this.initializeAnimations();
        
        // Page-specific initialization
        if (document.getElementById('product-grid')) {
            this.initializeProductPage();
        }
        if (document.getElementById('cart-items')) {
            this.initializeCartPage();
        }
        if (document.getElementById('brand-timeline')) {
            this.initializeBrandPage();
        }
    }

    initializeProducts() {
        return [
            {
                id: 1,
                name: "Urban Wooler",
                color: "Navy",
                price: 135,
                style: "Urban",
                image: "https://kimi-web-img.moonshot.cn/img/neemans.com/5a91af01683e91101d13762ee9284ad8613ab10e.jpg",
                sizes: [7, 8, 9, 10, 11, 12],
                description: "Classic urban sneaker crafted from premium merino wool"
            },
            {
                id: 2,
                name: "Urban Wooler",
                color: "Oat",
                price: 135,
                style: "Urban",
                image: "https://kimi-web-img.moonshot.cn/img/media-photos.depop.com/cc3cacbef3fbdb393db8ed1489ed142198cf0be6.jpg",
                sizes: [7, 8, 9, 10, 11],
                description: "Neutral everyday wear in sustainable wool"
            },
            {
                id: 3,
                name: "Urban Wooler",
                color: "Mist Grey",
                price: 135,
                style: "Urban",
                image: "https://kimi-web-img.moonshot.cn/img/cdn.shopify.com/ce4e9fc73b95a76cad39bbccfd0824433a8435d2.png",
                sizes: [8, 9, 10, 11, 12],
                description: "Modern grey tone for urban environments"
            },
            {
                id: 4,
                name: "Urban Wooler",
                color: "Sage",
                price: 135,
                style: "Urban",
                image: "https://kimi-web-img.moonshot.cn/img/www.allbirds.co.uk/133285c9aa235962378ab3b170f4b6059eca2f10.png",
                sizes: [7, 8, 9, 10, 11],
                description: "Natural green accent with organic appeal"
            },
            {
                id: 5,
                name: "Trail Runner",
                color: "Forest",
                price: 165,
                style: "Trail",
                image: "https://kimi-web-img.moonshot.cn/img/assets.newatlas.com/10eab8a733dbc037b4bba4e2f1002629a30b477d",
                sizes: [7, 8, 9, 10, 11, 12, 13],
                description: "Outdoor performance with natural traction"
            },
            {
                id: 6,
                name: "Trail Runner",
                color: "Desert",
                price: 165,
                style: "Trail",
                image: "https://kimi-web-img.moonshot.cn/img/woolenclogs.com/2a2b9b6cf3ac1b2055613311940651fe6e693d21.webp",
                sizes: [8, 9, 10, 11, 12],
                description: "Warm terrain colors for outdoor adventures"
            },
            {
                id: 7,
                name: "Trail Runner",
                color: "Midnight",
                price: 165,
                style: "Trail",
                image: "https://kimi-web-img.moonshot.cn/img/i.ebayimg.com/f3a249cd6a22451d8442ff459aec80c9d1a23aff.jpg",
                sizes: [7, 8, 9, 10, 11, 12],
                description: "Night running safety with reflective details"
            },
            {
                id: 8,
                name: "Trail Runner",
                color: "Glacier",
                price: 165,
                style: "Trail",
                image: "https://kimi-web-img.moonshot.cn/img/sourcingjournal.com/5aec5575a1ef981ddf5a088bd0599f87db1163dd.jpg",
                sizes: [8, 9, 10, 11, 12, 13],
                description: "Cold weather performance with thermal regulation"
            },
            {
                id: 9,
                name: "Urban Knit",
                color: "Charcoal",
                price: 145,
                style: "Knit",
                image: "https://kimi-web-img.moonshot.cn/img/harmony783.com/b269c9e8c43041eebc49e39c1d87a723311dc555.jpg",
                sizes: [7, 8, 9, 10, 11],
                description: "Sophisticated knit pattern in dark charcoal"
            },
            {
                id: 10,
                name: "Urban Knit",
                color: "Cream",
                price: 145,
                style: "Knit",
                image: "https://kimi-web-img.moonshot.cn/img/woolenclogs.com/104c35b194c15f3cf31f183069c6a4b67a105d33.webp",
                sizes: [8, 9, 10, 11, 12],
                description: "Light knit texture with premium comfort"
            },
            {
                id: 11,
                name: "Urban Knit",
                color: "Taupe",
                price: 145,
                style: "Knit",
                image: "https://kimi-web-img.moonshot.cn/img/www.rerun.allbirds.com/0e415da0a682ff665042c90f730f0435ff90416a.jpg",
                sizes: [7, 8, 9, 10, 11, 12],
                description: "Neutral knit option for versatile styling"
            },
            {
                id: 12,
                name: "Urban Knit",
                color: "Olive",
                price: 145,
                style: "Knit",
                image: "https://kimi-web-img.moonshot.cn/img/royalapac.com/966519e0dfd874f98413e5277e6cf91a15v33875.jpg",
                sizes: [8, 9, 10, 11],
                description: "Earth tone knit with natural appeal"
            }
        ];
    }

    initializeEventListeners() {
        // Cart functionality
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart')) {
                this.handleAddToCart(e);
            }
            if (e.target.classList.contains('remove-from-cart')) {
                this.handleRemoveFromCart(e);
            }
            if (e.target.classList.contains('quantity-btn')) {
                this.handleQuantityChange(e);
            }
        });

        // Filter functionality
        const filterInputs = document.querySelectorAll('.filter-input');
        filterInputs.forEach(input => {
            input.addEventListener('change', () => this.handleFilterChange());
        });

        // Modal functionality
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('quick-view')) {
                this.openQuickView(e.target.dataset.productId);
            }
            if (e.target.classList.contains('modal-close')) {
                this.closeModal();
            }
        });

        // Smooth scrolling for navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    initializeAnimations() {
        // Initialize Anime.js animations
        if (typeof anime !== 'undefined') {
            // Hero text animation
            anime({
                targets: '.hero-title',
                opacity: [0, 1],
                translateY: [30, 0],
                duration: 1000,
                delay: 300,
                easing: 'easeOutQuart'
            });

            // Product card animations
            anime({
                targets: '.product-card',
                opacity: [0, 1],
                translateY: [20, 0],
                duration: 600,
                delay: anime.stagger(100),
                easing: 'easeOutQuart'
            });
        }
    }

    handleAddToCart(e) {
        const productId = parseInt(e.target.dataset.productId);
        const size = e.target.parentElement.querySelector('.size-select')?.value || '9';
        const product = this.products.find(p => p.id === productId);
        
        if (product) {
            const existingItem = this.cart.find(item => item.id === productId && item.size === size);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                this.cart.push({
                    ...product,
                    size: size,
                    quantity: 1
                });
            }
            
            this.saveCart();
            this.updateCartCounter();
            this.showCartNotification(product.name);
        }
    }

    handleRemoveFromCart(e) {
        const productId = parseInt(e.target.dataset.productId);
        const size = e.target.dataset.size;
        
        this.cart = this.cart.filter(item => !(item.id === productId && item.size === size));
        this.saveCart();
        this.updateCartCounter();
        
        if (document.getElementById('cart-items')) {
            this.renderCart();
        }
    }

    handleQuantityChange(e) {
        const productId = parseInt(e.target.dataset.productId);
        const size = e.target.dataset.size;
        const change = e.target.classList.contains('increase') ? 1 : -1;
        
        const item = this.cart.find(item => item.id === productId && item.size === size);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.cart = this.cart.filter(cartItem => !(cartItem.id === productId && cartItem.size === size));
            }
        }
        
        this.saveCart();
        this.updateCartCounter();
        
        if (document.getElementById('cart-items')) {
            this.renderCart();
        }
    }

    handleFilterChange() {
        // Collect filter values
        this.filters.size = Array.from(document.querySelectorAll('input[name="size"]:checked')).map(cb => parseInt(cb.value));
        this.filters.color = Array.from(document.querySelectorAll('input[name="color"]:checked')).map(cb => cb.value);
        this.filters.style = Array.from(document.querySelectorAll('input[name="style"]:checked')).map(cb => cb.value);
        
        // Apply filters
        this.filterProducts();
    }

    filterProducts() {
        let filteredProducts = this.products;
        
        // Size filter
        if (this.filters.size.length > 0) {
            filteredProducts = filteredProducts.filter(product => 
                product.sizes.some(size => this.filters.size.includes(size))
            );
        }
        
        // Color filter
        if (this.filters.color.length > 0) {
            filteredProducts = filteredProducts.filter(product => 
                this.filters.color.includes(product.color.toLowerCase())
            );
        }
        
        // Style filter
        if (this.filters.style.length > 0) {
            filteredProducts = filteredProducts.filter(product => 
                this.filters.style.includes(product.style.toLowerCase())
            );
        }
        
        this.renderProducts(filteredProducts);
    }

    renderProducts(products = this.products) {
        const container = document.getElementById('product-grid');
        if (!container) return;
        
        container.innerHTML = products.map(product => `
            <div class="product-card bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div class="aspect-square overflow-hidden">
                    <img src="${product.image}" alt="${product.name} - ${product.color}" 
                         class="w-full h-full object-cover hover:scale-105 transition-transform duration-300">
                </div>
                <div class="p-6">
                    <h3 class="text-lg font-medium text-gray-900 mb-1">${product.name}</h3>
                    <p class="text-sm text-gray-500 mb-2">${product.color}</p>
                    <p class="text-sm text-gray-600 mb-4">${product.description}</p>
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-xl font-semibold text-gray-900">$${product.price}</span>
                        <select class="size-select border border-gray-300 rounded-md px-3 py-1 text-sm">
                            ${product.sizes.map(size => `<option value="${size}">Size ${size}</option>`).join('')}
                        </select>
                    </div>
                    <div class="flex gap-2">
                        <button class="quick-view flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-md text-sm hover:bg-gray-200 transition-colors" 
                                data-product-id="${product.id}">Quick View</button>
                        <button class="add-to-cart flex-1 bg-gray-900 text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800 transition-colors" 
                                data-product-id="${product.id}">Add to Cart</button>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Re-initialize animations for new products
        if (typeof anime !== 'undefined') {
            anime({
                targets: '.product-card',
                opacity: [0, 1],
                translateY: [20, 0],
                duration: 600,
                delay: anime.stagger(100),
                easing: 'easeOutQuart'
            });
        }
    }

    renderCart() {
        const container = document.getElementById('cart-items');
        if (!container) return;
        
        if (this.cart.length === 0) {
            container.innerHTML = `
                <div class="text-center py-12">
                    <p class="text-gray-500 text-lg mb-4">Your cart is empty</p>
                    <a href="products.html" class="bg-gray-900 text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors">Continue Shopping</a>
                </div>
            `;
            return;
        }
        
        container.innerHTML = this.cart.map(item => `
            <div class="flex items-center gap-4 p-6 border-b border-gray-200">
                <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-md">
                <div class="flex-1">
                    <h3 class="text-lg font-medium text-gray-900">${item.name}</h3>
                    <p class="text-sm text-gray-500">${item.color} • Size ${item.size}</p>
                    <p class="text-lg font-semibold text-gray-900">$${item.price}</p>
                </div>
                <div class="flex items-center gap-2">
                    <button class="quantity-btn decrease w-8 h-8 rounded-md border border-gray-300 flex items-center justify-center hover:bg-gray-100" 
                            data-product-id="${item.id}" data-size="${item.size}">-</button>
                    <span class="w-8 text-center">${item.quantity}</span>
                    <button class="quantity-btn increase w-8 h-8 rounded-md border border-gray-300 flex items-center justify-center hover:bg-gray-100" 
                            data-product-id="${item.id}" data-size="${item.size}">+</button>
                </div>
                <button class="remove-from-cart text-red-600 hover:text-red-800 ml-4" 
                        data-product-id="${item.id}" data-size="${item.size}">Remove</button>
            </div>
        `).join('');
        
        this.updateCartSummary();
    }

    updateCartSummary() {
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shipping = subtotal > 100 ? 0 : 10;
        const tax = subtotal * 0.08;
        const total = subtotal + shipping + tax;
        
        const summaryContainer = document.getElementById('cart-summary');
        if (summaryContainer) {
            summaryContainer.innerHTML = `
                <div class="bg-gray-50 p-6 rounded-lg">
                    <h3 class="text-lg font-semibold mb-4">Order Summary</h3>
                    <div class="space-y-2 mb-4">
                        <div class="flex justify-between">
                            <span>Subtotal</span>
                            <span>$${subtotal.toFixed(2)}</span>
                        </div>
                        <div class="flex justify-between">
                            <span>Shipping</span>
                            <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
                        </div>
                        <div class="flex justify-between">
                            <span>Tax</span>
                            <span>$${tax.toFixed(2)}</span>
                        </div>
                        <hr class="my-2">
                        <div class="flex justify-between font-semibold text-lg">
                            <span>Total</span>
                            <span>$${total.toFixed(2)}</span>
                        </div>
                    </div>
                    <button class="w-full bg-gray-900 text-white py-3 rounded-md hover:bg-gray-800 transition-colors">
                        Proceed to Checkout
                    </button>
                </div>
            `;
        }
    }

    openQuickView(productId) {
        const product = this.products.find(p => p.id === parseInt(productId));
        if (!product) return;
        
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        modal.innerHTML = `
            <div class="bg-white rounded-lg max-w-2xl w-full mx-4 max-h-screen overflow-y-auto">
                <div class="p-6">
                    <div class="flex justify-between items-center mb-4">
                        <h2 class="text-2xl font-semibold">${product.name}</h2>
                        <button class="modal-close text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
                    </div>
                    <div class="grid md:grid-cols-2 gap-6">
                        <img src="${product.image}" alt="${product.name}" class="w-full aspect-square object-cover rounded-md">
                        <div>
                            <p class="text-lg text-gray-600 mb-2">${product.color}</p>
                            <p class="text-gray-700 mb-4">${product.description}</p>
                            <p class="text-2xl font-semibold mb-4">$${product.price}</p>
                            <div class="mb-4">
                                <label class="block text-sm font-medium mb-2">Size</label>
                                <select class="size-select w-full border border-gray-300 rounded-md px-3 py-2">
                                    ${product.sizes.map(size => `<option value="${size}">Size ${size}</option>`).join('')}
                                </select>
                            </div>
                            <button class="add-to-cart w-full bg-gray-900 text-white py-3 rounded-md hover:bg-gray-800 transition-colors" 
                                    data-product-id="${product.id}">Add to Cart</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal functionality
        modal.querySelector('.modal-close').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    }

    closeModal() {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) {
            document.body.removeChild(modal);
        }
    }

    updateCartCounter() {
        const counter = document.getElementById('cart-counter');
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        if (counter) {
            counter.textContent = totalItems;
            counter.style.display = totalItems > 0 ? 'block' : 'none';
        }
    }

    showCartNotification(productName) {
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-md shadow-lg z-50';
        notification.textContent = `${productName} added to cart!`;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 3000);
    }

    saveCart() {
        localStorage.setItem('woolCart', JSON.stringify(this.cart));
    }

    // Page-specific initialization
    initializeProductPage() {
        this.renderProducts();
        this.initializeFilters();
    }

    initializeCartPage() {
        this.renderCart();
    }

    initializeBrandPage() {
        this.initializeTimeline();
        this.initializeSustainabilityChart();
    }

    initializeFilters() {
        // Initialize filter UI state
        const urlParams = new URLSearchParams(window.location.search);
        urlParams.forEach((value, key) => {
            const input = document.querySelector(`input[name="${key}"][value="${value}"]`);
            if (input) {
                input.checked = true;
            }
        });
        
        this.handleFilterChange();
    }

    initializeTimeline() {
        // Timeline interaction
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach(item => {
            item.addEventListener('click', () => {
                item.classList.toggle('expanded');
            });
        });
    }

    initializeSustainabilityChart() {
        if (typeof echarts !== 'undefined' && document.getElementById('sustainability-chart')) {
            const chart = echarts.init(document.getElementById('sustainability-chart'));
            
            const option = {
                color: ['#A8B5A0', '#E8DCC6', '#B8B2A5'],
                tooltip: {
                    trigger: 'item'
                },
                series: [{
                    name: 'Carbon Footprint',
                    type: 'pie',
                    radius: '70%',
                    data: [
                        { value: 60, name: 'Reduced Emissions' },
                        { value: 25, name: 'Renewable Materials' },
                        { value: 15, name: 'Sustainable Packaging' }
                    ],
                    emphasis: {
                        itemStyle: {
                            shadowBlur: 10,
                            shadowOffsetX: 0,
                            shadowColor: 'rgba(0, 0, 0, 0.5)'
                        }
                    }
                }]
            };
            
            chart.setOption(option);
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.woolApp = new WoolSneakersApp();
});

// Background animation with p5.js
function setup() {
    if (document.getElementById('hero-canvas')) {
        const canvas = createCanvas(windowWidth, windowHeight);
        canvas.parent('hero-canvas');
        canvas.style('position', 'absolute');
        canvas.style('top', '0');
        canvas.style('left', '0');
        canvas.style('z-index', '-1');
    }
}

function draw() {
    if (document.getElementById('hero-canvas')) {
        clear();
        
        // Draw floating wool fibers
        for (let i = 0; i < 20; i++) {
            let x = (frameCount * 0.5 + i * 100) % (width + 100);
            let y = 100 + sin(frameCount * 0.01 + i) * 50;
            let alpha = map(sin(frameCount * 0.02 + i), -1, 1, 20, 60);
            
            fill(232, 220, 198, alpha); // Oat color with transparency
            noStroke();
            ellipse(x, y, 3, 8);
        }
    }
}

function windowResized() {
    if (document.getElementById('hero-canvas')) {
        resizeCanvas(windowWidth, windowHeight);
    }
}