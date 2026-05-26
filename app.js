/* --------------------------------------------------
   STATE & DATA
   -------------------------------------------------- */
let cart = [];
let quizAnswers = {};

const SAREE_CATALOG = {
    'wedding-royal-blue-heavy-zari': {
        title: 'The Royal Indigo Brocade',
        desc: 'Exquisite deep indigo silk with 24-karat gold zari, hand-woven over 12 days in Kanchipuram.',
        price: '$1,850.00',
        img: 'images/hero_saree.png'
    },
    'festive-classic-red-heavy-zari': {
        title: 'Vermilion Heritage Classic',
        desc: 'Traditional crimson red silk saree featuring double-warp thickness and opulent gold border patterns.',
        price: '$1,620.00',
        img: 'images/classics_saree.png'
    },
    'formal-pastel-minimalist': {
        title: 'The Ivory Minimalist',
        desc: 'Delicate pastel cream silk, featuring lightweight weave and contemporary borders for understated elegance.',
        price: '$1,200.00',
        img: 'images/bridal_edit.png'
    },
    'everyday-pastel-self-zari': {
        title: 'Contemporary Pearl',
        desc: 'A modern, soft-drape silk saree in pearl white with tone-on-tone self-zari work.',
        price: '$980.00',
        img: 'images/contemporary_saree.png'
    },
    'default': {
        title: 'The Kanchi Signature Saree',
        desc: 'Our flagship royal blue and gold handwoven saree, embodying centuries of craftsmanship.',
        price: '$1,450.00',
        img: 'images/hero_saree.png'
    }
};

/* --------------------------------------------------
   INITIALIZATION
   -------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initMobileNav();
    initCart();
    initQuiz();
    initNewsletter();
    initHeaderScroll();
});

/* --------------------------------------------------
   HEADER SCROLL STATE
   -------------------------------------------------- */
function initHeaderScroll() {
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* --------------------------------------------------
   SCROLL REVEAL ANIMATIONS
   -------------------------------------------------- */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    };
    
    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });
}

/* --------------------------------------------------
   MOBILE NAVIGATION
   -------------------------------------------------- */
function initMobileNav() {
    const toggleBtn = document.querySelector('.mobile-menu-toggle');
    const closeBtn = document.querySelector('.mobile-menu-close');
    const mobileNav = document.getElementById('mobile-nav');
    const links = document.querySelectorAll('.mobile-link');
    
    const openMenu = () => mobileNav.classList.add('active');
    const closeMenu = () => mobileNav.classList.remove('active');
    
    toggleBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    
    links.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    // Bind Quiz trigger from mobile nav
    const quizMobileBtn = document.querySelector('.btn-find-saree-mobile');
    if (quizMobileBtn) {
        quizMobileBtn.addEventListener('click', () => {
            closeMenu();
            openQuizModal();
        });
    }
}

/* --------------------------------------------------
   SHOPPING CART STATE & LOGIC
   -------------------------------------------------- */
function initCart() {
    const cartToggle = document.getElementById('cart-toggle');
    const cartClose = document.querySelector('.cart-close');
    const cartDrawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('modal-backdrop');
    const browseBtn = document.querySelector('.btn-browse-now');
    
    const openCart = () => {
        cartDrawer.classList.add('active');
        backdrop.classList.add('active');
    };
    
    const closeCart = () => {
        cartDrawer.classList.remove('active');
        backdrop.classList.remove('active');
    };
    
    cartToggle.addEventListener('click', openCart);
    cartClose.addEventListener('click', closeCart);
    backdrop.addEventListener('click', () => {
        closeCart();
        closeQuizModal();
    });
    
    browseBtn.addEventListener('click', () => {
        closeCart();
        document.getElementById('collections').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Bind card clicks to select item (adding collection cards to cart)
    const cards = document.querySelectorAll('.collection-card');
    cards.forEach((card, index) => {
        card.addEventListener('click', () => {
            const titles = ['The Classics Saree', 'Contemporary Minimalist', 'The Bridal Edit'];
            const prices = ['$1,620.00', '$980.00', '$1,850.00'];
            const imgs = ['images/classics_saree.png', 'images/contemporary_saree.png', 'images/bridal_edit.png'];
            
            addToCart({
                id: `card-${index}`,
                title: titles[index],
                price: prices[index],
                img: imgs[index]
            });
            openCart();
        });
    });
}

function addToCart(item) {
    // Avoid duplicates in this demo selection list
    if (cart.some(cartItem => cartItem.id === item.id)) {
        return;
    }
    
    cart.push(item);
    updateCartUI();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateCartUI() {
    const badge = document.querySelector('.cart-badge');
    const emptyState = document.querySelector('.cart-empty-state');
    const cartItemsContainer = document.querySelector('.cart-items');
    const footer = document.querySelector('.cart-footer');
    const totalPriceEl = document.querySelector('.total-price');
    
    // Update badge
    badge.textContent = cart.length;
    
    if (cart.length === 0) {
        emptyState.style.display = 'block';
        cartItemsContainer.style.display = 'none';
        footer.style.display = 'none';
    } else {
        emptyState.style.display = 'none';
        cartItemsContainer.style.display = 'flex';
        footer.style.display = 'block';
        
        // Render items
        cartItemsContainer.innerHTML = '';
        let total = 0;
        
        cart.forEach(item => {
            const priceNum = parseFloat(item.price.replace('$', '').replace(',', ''));
            total += priceNum;
            
            const itemEl = document.createElement('div');
            itemEl.classList.add('cart-item');
            itemEl.innerHTML = `
                <img src="${item.img}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <span class="cart-item-price">${item.price}</span>
                    <button class="cart-item-remove" data-id="${item.id}">Remove</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
        
        totalPriceEl.textContent = `$${total.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
        
        // Rebind remove buttons
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                removeFromCart(id);
            });
        });
    }
}

/* --------------------------------------------------
   SAREE MATCHMAKER QUIZ
   -------------------------------------------------- */
let currentQuizMatch = null;

function initQuiz() {
    const openBtns = [
        document.querySelector('.btn-find-saree'),
        document.querySelector('.btn-find-saree-hero')
    ];
    const closeBtn = document.querySelector('.quiz-close');
    
    openBtns.forEach(btn => {
        if (btn) btn.addEventListener('click', openQuizModal);
    });
    
    closeBtn.addEventListener('click', closeQuizModal);
    
    // Quiz navigation / option selection
    const options = document.querySelectorAll('.quiz-opt');
    options.forEach(opt => {
        opt.addEventListener('click', (e) => {
            const stepEl = e.target.closest('.quiz-step');
            const stepNum = parseInt(stepEl.getAttribute('data-step'));
            
            // Record answer
            if (stepNum === 1) quizAnswers.occasion = e.target.getAttribute('data-value');
            if (stepNum === 2) quizAnswers.color = e.target.getAttribute('data-value');
            if (stepNum === 3) quizAnswers.weave = e.target.getAttribute('data-value');
            
            // Proceed to next step
            goToStep(stepNum + 1);
        });
    });
    
    // Add match to cart button
    const addMatchBtn = document.querySelector('.btn-add-match-to-cart');
    addMatchBtn.addEventListener('click', () => {
        if (currentQuizMatch) {
            addToCart(currentQuizMatch);
            closeQuizModal();
            // Open cart to show user it succeeded
            setTimeout(() => {
                document.getElementById('cart-drawer').classList.add('active');
                document.getElementById('modal-backdrop').classList.add('active');
            }, 300);
        }
    });
}

function openQuizModal() {
    resetQuiz();
    document.getElementById('quiz-modal').classList.add('active');
    document.getElementById('modal-backdrop').classList.add('active');
}

function closeQuizModal() {
    document.getElementById('quiz-modal').classList.remove('active');
    if (!document.getElementById('cart-drawer').classList.contains('active')) {
        document.getElementById('modal-backdrop').classList.remove('active');
    }
}

function resetQuiz() {
    quizAnswers = {};
    currentQuizMatch = null;
    document.querySelectorAll('.quiz-step').forEach(step => {
        step.classList.remove('active');
    });
    document.querySelector('.quiz-step[data-step="1"]').classList.add('active');
}

function goToStep(stepNum) {
    const currentStep = document.querySelector('.quiz-step.active');
    if (currentStep) currentStep.classList.remove('active');
    
    if (stepNum <= 3) {
        const nextStep = document.querySelector(`.quiz-step[data-step="${stepNum}"]`);
        if (nextStep) nextStep.classList.add('active');
    } else {
        // Evaluate quiz and show results
        showQuizResult();
    }
}

function showQuizResult() {
    const resultStep = document.getElementById('quiz-result');
    resultStep.classList.add('active');
    
    // Formulate a combination key
    const key = `${quizAnswers.occasion}-${quizAnswers.color}-${quizAnswers.weave}`;
    let match = SAREE_CATALOG[key] || SAREE_CATALOG['default'];
    
    // Store match as current match
    currentQuizMatch = {
        id: 'quiz-match',
        title: match.title,
        price: match.price,
        img: match.img
    };
    
    // Render result details
    document.getElementById('result-saree-img').src = match.img;
    document.getElementById('result-saree-title').textContent = match.title;
    document.getElementById('result-saree-desc').textContent = match.desc;
}

/* --------------------------------------------------
   NEWSLETTER
   -------------------------------------------------- */
function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    const msg = document.getElementById('newsletter-message');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = form.querySelector('.email-input');
            const email = emailInput.value;
            
            // Premium micro-interaction for subscription
            msg.textContent = 'Verifying membership...';
            
            setTimeout(() => {
                msg.innerHTML = `Welcome to the Inner Circle. A confirmation has been sent to <span style="color: var(--color-text); font-weight: 500;">${email}</span>.`;
                emailInput.value = '';
            }, 1000);
        });
    }
}
