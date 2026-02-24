/**
 * LOANAI PREMIUM MAIN JAVASCRIPT
 * Version 2.0 - Enterprise Grade
 * Handles all frontend interactions, animations, and API calls
 */

// ============================================
// GLOBAL CONFIGURATION
// ============================================
const CONFIG = {
    ANIMATION_DURATION: 300,
    TOAST_DURATION: 5000,
    DEBOUNCE_DELAY: 300,
    API_ENDPOINTS: {
        PREDICT: '/api/predict',
        HEALTH: '/health',
        ANALYTICS: '/api/analytics'
    },
    BREAKPOINTS: {
        sm: 576,
        md: 768,
        lg: 992,
        xl: 1200,
        xxl: 1400
    }
};

// ============================================
// STATE MANAGEMENT
// ============================================
const AppState = {
    currentUser: null,
    theme: 'dark',
    isLoading: false,
    notifications: [],
    modals: [],
    formData: {},
    predictions: [],
    analytics: {},
    
    // State observers
    observers: [],
    
    subscribe(observer) {
        this.observers.push(observer);
    },
    
    unsubscribe(observer) {
        this.observers = this.observers.filter(obs => obs !== observer);
    },
    
    notify() {
        this.observers.forEach(observer => observer(this));
    },
    
    setState(newState) {
        Object.assign(this, newState);
        this.notify();
    }
};

// ============================================
// DOM READY INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 LoanAI Premium Initialized');
    
    // Initialize all modules
    initParticles();
    initAnimations();
    initForms();
    initDropdowns();
    initModals();
    initToasts();
    initCounters();
    initCharts();
    initTilt();
    initScrollEffects();
    initLazyLoading();
    initTheme();
    initKeyboardShortcuts();
    initFormValidation();
    initApiInterceptors();
    initAnalytics();
    
    // Hide loading overlay
    hideLoadingOverlay();
    
    // Register service worker
    registerServiceWorker();
});

// ============================================
// PARTICLES BACKGROUND
// ============================================
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random properties
    const size = Math.random() * 3 + 1;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;
    
    particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${posX}%;
        top: ${posY}%;
        animation: particleFloat ${duration}s linear ${delay}s infinite;
        opacity: ${Math.random() * 0.5 + 0.3};
    `;
    
    container.appendChild(particle);
}

// ============================================
// ANIMATIONS
// ============================================
function initAnimations() {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all elements with animation classes
    document.querySelectorAll('.animate-on-scroll, .feature-card, .stat-card, .glass-card').forEach(el => {
        observer.observe(el);
    });
    
    // Parallax effect for gradient orbs
    document.addEventListener('mousemove', (e) => {
        const orbs = document.querySelectorAll('.gradient-orb');
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        orbs.forEach((orb, index) => {
            const speed = (index + 1) * 20;
            const x = (mouseX * speed) - (speed / 2);
            const y = (mouseY * speed) - (speed / 2);
            orb.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
}

// ============================================
// FORM HANDLING
// ============================================
function initForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        // Prevent multiple submissions
        form.addEventListener('submit', handleFormSubmit);
        
        // Real-time validation
        form.querySelectorAll('input, select, textarea').forEach(field => {
            field.addEventListener('input', debounce(validateField, CONFIG.DEBOUNCE_DELAY));
            field.addEventListener('blur', validateField);
        });
    });
}

async function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Validate form
    if (!validateForm(form)) {
        showToast('Validation Error', 'Please check all fields', 'error');
        return;
    }
    
    // Show loading state
    setButtonLoading(submitBtn, true);
    
    try {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Send to API
        const response = await fetch(form.action, {
            method: form.method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            showToast('Success', 'Form submitted successfully', 'success');
            
            // Trigger success event
            form.dispatchEvent(new CustomEvent('form:success', { detail: result }));
            
            // Redirect if specified
            if (result.redirect) {
                setTimeout(() => window.location.href = result.redirect, 1000);
            }
        } else {
            throw new Error(result.message || 'Something went wrong');
        }
    } catch (error) {
        showToast('Error', error.message, 'error');
        console.error('Form submission error:', error);
    } finally {
        setButtonLoading(submitBtn, false, originalText);
    }
}

function validateForm(form) {
    let isValid = true;
    const fields = form.querySelectorAll('[required]');
    
    fields.forEach(field => {
        if (!validateField({ target: field })) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    const type = field.type;
    const errorElement = field.parentElement.querySelector('.error-message') || createErrorElement(field);
    
    // Remove existing error
    errorElement.remove();
    
    // Validation rules
    let isValid = true;
    let errorMessage = '';
    
    if (field.required && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    } else if (type === 'email' && value && !isValidEmail(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email';
    } else if (type === 'number') {
        const num = parseFloat(value);
        const min = parseFloat(field.min);
        const max = parseFloat(field.max);
        
        if (field.min && num < min) {
            isValid = false;
            errorMessage = `Minimum value is ${min}`;
        } else if (field.max && num > max) {
            isValid = false;
            errorMessage = `Maximum value is ${max}`;
        }
    }
    
    // Show/hide error
    if (!isValid) {
        field.classList.add('error');
        errorElement.textContent = errorMessage;
        field.parentElement.appendChild(errorElement);
    } else {
        field.classList.remove('error');
    }
    
    return isValid;
}

function createErrorElement(field) {
    const error = document.createElement('span');
    error.className = 'error-message';
    return error;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ============================================
// DROPDOWNS
// ============================================
function initDropdowns() {
    // User dropdown toggle
    const userBtn = document.querySelector('.user-btn');
    if (userBtn) {
        userBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleDropdown('userDropdown');
        });
    }
    
    // Notification dropdown
    const notifBtn = document.querySelector('.notification-btn');
    if (notifBtn) {
        notifBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleDropdown('notificationDropdown');
        });
    }
    
    // Close dropdowns on click outside
    document.addEventListener('click', closeAllDropdowns);
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllDropdowns();
        }
    });
}

function toggleDropdown(id) {
    const dropdown = document.getElementById(id);
    if (!dropdown) return;
    
    const isOpen = dropdown.classList.contains('show');
    closeAllDropdowns();
    
    if (!isOpen) {
        dropdown.classList.add('show');
        
        // Add click outside listener
        setTimeout(() => {
            document.addEventListener('click', function closeDropdown(e) {
                if (!dropdown.contains(e.target) && !e.target.closest('.user-btn') && !e.target.closest('.notification-btn')) {
                    dropdown.classList.remove('show');
                    document.removeEventListener('click', closeDropdown);
                }
            });
        }, 0);
    }
}

function closeAllDropdowns() {
    document.querySelectorAll('.user-dropdown, .notification-dropdown').forEach(dropdown => {
        dropdown.classList.remove('show');
    });
    document.querySelectorAll('.user-btn').forEach(btn => {
        btn.classList.remove('active');
    });
}

// ============================================
// MODALS
// ============================================
function initModals() {
    // Modal triggers
    document.querySelectorAll('[data-modal]').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const modalId = trigger.dataset.modal;
            showModal(modalId);
        });
    });
    
    // Close buttons
    document.querySelectorAll('.modal-close, [data-modal-close]').forEach(btn => {
        btn.addEventListener('click', () => {
            closeModal(btn.closest('.modal-container'));
        });
    });
}

function showModal(id, data = {}) {
    const modalContainer = document.getElementById(id) || document.querySelector(`[data-modal-id="${id}"]`);
    if (!modalContainer) return;
    
    modalContainer.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Pass data to modal
    if (data) {
        modalContainer.dataset.modalData = JSON.stringify(data);
        modalContainer.dispatchEvent(new CustomEvent('modal:show', { detail: data }));
    }
    
    // Add to state
    AppState.modals.push(modalContainer);
}

function closeModal(modalContainer) {
    if (!modalContainer) return;
    
    modalContainer.classList.remove('show');
    document.body.style.overflow = '';
    
    // Remove from state
    AppState.modals = AppState.modals.filter(m => m !== modalContainer);
    
    modalContainer.dispatchEvent(new Event('modal:hide'));
}

function closeAllModals() {
    AppState.modals.forEach(modal => closeModal(modal));
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function initToasts() {
    // Create toast container if not exists
    if (!document.getElementById('toastContainer')) {
        const container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
}

function showToast(title, message, type = 'info', duration = CONFIG.TOAST_DURATION) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Icons based on type
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    toast.innerHTML = `
        <div class="toast-icon">${icons[type] || icons.info}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="this.closest('.toast').remove()">×</button>
    `;
    
    container.appendChild(toast);
    
    // Auto remove after duration
    setTimeout(() => {
        if (toast.parentNode) {
            toast.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }
    }, duration);
}

// ============================================
// COUNTER ANIMATIONS
// ============================================
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseFloat(counter.dataset.target) || parseFloat(counter.textContent);
        const duration = parseInt(counter.dataset.duration) || 2000;
        const step = target / (duration / 16); // 60fps
        
        animateCounter(counter, target, step);
    });
}

function animateCounter(element, target, step) {
    let current = 0;
    
    function update() {
        current += step;
        if (current < target) {
            element.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(update);
        } else {
            element.textContent = target.toLocaleString();
            if (target % 1 !== 0) {
                element.textContent = target.toFixed(1);
            }
        }
    }
    
    requestAnimationFrame(update);
}

// ============================================
// CHARTS
// ============================================
function initCharts() {
    // Initialize probability chart if exists
    const chartCanvas = document.getElementById('probabilityChart');
    if (chartCanvas && typeof Chart !== 'undefined') {
        createProbabilityChart(chartCanvas);
    }
}

function createProbabilityChart(canvas) {
    const ctx = canvas.getContext('2d');
    const approval = parseFloat(canvas.dataset.approval) || 50;
    const rejection = parseFloat(canvas.dataset.rejection) || 50;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Approval', 'Rejection'],
            datasets: [{
                data: [approval, rejection],
                backgroundColor: [
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(239, 68, 68, 0.8)'
                ],
                borderColor: [
                    'rgb(16, 185, 129)',
                    'rgb(239, 68, 68)'
                ],
                borderWidth: 2,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            cutout: '70%',
            animation: {
                animateScale: true,
                animateRotate: true,
                duration: 2000
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    titleColor: 'white',
                    bodyColor: 'rgba(255, 255, 255, 0.7)',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1
                }
            }
        }
    });
}

// ============================================
// TILT EFFECTS
// ============================================
function initTilt() {
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
            max: 5,
            speed: 400,
            glare: true,
            'max-glare': 0.3,
            scale: 1.02,
            perspective: 1000,
            easing: 'cubic-bezier(.03,.98,.52,.99)'
        });
    }
}

// ============================================
// SCROLL EFFECTS
// ============================================
function initScrollEffects() {
    // Back to top button
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', debounce(() => {
            if (window.scrollY > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }, 100));
    }
    
    // Navbar scroll effect
    const navbar = document.querySelector('.premium-navbar');
    if (navbar) {
        window.addEventListener('scroll', debounce(() => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
                navbar.style.background = 'rgba(15, 23, 42, 0.95)';
                navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.classList.remove('scrolled');
                navbar.style.background = 'rgba(15, 23, 42, 0.8)';
                navbar.style.boxShadow = 'none';
            }
        }, 50));
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// LAZY LOADING
// ============================================
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// ============================================
// THEME MANAGEMENT
// ============================================
function initTheme() {
    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    
    // Theme toggle button
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    AppState.theme = theme;
}

function toggleTheme() {
    const newTheme = AppState.theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    showToast('Theme Updated', `Switched to ${newTheme} mode`, 'success');
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K - Focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.querySelector('input[type="search"]');
            if (searchInput) {
                searchInput.focus();
            }
        }
        
        // Escape - Close modals/dropdowns
        if (e.key === 'Escape') {
            closeAllModals();
            closeAllDropdowns();
        }
        
        // ? - Show shortcuts help
        if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            showShortcutsHelp();
        }
    });
}

function showShortcutsHelp() {
    const shortcuts = [
        { key: 'Ctrl/Cmd + K', description: 'Focus search' },
        { key: 'Escape', description: 'Close modals/dropdowns' },
        { key: '?', description: 'Show this help' },
        { key: 'G + H', description: 'Go to Home' },
        { key: 'G + F', description: 'Go to Features' },
        { key: 'G + P', description: 'Go to Pricing' }
    ];
    
    let html = '<div class="shortcuts-list">';
    shortcuts.forEach(shortcut => {
        html += `
            <div class="shortcut-item">
                <kbd>${shortcut.key}</kbd>
                <span>${shortcut.description}</span>
            </div>
        `;
    });
    html += '</div>';
    
    showModal('customModal', {
        title: 'Keyboard Shortcuts',
        content: html
    });
}

// ============================================
// FORM VALIDATION
// ============================================
function initFormValidation() {
    // Multi-step form navigation
    setupMultiStepForm();
}

function setupMultiStepForm() {
    const form = document.querySelector('.multi-step-form');
    if (!form) return;
    
    const steps = form.querySelectorAll('.form-step');
    const progressSteps = form.querySelectorAll('.step');
    const progressFill = form.querySelector('.progress-fill');
    
    window.nextStep = (step) => {
        // Validate current step before proceeding
        const currentStep = form.querySelector('.form-step.active');
        if (!validateStep(currentStep)) {
            showToast('Validation Error', 'Please complete all required fields', 'warning');
            return;
        }
        
        // Update steps
        steps.forEach(s => s.classList.remove('active'));
        form.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
        
        // Update progress
        progressSteps.forEach((s, index) => {
            s.classList.remove('active', 'completed');
            if (index + 1 < step) {
                s.classList.add('completed');
            } else if (index + 1 === step) {
                s.classList.add('active');
            }
        });
        
        // Update progress bar
        if (progressFill) {
            const progress = ((step - 1) / (steps.length - 1)) * 100;
            progressFill.style.width = progress + '%';
        }
        
        // Update review section on last step
        if (step === steps.length) {
            updateReviewSection();
        }
    };
    
    window.prevStep = (step) => {
        nextStep(step);
    };
}

function validateStep(step) {
    const requiredFields = step.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('error');
            isValid = false;
        } else {
            field.classList.remove('error');
        }
    });
    
    return isValid;
}

function updateReviewSection() {
    const reviewFields = {
        'gender': 'Gender',
        'married': 'Married',
        'dependents': 'Dependents',
        'education': 'Education',
        'self': 'Self Employed',
        'app-income': 'Applicant Income',
        'co-income': 'Co-applicant Income',
        'loan': 'Loan Amount',
        'term': 'Loan Term',
        'credit': 'Credit History',
        'property': 'Property Area'
    };
    
    Object.entries(reviewFields).forEach(([id, label]) => {
        const element = document.getElementById(`review-${id}`);
        if (element) {
            const input = document.querySelector(`[name="${label}"]`) || 
                         document.querySelector(`#${id}`) ||
                         document.querySelector(`input[name="${label}"]:checked`);
            
            if (input) {
                element.textContent = input.value || input.dataset.value || 'Not selected';
            }
        }
    });
}

// ============================================
// API INTERCEPTORS
// ============================================
function initApiInterceptors() {
    // Add loading state to all fetch requests
    const originalFetch = window.fetch;
    window.fetch = function(...args) {
        AppState.isLoading = true;
        document.body.classList.add('loading');
        
        return originalFetch.apply(this, args)
            .finally(() => {
                AppState.isLoading = false;
                document.body.classList.remove('loading');
            });
    };
}

// ============================================
// ANALYTICS
// ============================================
function initAnalytics() {
    // Track page views
    trackPageView();
    
    // Track user interactions
    trackInteractions();
}

function trackPageView() {
    const data = {
        page: window.location.pathname,
        referrer: document.referrer,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent
    };
    
    // Send to analytics endpoint
    fetch(CONFIG.API_ENDPOINTS.ANALYTICS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).catch(() => {});
}

function trackInteractions() {
    document.addEventListener('click', (e) => {
        const target = e.target.closest('[data-track]');
        if (target) {
            const eventData = {
                element: target.tagName,
                id: target.id,
                classes: target.className,
                text: target.textContent?.trim(),
                timestamp: new Date().toISOString()
            };
            
            // Send to analytics
            console.log('Track:', eventData);
        }
    });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func.apply(this, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Format currency
function formatCurrency(amount, currency = 'INR') {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: currency
    }).format(amount);
}

// Format number with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Generate random ID
function generateId(length = 8) {
    return Math.random().toString(36).substring(2, length + 2);
}

// Copy to clipboard
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        showToast('Copied!', 'Text copied to clipboard', 'success');
    } catch (err) {
        showToast('Error', 'Failed to copy text', 'error');
    }
}

// Download file
function downloadFile(content, filename, type = 'text/plain') {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

// Set button loading state
function setButtonLoading(button, isLoading, originalText = '') {
    if (isLoading) {
        button.dataset.originalText = button.innerHTML;
        button.innerHTML = '<span class="loading-spinner-small"></span> Loading...';
        button.disabled = true;
    } else {
        button.innerHTML = originalText || button.dataset.originalText;
        button.disabled = false;
    }
}

// Hide loading overlay
function hideLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.add('hidden');
        setTimeout(() => overlay.remove(), 500);
    }
}

// Register service worker
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(err => {
            console.log('ServiceWorker registration failed:', err);
        });
    }
}

// ============================================
// EXPORT FUNCTIONS TO GLOBAL SCOPE
// ============================================
window.LoanAI = {
    showToast,
    showModal,
    closeModal,
    copyToClipboard,
    downloadFile,
    formatCurrency,
    formatNumber,
    generateId,
    AppState,
    CONFIG
};

// Export individual functions for HTML onclick handlers
window.nextStep = window.nextStep || function(step) { console.warn('nextStep not implemented'); };
window.prevStep = window.prevStep || function(step) { console.warn('prevStep not implemented'); };
window.toggleTheme = toggleTheme;
window.downloadReport = downloadReport;
window.shareResult = shareResult;
window.resetForm = resetForm;
window.scrollToForm = scrollToForm;
window.watchDemo = watchDemo;
window.toggleFAQ = toggleFAQ;
window.subscribeNewsletter = subscribeNewsletter;

// Placeholder functions (implement these based on your needs)
function downloadReport() {
    showToast('Download', 'Report download started', 'info');
}

function shareResult() {
    showToast('Share', 'Sharing feature coming soon', 'info');
}

function resetForm() {
    const form = document.getElementById('predictionForm');
    if (form) {
        form.reset();
        showToast('Reset', 'Form has been reset', 'success');
    }
}

function scrollToForm() {
    const form = document.getElementById('application-form');
    if (form) {
        form.scrollIntoView({ behavior: 'smooth' });
    }
}

function watchDemo() {
    showModal('demoModal', {
        title: 'Watch Demo',
        content: '<div class="video-placeholder">Demo video would play here</div>'
    });
}

function toggleFAQ(element) {
    const answer = element.nextElementSibling;
    const icon = element.querySelector('.faq-icon');
    
    if (!answer || !icon) return;
    
    if (answer.style.maxHeight) {
        answer.style.maxHeight = null;
        icon.textContent = '+';
    } else {
        answer.style.maxHeight = answer.scrollHeight + 'px';
        icon.textContent = '−';
    }
}

function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    showToast('Subscribed!', `Thank you for subscribing with ${email}`, 'success');
    event.target.reset();
}