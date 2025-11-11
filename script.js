// Loading Spinner
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loading-spinner').style.display = 'none';
    }, 1000);
});

// Navigation Module
const nav = {
    init() {
        this.navbar = document.getElementById('navbar');
        this.hamburger = document.getElementById('hamburger');
        this.mobileMenu = document.getElementById('mobile-menu');
        this.navLinks = document.querySelectorAll('.nav-link');

        this.setupScrollEffect();
        this.setupHamburgerMenu();
        this.setupSmoothScroll();
    },

    setupScrollEffect() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                this.navbar.classList.add('navbar-scrolled');
            } else {
                this.navbar.classList.remove('navbar-scrolled');
            }
        });
    },

    setupHamburgerMenu() {
        this.hamburger.addEventListener('click', () => {
            this.mobileMenu.classList.toggle('hidden');
        });
    },

    setupSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                targetSection.scrollIntoView({ behavior: 'smooth' });
                this.mobileMenu.classList.add('hidden'); // Close mobile menu after click
            });
        });
    }
};

// Animations Module
const animations = {
    init() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, { threshold: 0.1 });

        this.setupScrollAnimations();
        this.setupBackToTop();
    },

    setupScrollAnimations() {
        const animatedElements = document.querySelectorAll('.fade-in-up');
        animatedElements.forEach(el => this.observer.observe(el));
    },

    setupBackToTop() {
        const backToTopBtn = document.getElementById('back-to-top');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
};

// Form Module
const form = {
    init() {
        this.bookingForm = document.getElementById('booking-form');
        this.toast = document.getElementById('toast');
        this.toastMessage = document.getElementById('toast-message');

        this.setupFormValidation();
        this.setupFormSubmission();
    },

    setupFormValidation() {
        const inputs = this.bookingForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    },

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        switch (field.name) {
            case 'name':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Full name is required';
                }
                break;
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!value) {
                    isValid = false;
                    errorMessage = 'Email is required';
                } else if (!emailRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Please enter a valid email';
                }
                break;
            case 'phone':
                const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
                if (!value) {
                    isValid = false;
                    errorMessage = 'Phone number is required';
                } else if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
                    isValid = false;
                    errorMessage = 'Please enter a valid phone number';
                }
                break;
            case 'date':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Preferred date is required';
                } else if (new Date(value) < new Date()) {
                    isValid = false;
                    errorMessage = 'Please select a future date';
                }
                break;
            case 'message':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Message is required';
                }
                break;
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    },

    showFieldError(field, message) {
        field.classList.add('border-red-500');
        let errorElement = field.parentNode.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('p');
            errorElement.className = 'error-message text-red-500 text-sm mt-1';
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
    },

    clearFieldError(field) {
        field.classList.remove('border-red-500');
        const errorElement = field.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    },

    setupFormSubmission() {
        this.bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const inputs = this.bookingForm.querySelectorAll('input, textarea');
            let isFormValid = true;
            inputs.forEach(input => {
                if (!this.validateField(input)) {
                    isFormValid = false;
                }
            });

            if (isFormValid) {
                this.submitForm();
            }
        });
    },

    submitForm() {
        // Simulate form submission
        setTimeout(() => {
            this.showToast('Your booking has been received! We\'ll get back to you soon.');
            this.bookingForm.reset();
        }, 1000);
    },

    showToast(message) {
        this.toastMessage.textContent = message;
        this.toast.classList.add('show');
        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 3000);
    }
};

// Modal Module
const modal = {
    init() {
        this.aboutModal = document.getElementById('about-modal');
        this.collectionModal = document.getElementById('collection-modal');
        this.readMoreBtn = document.getElementById('read-more-btn');
        this.viewDetailsBtns = document.querySelectorAll('.view-details-btn');
        this.closeBtns = document.querySelectorAll('.close-modal');

        this.setupAboutModal();
        this.setupCollectionModal();
        this.setupCloseModals();
    },

    setupAboutModal() {
        this.readMoreBtn.addEventListener('click', () => {
            this.aboutModal.classList.remove('hidden');
            this.aboutModal.classList.add('show');
        });
    },

    setupCollectionModal() {
        this.viewDetailsBtns.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                const card = btn.closest('.collection-card');
                const img = card.querySelector('img');
                const title = card.querySelector('h3');

                const descriptions = [
                    "Elegant evening gowns crafted from the finest silk and satin, perfect for special occasions and red carpet events.",
                    "Bespoke bridal wear designed to make your special day unforgettable, with intricate lacework and personalized details.",
                    "Casual yet sophisticated pieces that blend comfort with style, ideal for everyday elegance and professional settings."
                ];

                document.getElementById('modal-image').src = img.src;
                document.getElementById('modal-title').textContent = title.textContent;
                document.getElementById('modal-description').textContent = descriptions[index];

                this.collectionModal.classList.remove('hidden');
                this.collectionModal.classList.add('show');
            });
        });
    },

    setupCloseModals() {
        this.closeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.aboutModal.classList.add('hidden');
                this.aboutModal.classList.remove('show');
                this.collectionModal.classList.add('hidden');
                this.collectionModal.classList.remove('show');
            });
        });

        // Close modal when clicking outside
        [this.aboutModal, this.collectionModal].forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.add('hidden');
                    modal.classList.remove('show');
                }
            });
        });
    }
};

// Dark Mode Module
const darkMode = {
    init() {
        this.toggleBtn = document.getElementById('dark-mode-toggle');
        this.isDark = localStorage.getItem('darkMode') === 'true';

        this.applyMode();
        this.toggleBtn.addEventListener('click', () => this.toggle());
    },

    toggle() {
        this.isDark = !this.isDark;
        this.applyMode();
        localStorage.setItem('darkMode', this.isDark);
    },

    applyMode() {
        document.body.classList.toggle('dark', this.isDark);
        this.toggleBtn.innerHTML = this.isDark ?
            '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>' :
            '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>';
    }
};

// Chatbot Module
const chatbot = {
    init() {
        this.modal = document.getElementById('chatbot-modal');
        this.toggleBtn = document.getElementById('chatbot-toggle');
        this.messages = document.getElementById('chat-messages');
        this.input = document.getElementById('chat-input');
        this.sendBtn = document.getElementById('send-chat');
        this.closeBtn = document.getElementById('chatbot-close');

        this.conversation = [];
        this.isTyping = false;

        this.setupEventListeners();
    },

    setupEventListeners() {
        this.toggleBtn.addEventListener('click', () => this.toggleModal());
        this.closeBtn.addEventListener('click', () => this.closeModal());
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
    },

    toggleModal() {
        this.modal.classList.toggle('hidden');
        if (!this.modal.classList.contains('hidden')) {
            this.input.focus();
        }
    },

    closeModal() {
        this.modal.classList.add('hidden');
    },

    async sendMessage() {
        const message = this.input.value.trim();
        if (!message || this.isTyping) return;

        this.addMessage(message, 'user');
        this.input.value = '';
        this.conversation.push({ role: 'user', content: message });

        this.showTypingIndicator();

        try {
            const response = await this.sendMessageToAI(message);
            this.hideTypingIndicator();
            this.addMessage(response, 'bot');
            this.conversation.push({ role: 'assistant', content: response });
        } catch (error) {
            this.hideTypingIndicator();
            this.addMessage('Sorry, I\'m having trouble connecting right now. Please try again later.', 'bot');
        }
    },

    async sendMessageToAI(message) {
        // Simulate AI response with fashion business knowledge
        const responses = {
            collections: "Our collections include Evening Gowns, Bridal Wear, and Casual Elegance pieces. Each collection is crafted with premium materials and timeless design principles.",
            booking: "To book a custom design session, please fill out the booking form on our website or contact us directly at elena@fashiondesigner.com. We typically require 4-6 weeks for custom pieces.",
            pricing: "Our pricing starts at $500 for consultations and varies based on complexity and materials. Custom bridal gowns range from $2,500-$15,000 depending on specifications.",
            design: "My design philosophy focuses on timeless elegance, using high-quality materials and meticulous craftsmanship. I specialize in bespoke garments that blend tradition with modern innovation.",
            experience: "With over 15 years in fashion design, I've worked with top fashion houses in Paris and New York. My designs have been featured in Vogue, Elle, and Harper's Bazaar.",
            default: "I'd be happy to help you with information about our collections, booking process, or design philosophy. What would you like to know?"
        };

        // Simple keyword matching for demo
        const lowerMessage = message.toLowerCase();
        if (lowerMessage.includes('collection')) return responses.collections;
        if (lowerMessage.includes('book') || lowerMessage.includes('appointment')) return responses.booking;
        if (lowerMessage.includes('price') || lowerMessage.includes('cost')) return responses.pricing;
        if (lowerMessage.includes('design') || lowerMessage.includes('philosophy')) return responses.design;
        if (lowerMessage.includes('experience') || lowerMessage.includes('background')) return responses.experience;

        return responses.default;
    },

    addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `flex ${sender === 'user' ? 'justify-end' : 'justify-start'} mb-2`;

        const bubble = document.createElement('div');
        bubble.className = `p-2 rounded-lg max-w-xs ${sender === 'user' ? 'bg-gold text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white'}`;
        bubble.textContent = content;

        messageDiv.appendChild(bubble);
        this.messages.appendChild(messageDiv);
        this.messages.scrollTop = this.messages.scrollHeight;
    },

    showTypingIndicator() {
        this.isTyping = true;
        const typingDiv = document.createElement('div');
        typingDiv.className = 'flex justify-start mb-2';
        typingDiv.id = 'typing-indicator';

        const bubble = document.createElement('div');
        bubble.className = 'bg-gray-100 dark:bg-gray-700 p-2 rounded-lg';
        bubble.innerHTML = '<div class="typing-indicator"></div>';

        typingDiv.appendChild(bubble);
        this.messages.appendChild(typingDiv);
        this.messages.scrollTop = this.messages.scrollHeight;
    },

    hideTypingIndicator() {
        this.isTyping = false;
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
};

// Initialize all modules
document.addEventListener('DOMContentLoaded', () => {
    nav.init();
    animations.init();
    form.init();
    modal.init();
    darkMode.init();
    chatbot.init();
});
