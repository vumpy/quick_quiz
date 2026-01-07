        class MultiSelect {
            constructor(containerId, options) {
                this.container = document.getElementById(containerId);
                this.options = options;
                this.selectedItems = [];
                
                if (this.container) {
                    this.init();
                } else {
                    console.error(`Container with id "${containerId}" not found`);
                }
            }
            
            init() {
                this.render();
                this.setupEventListeners();
            }
            
            render() {
                if (!this.container) return;
                
                this.container.innerHTML = `
                    <div class="multiselect-box">
                        <h4><i class="fas fa-tags"></i> აირჩიეთ საინტერესო კატეგორიები:</h4>
                        <div class="multiselect-options">
                            ${this.options.map(option => `
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" value="${option.value}" id="option-${option.value}">
                                    <label class="form-check-label" for="option-${option.value}">
                                        <i class="${option.icon}"></i> ${option.label}
                                    </label>
                                </div>
                            `).join('')}
                        </div>
                        <div class="selected-items" id="selectedItemsContainer"></div>
                    </div>
                `;
            }
            
            setupEventListeners() {
                if (!this.container) return;
                
                this.container.addEventListener('change', (e) => {
                    if (e.target.type === 'checkbox') {
                        this.toggleItem(e.target.value, e.target.checked);
                    }
                });
            }
            
            toggleItem(value, isChecked) {
                const option = this.options.find(opt => opt.value === value);
                
                if (isChecked) {
                    this.selectedItems.push(option);
                } else {
                    this.selectedItems = this.selectedItems.filter(item => item.value !== value);
                }
                
                this.updateSelectedItemsDisplay();
                this.saveToLocalStorage();
            }
            
            updateSelectedItemsDisplay() {
                const container = document.getElementById('selectedItemsContainer');
                if (!container) return;
                
                container.innerHTML = this.selectedItems.map(item => `
                    <div class="selected-item">
                        <i class="${item.icon}"></i> ${item.label}
                        <button type="button" class="remove-item" data-value="${item.value}">×</button>
                    </div>
                `).join('');
                
                container.querySelectorAll('.remove-item').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const value = e.target.getAttribute('data-value');
                        const checkbox = document.getElementById(`option-${value}`);
                        if (checkbox) {
                            checkbox.checked = false;
                            this.toggleItem(value, false);
                        }
                    });
                });
            }
            
            saveToLocalStorage() {
                localStorage.setItem('shop_categories_selected', JSON.stringify(this.selectedItems));
            }
            
            loadFromLocalStorage() {
                const saved = localStorage.getItem('shop_categories_selected');
                if (saved) {
                    this.selectedItems = JSON.parse(saved);
                    this.selectedItems.forEach(item => {
                        const checkbox = document.getElementById(`option-${item.value}`);
                        if (checkbox) {
                            checkbox.checked = true;
                        }
                    });
                    this.updateSelectedItemsDisplay();
                }
            }
        }
        
        const ShopModules = {
            async fetchData(url) {
                try {
                    const response = await fetch(url);
                    if (!response.ok) {
                        throw new Error(`HTTP შეცდომა! სტატუსი: ${response.status}`);
                    }
                    return await response.json();
                } catch (error) {
                    console.error('მონაცემების ჩატვირთვის შეცდომა:', error);
                    throw error;
                }
            },
            
            validateEmail(email) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailRegex.test(email);
            },
            
            validatePhone(phone) {
                const phoneRegex = /^5\d{2}-\d{3}-\d{3}$/;
                return phoneRegex.test(phone);
            },
            
            validatePassword(password) {
                const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
                return passwordRegex.test(password);
            },
            
            
            utilities: {
                formatPhoneNumber: (phone) => {
                    const cleaned = phone.replace(/\D/g, '');
                    const match = cleaned.match(/^(\d{3})(\d{3})(\d{3})$/);
                    if (match) {
                        return match[1] + '-' + match[2] + '-' + match[3];
                    }
                    return phone;
                },
                
                saveToStorage: (key, data) => {
                    try {
                        localStorage.setItem(key, JSON.stringify(data));
                        return true;
                    } catch (error) {
                        console.error('localStorage-ში შენახვის შეცდომა:', error);
                        return false;
                    }
                },
                
                loadFromStorage: (key) => {
                    try {
                        const data = localStorage.getItem(key);
                        return data ? JSON.parse(data) : null;
                    } catch (error) {
                        console.error('localStorage-დან წაკითხვის შეცდომა:', error);
                        return null;
                    }
                }
            }
        };
        
        document.addEventListener('DOMContentLoaded', function() {
            console.log('ტექნომაღაზია ჩატვირთულია');
            
            const header = document.getElementById('mainHeader');
            const scrollToTopBtn = document.getElementById('scrollToTop');
            
            window.addEventListener('scroll', function() {
                if (window.scrollY > 100) {
                    header.classList.add('header-scrolled');
                    scrollToTopBtn.classList.add('active');
                } else {
                    header.classList.remove('header-scrolled');
                    scrollToTopBtn.classList.remove('active');
                }
            });
            
            const burgerBtn = document.getElementById('burgerBtn');
            const navLinks = document.getElementById('navLinks');
            
            if (burgerBtn) {
                burgerBtn.addEventListener('click', function() {
                    burgerBtn.classList.toggle('active');
                    navLinks.classList.toggle('active');
                });
            } else {
                console.log('Burger button not found');
            }
            
            const cartButton = document.getElementById('cartButton');
            const cartModal = document.getElementById('cartModal');
            const closeCart = document.getElementById('closeCart');
            
            if (cartButton) {
                cartButton.addEventListener('click', function(e) {
                    e.preventDefault();
                    cartModal.classList.add('active');
                });
            }
            
            if (closeCart) {
                closeCart.addEventListener('click', function() {
                    cartModal.classList.remove('active');
                });
            }
            
            window.addEventListener('click', function(e) {
                if (e.target === cartModal) {
                    cartModal.classList.remove('active');
                }
            });
            
            if (typeof Swiper !== 'undefined') {
                const swiper = new Swiper('.swiper', {
                    direction: 'horizontal',
                    loop: true,
                    speed: 800,
                    autoplay: {
                        delay: 5000,
                        disableOnInteraction: false,
                    },
                    pagination: {
                        el: '.swiper-pagination',
                        clickable: true,
                    },
                    navigation: {
                        nextEl: '.swiper-button-next',
                        prevEl: '.swiper-button-prev',
                    },
                    effect: 'fade',
                    fadeEffect: {
                        crossFade: true
                    }
                });
            }
            
            const form = document.getElementById('validationForm');
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const phoneInput = document.getElementById('phone');
            const passwordInput = document.getElementById('password');
            const addressInput = document.getElementById('address');
            const togglePassword = document.getElementById('togglePassword');
            
            if (togglePassword) {
                togglePassword.addEventListener('click', function() {
                    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                    passwordInput.setAttribute('type', type);
                    this.innerHTML = type === 'password' ? '<i class="far fa-eye"></i>' : '<i class="far fa-eye-slash"></i>';
                });
            }
            
            if (phoneInput) {
                phoneInput.addEventListener('input', function() {
                    let value = this.value.replace(/\D/g, '');
                    if (value.length > 3 && value.length <= 6) {
                        value = value.slice(0, 3) + '-' + value.slice(3);
                    } else if (value.length > 6) {
                        value = value.slice(0, 3) + '-' + value.slice(3, 6) + '-' + value.slice(6, 9);
                    }
                    this.value = value;
                    
                    const errorElement = document.getElementById('phoneError');
                    if (!ShopModules.validatePhone(this.value) && this.value.length > 0) {
                        errorElement.style.display = 'block';
                        this.style.borderColor = 'var(--shop-accent)';
                    } else {
                        errorElement.style.display = 'none';
                        this.style.borderColor = this.value.length > 0 ? 'var(--success-color)' : '#ddd';
                    }
                });
            }
            
            if (passwordInput) {
                passwordInput.addEventListener('input', function() {
                    const errorElement = document.getElementById('passwordError');
                    if (!ShopModules.validatePassword(this.value) && this.value.length > 0) {
                        errorElement.style.display = 'block';
                        this.style.borderColor = 'var(--shop-accent)';
                    } else {
                        errorElement.style.display = 'none';
                        this.style.borderColor = this.value.length > 0 ? 'var(--success-color)' : '#ddd';
                    }
                });
            }
            
            if (form) {
                form.addEventListener('submit', function(e) {                 
                    let isValid = true;
                    
                    if (!ShopModules.validateEmail(emailInput.value)) {
                        document.getElementById('emailError').style.display = 'block';
                        emailInput.style.borderColor = 'var(--shop-accent)';
                        isValid = false;
                    }
                    
                    if (!ShopModules.validatePhone(phoneInput.value)) {
                        document.getElementById('phoneError').style.display = 'block';
                        phoneInput.style.borderColor = 'var(--shop-accent)';
                        isValid = false;
                    }
                    
                    if (!ShopModules.validatePassword(passwordInput.value)) {
                        document.getElementById('passwordError').style.display = 'block';
                        passwordInput.style.borderColor = 'var(--shop-accent)';
                        isValid = false;
                    }
                    
                    if (isValid) {
                        const orderData = {
                            name: nameInput.value,
                            email: emailInput.value,
                            phone: phoneInput.value,
                            address: addressInput.value,
                            order: cart.items,
                            total: cart.getTotal(),
                            timestamp: new Date().toISOString()
                        };
                        
                        ShopModules.utilities.saveToStorage('shop_order', orderData);
                        
                        alert('შეკვეთა წარმატებით გაიგზავნა! შეკვეთის ნომერი: #' + Math.floor(Math.random() * 1000000));
                        form.reset();
                        
                        document.querySelectorAll('.form-control').forEach(input => {
                            input.style.borderColor = '#ddd';
                        });
                    } else {
                        alert('გთხოვთ, შეავსოთ ყველა ველი სწორად და დაამატოთ პროდუქტები კალათაში!');
                    }
                });
            }
            
            async function fetchData() {
                try {
                    const apiDataContainer = document.getElementById('apiDataContainer');
                    if (!apiDataContainer) return;
                    
                    apiDataContainer.innerHTML = '<div class="loading" style="text-align: center; padding: 2rem;">პროდუქტების მონაცემების ჩატვირთვა...</div>';
                    
                    const users = await ShopModules.fetchData('https://jsonplaceholder.typicode.com/users');
                    
                    const products = users.slice(0, 6).map((user, index) => {                     
                        return {
                            id: index + 10,
                            name: `${user.name}`,
                            catchPhrase: user.company.catchPhrase,
                            phone: user.phone
                        };
                    });
                    
                    apiDataContainer.innerHTML = products.map(product => `
                        <div class="api-card">
                            <div class="api-card-header">
                                <h3>${product.name}</h3>
                            </div>
                            <div class="api-card-body">
                                <p><strong>ნომერი:</strong> ${product.phone}</p>
                                <p><strong>აღწერა:</strong> ${product.catchPhrase}</p>
                                <p style="margin-top: 1rem;">
                                    <button class="btn btn-primary add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" style="padding: 0.5rem 1rem; font-size: 0.9rem;">
                                        <i class="fas fa-cart-plus"></i> კალათაში
                                    </button>
                                </p>
                            </div>
                        </div>
                    `).join('');
                    
                } catch (error) {
                    console.error('API მონაცემების ჩატვირთვის შეცდომა:', error);
                    const apiDataContainer = document.getElementById('apiDataContainer');
                    if (apiDataContainer) {
                        apiDataContainer.innerHTML = `
                            <div class="error-message" style="text-align: center; padding: 2rem; color: var(--shop-accent);">
                                <p>მონაცემების ჩატვირთვა ვერ მოხერხდა. გთხოვთ, სცადოთ მოგვიანებით.</p>
                                <p>${error.message}</p>
                            </div>
                        `;
                    }
                }
            }
            
            fetchData();
            
            const filterButtons = document.querySelectorAll('.filter-btn');
            const filterItems = document.querySelectorAll('.filter-item');
            
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                    
                    const filterValue = this.getAttribute('data-filter');
                    
                    filterItems.forEach(item => {
                        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                            item.style.display = 'block';
                            setTimeout(() => {
                                item.style.opacity = '1';
                                item.style.transform = 'translateY(0)';
                            }, 100);
                        } else {
                            item.style.opacity = '0';
                            item.style.transform = 'translateY(20px)';
                            setTimeout(() => {
                                item.style.display = 'none';
                            }, 300);
                        }
                    });
                });
            });
            
            const accordionHeaders = document.querySelectorAll('.accordion-header');
            
            accordionHeaders.forEach(header => {
                header.addEventListener('click', function() {
                    this.classList.toggle('active');
                    
                    const content = this.nextElementSibling;
                    if (this.classList.contains('active')) {
                        content.classList.add('active');
                        content.style.maxHeight = content.scrollHeight + 'px';
                    } else {
                        content.classList.remove('active');
                        content.style.maxHeight = '0';
                    }
                    
                    accordionHeaders.forEach(otherHeader => {
                        if (otherHeader !== this && otherHeader.classList.contains('active')) {
                            otherHeader.classList.remove('active');
                            const otherContent = otherHeader.nextElementSibling;
                            otherContent.classList.remove('active');
                            otherContent.style.maxHeight = '0';
                        }
                    });
                });
            });
            
            const multiSelectOptions = [
                { value: 'laptops', label: 'ლეპტოპები', icon: 'fas fa-laptop' },
                { value: 'software', label: 'პროგრამული უზრუნველყოფა', icon: 'fas fa-cogs' },
                { value: 'courses', label: 'ონლაინ კურსები', icon: 'fas fa-graduation-cap' },
                { value: 'accessories', label: 'აქსესუარები', icon: 'fas fa-keyboard' },
                { value: 'domains', label: 'დომენები და ჰოსტინგი', icon: 'fas fa-globe' },
                { value: 'services', label: 'ტექნიკური მომსახურება', icon: 'fas fa-tools' },
                { value: 'gaming', label: 'გეიმინგის აღჭურვილობა', icon: 'fas fa-gamepad' },
                { value: 'networking', label: 'ქსელის აღჭურვილობა', icon: 'fas fa-network-wired' }
            ];
            
            if (document.getElementById('multiselectContainer')) {
                const multiSelect = new MultiSelect('multiselectContainer', multiSelectOptions);
                multiSelect.loadFromLocalStorage();
            }
            
            const cookiesNotification = document.getElementById('cookiesNotification');
            const acceptCookiesBtn = document.getElementById('acceptCookies');
            
            if (!localStorage.getItem('cookiesAccepted')) {
                setTimeout(() => {
                    if (cookiesNotification) {
                        cookiesNotification.classList.remove('hidden');
                    }
                }, 1000);
            } else {
                if (cookiesNotification) {
                    cookiesNotification.classList.add('hidden');
                }
            }
            
            if (acceptCookiesBtn) {
                acceptCookiesBtn.addEventListener('click', function() {
                    localStorage.setItem('cookiesAccepted', 'true');
                    if (cookiesNotification) {
                        cookiesNotification.classList.add('hidden');
                    }
                });
            }
            
            if (scrollToTopBtn) {
                scrollToTopBtn.addEventListener('click', function() {
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                });
            }

            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        if (window.innerWidth <= 768) {
                            if (burgerBtn) burgerBtn.classList.remove('active');
                            if (navLinks) navLinks.classList.remove('active');
                        }
                        
                        if (cartModal) cartModal.classList.remove('active');
                        
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
            
            if (typeof ScrollReveal !== 'undefined') {
                const sr = ScrollReveal({
                    distance: '50px',
                    duration: 1000,
                    delay: 200,
                    reset: false
                });
                
                sr.reveal('.section-title', { origin: 'top' });
                sr.reveal('.swiper', { origin: 'bottom', delay: 400 });
                sr.reveal('.form-container', { origin: 'left', delay: 400 });
                sr.reveal('.api-card', { origin: 'right', interval: 200 });
                sr.reveal('.filter-item', { origin: 'bottom', interval: 100 });
                sr.reveal('.accordion-item', { origin: 'left', interval: 150 });
                sr.reveal('.product-card', { origin: 'bottom', interval: 150 });
            }
            
        });