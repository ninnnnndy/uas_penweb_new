// Sportivo E-Commerce JavaScript
class SportivoApp {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('sportivoCart')) || [];
        this.products = this.getProductData();
        this.init();
    }

    init() {
        // Initialize cart badge
        this.updateCartBadge();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Load featured products on homepage
        if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
            this.loadFeaturedProducts();
        }
        
        // Load cart page
        if (window.location.pathname.includes('keranjang.html')) {
            this.loadCartPage();
        }
        
        // Setup add to cart buttons
        setTimeout(() => this.setupAddToCartButtons(), 500);
    }

    getProductData() {
        return {
            "olahraga": [
                {
                    id: 1,
                    name: "Raket Badminton Carbon Fiber",
                    description: "Raket carbon fiber ringan untuk pemain menengah, dengan grip ergonomis dan teknologi vibration dampening.",
                    price: 550000,
                    stock: 20,
                    image: "https://i.pinimg.com/736x/0c/1a/ce/0c1ace6e85b2c17290c745c223cc2d67.jpg",
                    category: "olahraga"
                },
                {
                    id: 2,
                    name: "Sepatu Futsal Premium",
                    description: "Sepatu futsal dengan bantalan kaki yang nyaman, tahan lama, dan cocok untuk bermain di lapangan keramik.",
                    price: 320000,
                    stock: 15,
                    image: "https://i.pinimg.com/1200x/f2/e4/87/f2e487915638c642db74ae63d269e0d4.jpg",
                    category: "olahraga"
                },
                {
                    id: 3,
                    name: "Bola Basket Official",
                    description: "Bola basket standar profesional dengan material kulit sintetis, cocok untuk indoor dan outdoor.",
                    price: 100000,
                    stock: 25,
                    image: "https://i.pinimg.com/736x/56/71/32/567132eacdcce7c19ae8646fbe142ff9.jpg",
                    category: "olahraga"
                },
                {
                    id: 4,
                    name: "Matras Yoga Anti Slip",
                    description: "Matras yoga tebal dengan permukaan anti slip, mudah dibersihkan dan dilengkapi tas carrier.",
                    price: 95000,
                    stock: 30,
                    image: "https://i.pinimg.com/1200x/2b/eb/cf/2bebcf646481a3327494ce2cd190cf2e.jpg",
                    category: "olahraga"
                },
                {
                    id: 5,
                    name: "Tali Skipping Speed",
                    description: "Tali skipping dengan bearing halus untuk putaran cepat, adjustable length dan grip ergonomis.",
                    price: 45000,
                    stock: 40,
                    image: "https://i.pinimg.com/1200x/93/5d/d7/935dd79b72c664e8f638aec14c0d3b6c.jpg",
                    category: "olahraga"
                },
                {
                    id: 6,
                    name: "Net Badminton Professional",
                    description: "Net badminton berkualitas tinggi dengan kawat tahan lama dan desain yang kuat.",
                    price: 95000,
                    stock: 30,
                    image: "https://i.pinimg.com/736x/b6/53/06/b6530648cb3e43f6d98835e25340b3fb.jpg",
                    category: "olahraga"
                }
            ],
            "fitness": [
                {
                    id: 7,
                    name: "Dumbbell Set 5kg",
                    description: "Dumbbell besi dengan berat 5kg, cocok untuk latihan kekuatan dan toning otot.",
                    price: 80000,
                    stock: 20,
                    image: "https://i.pinimg.com/736x/a2/dc/6f/a2dc6f558fa877b4be1bdc1cef151031.jpg",
                    category: "fitness"
                },
                {
                    id: 8,
                    name: "Treadmill Elektrik",
                    description: "Treadmill elektrik dengan kecepatan hingga 20 km/jam, dilengkapi layar LCD dan fitur pelatihan.",
                    price: 2500000,
                    stock: 15,
                    image: "https://i.pinimg.com/1200x/12/82/7e/12827e91de4a5f56583586e3d2e34275.jpg",
                    category: "fitness"
                },
                {
                    id: 9,
                    name: "Sit-ups Assistant Device",
                    description: "Sit-ups Assistant Device Gym Fitness Workout Exercise, alat bantu sit-ups.",
                    price: 800000,
                    stock: 25,
                    image: "https://i.pinimg.com/1200x/4e/80/20/4e8020e1ec961bdcf5c24c3ac6acb02a.jpg",
                    category: "fitness"
                },
                {
                    id: 10,
                    name: "Hand Grip Strengthener",
                    description: "Boomiboo Hand Grip Strengthener untuk meningkatkan kekuatan tangan dan pergelangan.",
                    price: 150000,
                    stock: 30,
                    image: "https://i.pinimg.com/736x/99/a0/e9/99a0e97a96ced9c5efac76e3169da3e1.jpg",
                    category: "fitness"
                },
                {
                    id: 11,
                    name: "Mini Stepper Air Climber",
                    description: "Mini stepper dengan display monitor untuk latihan kardio dan penguatan otot tubuh bagian bawah.",
                    price: 1000000,
                    stock: 40,
                    image: "https://down-id.img.susercontent.com/file/id-11134207-7r98o-lkyv9269ctfc2f@resize_w900_nl.webp",
                    category: "fitness"
                },
                {
                    id: 12,
                    name: "Yoga Ball Professional",
                    description: "Sangat baik untuk beragam latihan aktif seperti yoga, Pilates, dan banyak lagi. Dilengkapi dengan pompa inflasi.",
                    price: 200000,
                    stock: 30,
                    image: "https://i.pinimg.com/1200x/4b/66/69/4b666925f275b61c387fbf7d8603d912.jpg",
                    category: "fitness"
                }
            ]
        };
    }

    setupEventListeners() {
        // Cart badge click event
        document.addEventListener('click', (e) => {
            if (e.target.closest('.nav-link') && e.target.closest('.nav-link').href.includes('keranjang.html')) {
                e.preventDefault();
                window.location.href = 'keranjang.html';
            }
        });
    }

    setupAddToCartButtons() {
        // Setup event delegation for add to cart buttons
        document.addEventListener('click', (e) => {
            const addToCartBtn = e.target.closest('.btn-add-cart');
            if (addToCartBtn) {
                e.preventDefault();
                const productCard = addToCartBtn.closest('.product-card');
                if (productCard) {
                    this.addProductToCart(productCard);
                }
            }
        });
    }

    addProductToCart(productCard) {
        // Extract product data from the card
        const productName = productCard.querySelector('.card-title')?.textContent.trim() || 'Produk';
        const productPrice = parseInt(productCard.querySelector('.price')?.textContent.replace('Rp', '').replace(/\./g, '').trim() || '0');
        const productStock = parseInt(productCard.querySelector('.badge-stock')?.textContent.replace('Stok:', '').trim() || '0');
        const productImage = productCard.querySelector('img')?.src || '';
        
        // Check if product exists in our data
        let productData = null;
        Object.values(this.products).forEach(category => {
            category.forEach(product => {
                if (product.name === productName) {
                    productData = product;
                }
            });
        });
        
        if (!productData) {
            // Create new product object
            productData = {
                id: Date.now(),
                name: productName,
                price: productPrice,
                stock: productStock,
                image: productImage,
                quantity: 1
            };
        }
        
        // Check if product already in cart
        const existingProduct = this.cart.find(item => item.name === productData.name);
        
        if (existingProduct) {
            if (existingProduct.quantity < existingProduct.stock) {
                existingProduct.quantity++;
                this.showNotification(`${productData.name} ditambahkan ke keranjang!`, 'success');
            } else {
                this.showNotification(`Stok ${productData.name} hanya tersisa ${existingProduct.stock}`, 'error');
                return;
            }
        } else {
            productData.quantity = 1;
            this.cart.push(productData);
            this.showNotification(`${productData.name} ditambahkan ke keranjang!`, 'success');
        }
        
        this.saveCart();
        this.updateCartBadge();
    }

    saveCart() {
        localStorage.setItem('sportivoCart', JSON.stringify(this.cart));
    }

    updateCartBadge() {
        const cartBadges = document.querySelectorAll('#cartBadge');
        const totalItems = this.cart.reduce((total, item) => total + item.quantity, 0);
        
        cartBadges.forEach(badge => {
            badge.textContent = totalItems;
            badge.style.display = totalItems > 0 ? 'inline-block' : 'none';
        });
    }

    showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `alert alert-${type === 'error' ? 'danger' : 'success'} alert-dismissible fade show position-fixed`;
        notification.style.cssText = `
            top: 20px;
            right: 20px;
            z-index: 9999;
            min-width: 300px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        notification.innerHTML = `
            <div class="d-flex align-items-center">
                <i class="bi ${type === 'error' ? 'bi-exclamation-triangle' : 'bi-check-circle'} me-2"></i>
                <div>${message}</div>
            </div>
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }

    loadFeaturedProducts() {
        const container = document.getElementById('featuredProducts');
        if (!container) return;
        
        // Take first 3 products from olahraga category
        const featuredProducts = this.products.olahraga.slice(0, 3);
        
        container.innerHTML = featuredProducts.map(product => `
            <div class="col-md-4">
                <div class="product-card">
                    <div class="card">
                        <img src="${product.image}" class="card-img-top" alt="${product.name}">
                        <div class="card-body">
                            <h5 class="card-title">${product.name}</h5>
                            <p class="card-text">${product.description}</p>
                        </div>
                        <div class="product-price">
                            <span class="price">Rp ${product.price.toLocaleString('id-ID')}</span>
                            <span class="badge-stock">Stok: ${product.stock}</span>
                        </div>
                        <div class="p-3">
                            <button class="btn-add-cart" data-product-id="${product.id}">
                                <i class="bi bi-cart-plus"></i> Tambah ke Keranjang
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    loadCartPage() {
        const cartContent = document.getElementById('cartContent');
        const emptyCart = document.getElementById('emptyCart');
        const cartItemsContainer = document.getElementById('cartItemsContainer');
        
        if (!cartContent || !emptyCart || !cartItemsContainer) return;
        
        if (this.cart.length === 0) {
            cartContent.style.display = 'none';
            emptyCart.style.display = 'block';
            return;
        }
        
        cartContent.style.display = 'block';
        emptyCart.style.display = 'none';
        
        // Render cart items
        this.renderCartItems(cartItemsContainer);
        
        // Update summary
        this.updateCartSummary();
        
        // Setup cart item listeners
        this.setupCartItemListeners();
    }

    renderCartItems(container) {
        container.innerHTML = this.cart.map(item => `
            <div class="cart-item p-3 mb-3" data-id="${item.id}">
                <div class="row align-items-center">
                    <div class="col-md-2">
                        <img src="${item.image}" 
                             class="cart-item-image" 
                             alt="${item.name}">
                    </div>
                    <div class="col-md-5">
                        <h6 class="mb-1">${item.name}</h6>
                        <p class="text-muted small mb-0">${item.description || 'Produk berkualitas dari Sportivo'}</p>
                        <div class="mt-2">
                            <span class="badge bg-light text-dark">Stok: <span class="stock-count">${item.stock}</span></span>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="input-group quantity-control">
                            <button class="btn btn-outline-secondary quantity-decrease" type="button">-</button>
                            <input type="text" class="form-control text-center quantity-input" value="${item.quantity}" readonly>
                            <button class="btn btn-outline-secondary quantity-increase" type="button">+</button>
                        </div>
                    </div>
                    <div class="col-md-2 text-end">
                        <h6 class="mb-0 item-total-price">Rp ${(item.price * item.quantity).toLocaleString('id-ID')}</h6>
                        <button class="btn btn-link text-danger btn-sm p-0 remove-item">
                            <i class="bi bi-trash"></i> Hapus
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    setupCartItemListeners() {
        // Quantity decrease
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('quantity-decrease')) {
                const itemElement = e.target.closest('.cart-item');
                const itemId = parseInt(itemElement.dataset.id);
                const item = this.cart.find(item => item.id === itemId);
                
                if (item && item.quantity > 1) {
                    item.quantity--;
                    this.saveCart();
                    this.updateCartBadge();
                    this.loadCartPage();
                }
            }
        });
        
        // Quantity increase
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('quantity-increase')) {
                const itemElement = e.target.closest('.cart-item');
                const itemId = parseInt(itemElement.dataset.id);
                const item = this.cart.find(item => item.id === itemId);
                
                if (item && item.quantity < item.stock) {
                    item.quantity++;
                    this.saveCart();
                    this.updateCartBadge();
                    this.loadCartPage();
                } else if (item) {
                    this.showNotification(`Stok ${item.name} hanya tersisa ${item.stock}`, 'error');
                }
            }
        });
        
        // Remove item
        document.addEventListener('click', (e) => {
            if (e.target.closest('.remove-item')) {
                const itemElement = e.target.closest('.cart-item');
                const itemId = parseInt(itemElement.dataset.id);
                
                if (confirm('Apakah Anda yakin ingin menghapus item ini dari keranjang?')) {
                    this.cart = this.cart.filter(item => item.id !== itemId);
                    this.saveCart();
                    this.updateCartBadge();
                    this.loadCartPage();
                }
            }
        });
    }

    updateCartSummary() {
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        const tax = subtotal * 0.1;
        const shipping = subtotal > 300000 ? 0 : 20000;
        const total = subtotal + tax + shipping;
        
        // Update summary elements
        const totalItemsElement = document.getElementById('totalItems');
        const subtotalElement = document.getElementById('subtotal');
        const taxElement = document.getElementById('tax');
        const shippingElement = document.getElementById('shippingCost');
        const totalElement = document.getElementById('totalPrice');
        
        if (totalItemsElement) totalItemsElement.textContent = totalItems;
        if (subtotalElement) subtotalElement.textContent = `Rp ${subtotal.toLocaleString('id-ID')}`;
        if (taxElement) taxElement.textContent = `Rp ${tax.toLocaleString('id-ID')}`;
        if (shippingElement) {
            shippingElement.textContent = shipping === 0 ? 'Gratis' : `Rp ${shipping.toLocaleString('id-ID')}`;
            shippingElement.className = shipping === 0 ? 'text-success' : '';
        }
        if (totalElement) totalElement.textContent = `Rp ${total.toLocaleString('id-ID')}`;
        
        // Checkout button
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                if (this.cart.length === 0) {
                    this.showNotification('Keranjang belanja kosong. Silakan tambahkan produk terlebih dahulu.', 'error');
                    return;
                }
                
                const summary = `
                    Ringkasan Pesanan:
                    -----------------
                    Subtotal (${totalItems} item): Rp ${subtotal.toLocaleString('id-ID')}
                    Pajak (10%): Rp ${tax.toLocaleString('id-ID')}
                    Pengiriman: ${shipping === 0 ? 'Gratis' : 'Rp ' + shipping.toLocaleString('id-ID')}
                    -----------------
                    Total: Rp ${total.toLocaleString('id-ID')}
                    -----------------
                    Lanjutkan ke pembayaran?
                `;
                
                if (confirm(summary)) {
                    this.showNotification('Terima kasih! Anda akan diarahkan ke halaman pembayaran.', 'success');
                    // Simulasi redirect ke halaman pembayaran
                    setTimeout(() => {
                        alert('Pembayaran berhasil! Terima kasih telah berbelanja di Sportivo.');
                        this.cart = [];
                        this.saveCart();
                        this.updateCartBadge();
                        this.loadCartPage();
                    }, 1000);
                }
            });
        }
    }

    formatRupiah(amount) {
        return 'Rp ' + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.sportivoApp = new SportivoApp();
});