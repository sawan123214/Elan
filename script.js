/*===== MENU SHOW =====*/
const showMenu = (toggleId, navId) => {
    const toggle = document.getElementById(toggleId),
      nav = document.getElementById(navId);
  
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        nav.classList.toggle("show");
      });
    }
  };
  
  showMenu("nav-toggle", "nav-menu");
  
  /*===== REMOVE MENU =====*/
  const navLink = document.querySelectorAll(".nav__link"),
    navMenu = document.getElementById("nav-menu");
  
  function linkAction() {
    navMenu.classList.remove("show");
  }
  
  navLink.forEach(n => n.addEventListener("click", linkAction));
  
  /*===== SCROLL SECTIONS ACTIVE LINK =====*/
  const sections = document.querySelectorAll("section[id]");
  
  window.addEventListener("scroll", scrollActive);
  
  function scrollActive() {
    const scrollY = window.pageYOffset;
  
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 50;
      sectionId = current.getAttribute("id");
  
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document
          .querySelector(".nav__menu a[href*=" + sectionId + "]")
          .classList.add("active");
      } else {
        document
          .querySelector(".nav__menu a[href*=" + sectionId + "]")
          .classList.remove("active");
      }
    });
  }
  
  /*===== CHANGE COLOR HEADER =====*/
  window.onscroll = () => {
    const nav = document.getElementById("header");
    if (this.scrollY >= 200) nav.classList.add("scroll-header");
    else nav.classList.remove("scroll-header");
  };

// ===== BACKEND INTEGRATION =====

// API Configuration
const API_BASE_URL = 'http://localhost:3000/api';
let authToken = localStorage.getItem('authToken');
let currentUser = JSON.parse(localStorage.getItem('currentUser'));

// Utility functions
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  };

  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }

  try {
    const response = await fetch(url, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Authentication functions
const login = async (username, password) => {
  try {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });
    
    authToken = data.token;
    currentUser = data.user;
    
    localStorage.setItem('authToken', authToken);
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    return data;
  } catch (error) {
    throw error;
  }
};

const register = async (username, email, password) => {
  try {
    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password })
    });
    
    authToken = data.token;
    currentUser = data.user;
    
    localStorage.setItem('authToken', authToken);
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    return data;
  } catch (error) {
    throw error;
  }
};

const logout = () => {
  authToken = null;
  currentUser = null;
  localStorage.removeItem('authToken');
  localStorage.removeItem('currentUser');
  updateAuthUI();
};

// Product functions
const getProducts = async (filters = {}) => {
  try {
    const queryParams = new URLSearchParams(filters).toString();
    const endpoint = `/products${queryParams ? `?${queryParams}` : ''}`;
    const data = await apiRequest(endpoint);
    return data.products;
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return [];
  }
};

const getProductById = async (id) => {
  try {
    const data = await apiRequest(`/products/${id}`);
    return data.product;
  } catch (error) {
    console.error('Failed to fetch product:', error);
    return null;
  }
};

// Cart functions
const getCart = async () => {
  try {
    const data = await apiRequest('/cart');
    return data.cart;
  } catch (error) {
    console.error('Failed to fetch cart:', error);
    return { items: [], total: 0, itemCount: 0 };
  }
};

const addToCart = async (productId, quantity = 1, size = 'Default', color = 'Default') => {
  try {
    const data = await apiRequest('/cart/add', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity, size, color })
    });
    updateCartUI(data.cart);
    return data;
  } catch (error) {
    console.error('Failed to add to cart:', error);
    throw error;
  }
};

const updateCartItem = async (itemId, quantity) => {
  try {
    const data = await apiRequest(`/cart/update/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity })
    });
    updateCartUI(data.cart);
    return data;
  } catch (error) {
    console.error('Failed to update cart item:', error);
    throw error;
  }
};

const removeFromCart = async (itemId) => {
  try {
    const data = await apiRequest(`/cart/remove/${itemId}`, {
      method: 'DELETE'
    });
    updateCartUI(data.cart);
    return data;
  } catch (error) {
    console.error('Failed to remove from cart:', error);
    throw error;
  }
};

const clearCart = async () => {
  try {
    const data = await apiRequest('/cart/clear', {
      method: 'DELETE'
    });
    updateCartUI(data.cart);
    return data;
  } catch (error) {
    console.error('Failed to clear cart:', error);
    throw error;
  }
};

// Newsletter functions
const subscribeNewsletter = async (email) => {
  try {
    const data = await apiRequest('/newsletter/subscribe', {
      method: 'POST',
      body: JSON.stringify({ email })
    });
    return data;
  } catch (error) {
    console.error('Failed to subscribe to newsletter:', error);
    throw error;
  }
};

// UI Update functions
const updateAuthUI = () => {
  const navShop = document.querySelector('.nav__shop');
  
  if (currentUser) {
    // Show user info and logout
    navShop.innerHTML = `
      <div class="user-info">
        <span>Welcome, ${currentUser.username}</span>
        <button onclick="logout()" class="logout-btn">Logout</button>
      </div>
      <i class='bx bx-shopping-bag' onclick="showCart()"></i>
    `;
  } else {
    // Show login link
    navShop.innerHTML = `
      <a href="login.html" class="login-link">Login</a>
      <i class='bx bx-shopping-bag' onclick="showCart()"></i>
    `;
  }
};

const updateCartUI = (cart) => {
  const cartIcon = document.querySelector('.bx-shopping-bag');
  if (cartIcon) {
    // Add cart count badge
    let badge = cartIcon.querySelector('.cart-badge');
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'cart-badge';
      cartIcon.appendChild(badge);
    }
    
    if (cart.itemCount > 0) {
      badge.textContent = cart.itemCount;
      badge.style.display = 'block';
    } else {
      badge.style.display = 'none';
    }
  }
};

const showCart = () => {
  if (!currentUser) {
    alert('Please login to view your cart');
    window.location.href = 'login.html';
    return;
  }
  
  // Create cart modal
  const modal = document.createElement('div');
  modal.className = 'cart-modal';
  modal.innerHTML = `
    <div class="cart-content">
      <div class="cart-header">
        <h3>Shopping Cart</h3>
        <button onclick="closeCart()" class="close-btn">&times;</button>
      </div>
      <div class="cart-items" id="cartItems">
        <p>Loading cart...</p>
      </div>
      <div class="cart-footer">
        <div class="cart-total">
          <strong>Total: $<span id="cartTotal">0.00</span></strong>
        </div>
        <button onclick="checkout()" class="checkout-btn">Checkout</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  loadCartItems();
};

const closeCart = () => {
  const modal = document.querySelector('.cart-modal');
  if (modal) {
    modal.remove();
  }
};

const loadCartItems = async () => {
  try {
    const cart = await getCart();
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    
    if (cart.items.length === 0) {
      cartItemsContainer.innerHTML = '<p>Your cart is empty</p>';
      cartTotalElement.textContent = '0.00';
      return;
    }
    
    // Get product details for cart items
    const cartWithDetails = await apiRequest('/cart/details');
    
    cartItemsContainer.innerHTML = cartWithDetails.cart.items.map(item => `
      <div class="cart-item">
        <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img">
        <div class="cart-item-details">
          <h4>${item.product.name}</h4>
          <p>Size: ${item.size} | Color: ${item.color}</p>
          <p>$${item.product.price} x ${item.quantity}</p>
        </div>
        <div class="cart-item-actions">
          <button onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">-</button>
          <span>${item.quantity}</span>
          <button onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
          <button onclick="removeCartItem(${item.id})" class="remove-btn">Remove</button>
        </div>
      </div>
    `).join('');
    
    cartTotalElement.textContent = cartWithDetails.cart.total.toFixed(2);
  } catch (error) {
    console.error('Failed to load cart items:', error);
    document.getElementById('cartItems').innerHTML = '<p>Failed to load cart</p>';
  }
};

const updateCartItemQuantity = async (itemId, quantity) => {
  if (quantity < 1) {
    await removeCartItem(itemId);
  } else {
    await updateCartItem(itemId, quantity);
  }
};

const removeCartItem = async (itemId) => {
  await removeFromCart(itemId);
};

const checkout = () => {
  alert('Checkout functionality would be implemented here');
  // In a real app, this would redirect to a checkout page
};

// Product display functions
const displayProducts = async (containerId, filters = {}) => {
  try {
    const products = await getProducts(filters);
    const container = document.getElementById(containerId);
    
    if (!container) return;
    
    container.innerHTML = products.map(product => `
      <article class="sneaker">
        ${product.sale ? '<div class="sneaker__sale">Sale</div>' : ''}
        <img src="${product.image}" alt="${product.name}" class="sneaker__img">
        <span class="sneaker__name">${product.name}</span>
        <span class="sneaker__preci">$${product.price}</span>
        <button onclick="addToCartFromUI(${product.id})" class="button-light">
          Add to Cart <i class='bx bx-right-arrow-alt button-icon'></i>
        </button>
      </article>
    `).join('');
  } catch (error) {
    console.error('Failed to display products:', error);
  }
};

const addToCartFromUI = async (productId) => {
  if (!currentUser) {
    alert('Please login to add items to cart');
    window.location.href = 'login.html';
    return;
  }
  
  try {
    await addToCart(productId, 1);
    alert('Item added to cart!');
  } catch (error) {
    alert('Failed to add item to cart');
  }
};

// Newsletter subscription
const setupNewsletterSubscription = () => {
  const newsletterForm = document.querySelector('.newsletter__subscribe');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const emailInput = newsletterForm.querySelector('.newsletter__input');
      const email = emailInput.value.trim();
      
      if (!email) {
        alert('Please enter a valid email address');
        return;
      }
      
      try {
        await subscribeNewsletter(email);
        alert('Successfully subscribed to newsletter!');
        emailInput.value = '';
      } catch (error) {
        alert('Failed to subscribe to newsletter');
      }
    });
  }
};

// Initialize the application
const initApp = async () => {
  updateAuthUI();
  setupNewsletterSubscription();
  
  // Load products for different sections
  await displayProducts('featured-container', { category: 'featured' });
  await displayProducts('women-container', { category: 'women' });
  await displayProducts('new-container', { category: 'new' });
  
  // Load initial cart
  if (currentUser) {
    try {
      const cart = await getCart();
      updateCartUI(cart);
    } catch (error) {
      console.error('Failed to load initial cart:', error);
    }
  }
};

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);

// Global functions for HTML onclick handlers
window.login = login;
window.register = register;
window.logout = logout;
window.addToCartFromUI = addToCartFromUI;
window.showCart = showCart;
window.closeCart = closeCart;
window.updateCartItemQuantity = updateCartItemQuantity;
window.removeCartItem = removeCartItem;
window.checkout = checkout;
  