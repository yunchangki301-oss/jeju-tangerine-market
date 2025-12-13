// ============================================
// 귤 쇼핑몰 - JavaScript Application
// ============================================

// Product Data
const products = [
  {
    id: 1,
    name: '프리미엄 노지감귤',
    category: '감귤',
    description: '달콤하고 새콤한 제주 노지감귤 3kg',
    price: 25000,
    originalPrice: 35000,
    emoji: '🍊',
    badge: 'BEST',
    inStock: true
  },
  {
    id: 2,
    name: '한라봉 세트',
    category: '한라봉',
    description: '꼭지가 도톰한 프리미엄 한라봉 2kg',
    price: 38000,
    originalPrice: 48000,
    emoji: '🍊',
    badge: 'NEW',
    inStock: true
  },
  {
    id: 3,
    name: '천혜향 선물세트',
    category: '천혜향',
    description: '향긋한 천혜향 고급 선물세트 2kg',
    price: 45000,
    originalPrice: 55000,
    emoji: '🍊',
    badge: 'GIFT',
    inStock: true
  },
  {
    id: 4,
    name: '레드향 스페셜',
    category: '레드향',
    description: '新품종! 달콤 쫀득한 레드향 2kg',
    price: 42000,
    originalPrice: 52000,
    emoji: '🍊',
    badge: 'HOT',
    inStock: true
  },
  {
    id: 5,
    name: '감귤 대용량팩',
    category: '감귤',
    description: '온 가족이 즐기는 대용량 10kg',
    price: 55000,
    originalPrice: 70000,
    emoji: '🍊',
    badge: 'SALE',
    inStock: true
  },
  {
    id: 6,
    name: '황금향 프리미엄',
    category: '황금향',
    description: '희소가치 높은 황금향 1.5kg',
    price: 52000,
    originalPrice: 65000,
    emoji: '🍊',
    badge: '',
    inStock: false
  }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartOverlay = document.getElementById('cartOverlay');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const header = document.getElementById('header');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCart();
  initScrollEffects();
});

// Render Products
function renderProducts() {
  productsGrid.innerHTML = products.map(product => `
    <article class="product-card" data-product-id="${product.id}">
      ${product.badge ? `<span class="product-badge ${!product.inStock ? 'sold-out' : ''}">${product.inStock ? product.badge : '품절'}</span>` : ''}
      <div class="product-image">
        ${product.emoji}
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-footer">
          <div class="product-price">
            ₩${product.price.toLocaleString()}
            ${product.originalPrice ? `<small>₩${product.originalPrice.toLocaleString()}</small>` : ''}
          </div>
          <button 
            class="add-to-cart" 
            onclick="addToCart(${product.id})"
            ${!product.inStock ? 'disabled' : ''}
            aria-label="장바구니에 추가"
          >
            ${product.inStock ? '🛒' : '✕'}
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

// Add to Cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product || !product.inStock) return;
  
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      emoji: product.emoji,
      quantity: 1
    });
  }
  
  saveCart();
  updateCart();
  showToast(`${product.name}이(가) 장바구니에 추가되었습니다`);
}

// Remove from Cart
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCart();
}

// Update Quantity
function updateQuantity(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;
  
  item.quantity += delta;
  
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }
  
  saveCart();
  updateCart();
}

// Update Cart UI
function updateCart() {
  // Update count badge
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
  
  // Update cart items
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>장바구니가 비어있습니다</p>
      </div>
    `;
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₩${(item.price * item.quantity).toLocaleString()}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
            <span class="cart-item-qty">${item.quantity}</span>
            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            <button class="remove-item" onclick="removeFromCart(${item.id})">🗑</button>
          </div>
        </div>
      </div>
    `).join('');
  }
  
  // Update total
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartTotal.textContent = `₩${total.toLocaleString()}`;
}

// Save Cart to LocalStorage
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Toggle Cart Sidebar
function openCart() {
  cartOverlay.classList.add('active');
  cartSidebar.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
  cartOverlay.classList.remove('active');
  cartSidebar.classList.remove('active');
  document.body.style.overflow = '';
}

// Cart Event Listeners
cartBtn.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartSidebar);
cartOverlay.addEventListener('click', closeCartSidebar);

// Checkout
checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('장바구니가 비어있습니다');
    return;
  }
  
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  showToast(`주문이 완료되었습니다! 결제금액: ₩${total.toLocaleString()}`);
  
  cart = [];
  saveCart();
  updateCart();
  closeCartSidebar();
});

// Toast Notification
function showToast(message) {
  toastMessage.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Scroll Effects
function initScrollEffects() {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
