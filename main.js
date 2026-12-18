/* ============ قائمة التنقل للهاتف المحمول ============ */
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mainNav = document.getElementById('mainNav');

        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = mainNav.classList.toggle('mobile-open');
            mobileMenuBtn.setAttribute('aria-expanded', isOpen);
        });

        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('mobile-open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });

        /* ============ التحكم بقائمة الحساب وتسجيل الدخول ============ */
        const accountTrigger = document.getElementById('accountTrigger');
        const accountDropdown = document.getElementById('accountDropdown');
        const loggedInView = document.getElementById('loggedInView');
        const guestView = document.getElementById('guestView');
        const logoutBtn = document.getElementById('logoutBtn');
        const openLoginModalBtn = document.getElementById('openLoginModalBtn');
        const loginModal = document.getElementById('loginModal');
        const closeLoginModal = document.getElementById('closeLoginModal');
        const loginForm = document.getElementById('loginForm');
        const displayUserName = document.getElementById('displayUserName');
        const displayUserEmail = document.getElementById('displayUserEmail');
        const loginNameInput = document.getElementById('loginName');
        const loginPhoneInput = document.getElementById('loginPhone');

        accountTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            mainNav.classList.remove('mobile-open');
            const isOpen = accountDropdown.classList.toggle('open');
            accountTrigger.classList.toggle('active', isOpen);
            accountTrigger.setAttribute('aria-expanded', isOpen);
        });

        document.addEventListener('click', (e) => {
            if (!accountDropdown.contains(e.target) && !accountTrigger.contains(e.target)) {
                accountDropdown.classList.remove('open');
                accountTrigger.classList.remove('active');
                accountTrigger.setAttribute('aria-expanded', 'false');
            }
            if (!mainNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                mainNav.classList.remove('mobile-open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });

        logoutBtn.addEventListener('click', () => {
            loggedInView.style.display = 'none';
            guestView.style.display = 'block';
            displayUserName.textContent = 'زائر';
            displayUserEmail.textContent = 'تم حفظ السلة والتفضيلات تلقائياً';
            try {
                localStorage.removeItem('bags_user_v1');
            } catch (err) {}
        });

        // استعادة حالة تسجيل الدخول إن وُجدت (الافتراضي: تسجيل خروج)
        try {
            const savedUser = JSON.parse(localStorage.getItem('bags_user_v1') || 'null');
            if (savedUser && savedUser.loggedIn) {
                displayUserName.textContent = savedUser.name || 'مستخدم مسجّل';
                displayUserEmail.textContent = savedUser.phone || 'تم تسجيل الدخول بنجاح';
                guestView.style.display = 'none';
                loggedInView.style.display = 'block';
            } else {
                loggedInView.style.display = 'none';
                guestView.style.display = 'block';
            }
        } catch (err) {
            loggedInView.style.display = 'none';
            guestView.style.display = 'block';
        }

        openLoginModalBtn.addEventListener('click', () => {
            accountDropdown.classList.remove('open');
            accountTrigger.classList.remove('active');
            loginModal.classList.add('open');
        });

        closeLoginModal.addEventListener('click', () => {
            loginModal.classList.remove('open');
        });

        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                loginModal.classList.remove('open');
            }
        });

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameVal = loginNameInput.value.trim();
            const phoneVal = loginPhoneInput.value.trim();

            displayUserName.textContent = nameVal || 'مستخدم مسجّل';
            displayUserEmail.textContent = phoneVal || 'تم تسجيل الدخول بنجاح';

            try {
                localStorage.setItem('bags_user_v1', JSON.stringify({
                    loggedIn: true,
                    name: nameVal,
                    phone: phoneVal
                }));
            } catch (err) {}

            loginModal.classList.remove('open');
            guestView.style.display = 'none';
            loggedInView.style.display = 'block';
            accountDropdown.classList.add('open');
            accountTrigger.classList.add('active');
        });

        /* ============ التحكم بصفحة سلة المشتريات ============ */
        const cartTrigger = document.getElementById('cartTrigger');
        const dropdownCartBtn = document.getElementById('dropdownCartBtn');
        const homePageView = document.getElementById('homePageView');
        const cartPageView = document.getElementById('cartPageView');
        const backToShopBtn = document.getElementById('backToShopBtn');
        const emptyBackBtn = document.getElementById('emptyBackBtn');
        const navHomeLink = document.getElementById('navHomeLink');
        const logoLink = document.getElementById('logoLink');
        const cartBadge = document.getElementById('cartBadge');
        const cartItemsList = document.getElementById('cartItemsList');
        const cartLayout = document.getElementById('cartLayout');
        const cartEmpty = document.getElementById('cartEmpty');
        const cartSubtotal = document.getElementById('cartSubtotal');
        const cartShipping = document.getElementById('cartShipping');
        const cartTotal = document.getElementById('cartTotal');
        const checkoutBtn = document.getElementById('checkoutBtn');

        const USD_TO_IQD_RATE = 1310;
        const STORAGE_KEYS = {
            cart: 'bags_cart_v1',
            currency: 'bags_currency_v1',
            visitorId: 'bags_visitor_id_v1',
            theme: 'bags_theme',
            activePage: 'bags_active_page_v1'
        };

        const DEFAULT_CART_ITEMS = [
            {
                id: 1,
                name: 'أكياس تسوق بلاستيكية فاخرة',
                desc: 'مقاس كبير (40×50 سم) - ربطة 100 كيس',
                priceIqd: 25000,
                qty: 2
            },
            {
                id: 2,
                name: 'أكياس تغليف وحفظ شفافة بسحاب',
                desc: 'مقاس وسط (20×30 سم) - عبوة 50 كيس',
                priceIqd: 15000,
                qty: 1
            },
            {
                id: 3,
                name: 'أكياس نايلون مطبوعة مخصصة',
                desc: 'سماكة عالية مع طباعة الشعار - 200 كيس',
                priceIqd: 65000,
                qty: 1
            }
        ];

        function loadSavedData(key, fallback) {
            try {
                const raw = localStorage.getItem(key);
                return raw ? JSON.parse(raw) : fallback;
            } catch (e) {
                return fallback;
            }
        }

        function saveData(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
            } catch (e) {}
        }

        // إنشاء معرّف زائر تلقائي وحفظه بدون تسجيل دخول
        let visitorId = null;
        try {
            visitorId = localStorage.getItem(STORAGE_KEYS.visitorId);
            if (!visitorId) {
                visitorId = 'guest_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
                localStorage.setItem(STORAGE_KEYS.visitorId, visitorId);
            }
        } catch (e) {
            visitorId = 'guest_local';
        }

        let currentCurrency = loadSavedData(STORAGE_KEYS.currency, 'IQD');
        if (currentCurrency !== 'IQD' && currentCurrency !== 'USD') {
            currentCurrency = 'IQD';
        }

        let cartItems = loadSavedData(STORAGE_KEYS.cart, DEFAULT_CART_ITEMS);
        if (!Array.isArray(cartItems)) {
            cartItems = [...DEFAULT_CART_ITEMS];
        }

        const SHIPPING_COST_IQD = 5000;

        function convertPrice(amountIqd) {
            if (currentCurrency === 'USD') {
                return Number((amountIqd / USD_TO_IQD_RATE).toFixed(2));
            }
            return Math.round(amountIqd);
        }

        function formatPrice(amountIqd) {
            if (currentCurrency === 'USD') {
                const usdVal = (amountIqd / USD_TO_IQD_RATE).toFixed(2);
                return `$${usdVal}`;
            }
            return `${Math.round(amountIqd).toLocaleString('en-US')} د.ع`;
        }

        function renderCart() {
            const totalQty = cartItems.reduce((sum, item) => sum + item.qty, 0);
            cartBadge.textContent = totalQty;
            cartBadge.style.display = totalQty > 0 ? 'flex' : 'none';

            if (cartItems.length === 0) {
                cartLayout.style.display = 'none';
                cartEmpty.style.display = 'block';
                return;
            }

            cartLayout.style.display = 'grid';
            cartEmpty.style.display = 'none';

            cartItemsList.innerHTML = cartItems.map(item => `
                <div class="cart-item" data-id="${item.id}">
                    <div class="item-main">
                        <div class="item-thumb">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                                <line x1="3" y1="6" x2="21" y2="6"></line>
                                <path d="M16 10a4 4 0 0 1-8 0"></path>
                            </svg>
                        </div>
                        <div class="item-details">
                            <h3>${item.name}</h3>
                            <p>${item.desc}</p>
                            <div class="item-price">${formatPrice(item.priceIqd * item.qty)}</div>
                        </div>
                    </div>
                    <div class="item-actions">
                        <div class="qty-control">
                            <button type="button" class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                            <span class="qty-value">${item.qty}</span>
                            <button type="button" class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                        </div>
                        <button type="button" class="remove-item-btn" title="حذف المنتج" onclick="removeItem(${item.id})">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                                <path d="M10 11v6"></path>
                                <path d="M14 11v6"></path>
                                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            `).join('');

            const subtotalIqd = cartItems.reduce((sum, item) => sum + item.priceIqd * item.qty, 0);
            cartSubtotal.textContent = formatPrice(subtotalIqd);
            cartShipping.textContent = formatPrice(SHIPPING_COST_IQD);
            cartTotal.textContent = formatPrice(subtotalIqd + SHIPPING_COST_IQD);
        }

        function updateQty(id, delta) {
            const item = cartItems.find(i => i.id === id);
            if (!item) return;
            item.qty += delta;
            if (item.qty <= 0) {
                cartItems = cartItems.filter(i => i.id !== id);
            }
            saveData(STORAGE_KEYS.cart, cartItems);
            renderCart();
        }

        function removeItem(id) {
            cartItems = cartItems.filter(i => i.id !== id);
            saveData(STORAGE_KEYS.cart, cartItems);
            renderCart();
        }

        function showCartPage(scroll = true) {
            hideContactPage();
            accountDropdown.classList.remove('open');
            accountTrigger.classList.remove('active');
            mainNav.classList.remove('mobile-open');
            homePageView.style.display = 'none';
            cartPageView.classList.add('active');
            cartTrigger.classList.add('active');
            navHomeLink.classList.remove('active');
            saveData(STORAGE_KEYS.activePage, 'cart');
            if (window.location.hash !== '#cart') {
                history.replaceState(null, '', '#cart');
            }
            renderCart();
            if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function showHomePage(scroll = true) {
            hideContactPage();
            cartPageView.classList.remove('active');
            homePageView.style.display = 'block';
            cartTrigger.classList.remove('active');
            navHomeLink.classList.add('active');
            saveData(STORAGE_KEYS.activePage, 'home');
            if (window.location.hash !== '#home') {
                history.replaceState(null, '', '#home');
            }
            if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        cartTrigger.addEventListener('click', showCartPage);
        dropdownCartBtn.addEventListener('click', showCartPage);
        backToShopBtn.addEventListener('click', showHomePage);
        emptyBackBtn.addEventListener('click', showHomePage);
        navHomeLink.addEventListener('click', (e) => {
            e.preventDefault();
            showHomePage();
        });
        logoLink.addEventListener('click', (e) => {
            e.preventDefault();
            showHomePage();
        });

        const WHATSAPP_NUMBER = '9647770543019';

        checkoutBtn.addEventListener('click', () => {
            if (cartItems.length === 0) return;

            const subtotalIqd = cartItems.reduce((sum, item) => sum + item.priceIqd * item.qty, 0);
            const totalIqd = subtotalIqd + SHIPPING_COST_IQD;
            const currencyLabel = currentCurrency === 'USD' ? 'USD' : 'د.ع';

            const itemsText = cartItems.map(item => (
                `الطلب: ${item.name}\n` +
                `العدد: ${item.qty}\n` +
                `السعر: ${convertPrice(item.priceIqd * item.qty)} ${currencyLabel}`
            )).join('\n\n');

            const message =
                `${itemsText}\n\n` +
                `التوصيل: ${convertPrice(SHIPPING_COST_IQD)} ${currencyLabel}\n` +
                `السعر الاجمالي: ${convertPrice(totalIqd)} ${currencyLabel}`;

            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        });

        /* ============ صفحة التواصل ============ */
        const phoneTrigger = document.getElementById('phoneTrigger');
        const contactPageView = document.getElementById('contactPageView');
        const contactBackBtn = document.getElementById('contactBackBtn');
        const navContactLink = document.querySelector('nav a[href="#contact"]');

        function showContactPage(scroll = true) {
            accountDropdown.classList.remove('open');
            accountTrigger.classList.remove('active');
            mainNav.classList.remove('mobile-open');
            homePageView.style.display = 'none';
            cartPageView.classList.remove('active');
            cartTrigger.classList.remove('active');
            contactPageView.classList.add('active');
            phoneTrigger.classList.add('active');
            navHomeLink.classList.remove('active');
            saveData(STORAGE_KEYS.activePage, 'contact');
            if (window.location.hash !== '#contact') {
                history.replaceState(null, '', '#contact');
            }
            if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function hideContactPage() {
            contactPageView.classList.remove('active');
            phoneTrigger.classList.remove('active');
        }

        phoneTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            showContactPage();
        });

        if (navContactLink) {
            navContactLink.addEventListener('click', (e) => {
                e.preventDefault();
                showContactPage();
            });
        }

        contactBackBtn.addEventListener('click', () => {
            hideContactPage();
            showHomePage();
        });


        /* ============ مبدّل العملة ============ */
        const currIqdBtn = document.getElementById('currIqdBtn');
        const currUsdBtn = document.getElementById('currUsdBtn');
        const currencyRateNote = document.getElementById('currencyRateNote');

        function setCurrency(currency) {
            currentCurrency = currency;
            saveData(STORAGE_KEYS.currency, currentCurrency);
            const isUsd = currency === 'USD';
            currIqdBtn.classList.toggle('active', !isUsd);
            currUsdBtn.classList.toggle('active', isUsd);
            currencyRateNote.textContent = isUsd
                ? `سعر التحويل التقريبي: 1$ = ${USD_TO_IQD_RATE.toLocaleString('en-US')} د.ع`
                : 'الافتراضي: الدينار العراقي (د.ع)';
            renderCart();
        }

        currIqdBtn.addEventListener('click', () => setCurrency('IQD'));
        currUsdBtn.addEventListener('click', () => setCurrency('USD'));

        /* ============ الوضع الليلي والطبيعي ============ */
        const themeToggleBtn = document.getElementById('themeToggleBtn');
        const themeIconMoon = document.getElementById('themeIconMoon');
        const themeIconSun = document.getElementById('themeIconSun');

        function applyTheme(mode) {
            const isDark = mode === 'dark';
            document.body.classList.toggle('dark-mode', isDark);
            themeIconMoon.style.display = isDark ? 'none' : 'block';
            themeIconSun.style.display = isDark ? 'block' : 'none';
            themeToggleBtn.setAttribute('aria-pressed', isDark);
            themeToggleBtn.title = isDark ? 'الوضع الطبيعي' : 'الوضع الليلي';
            try {
                localStorage.setItem('bags_theme', mode);
            } catch (e) {}
        }

        let savedTheme = 'light';
        try {
            savedTheme = localStorage.getItem('bags_theme') || 'light';
        } catch (e) {}
        applyTheme(savedTheme);

        themeToggleBtn.addEventListener('click', () => {
            const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
            applyTheme(nextTheme);
        });

        /* ============ نافذة الإعدادات ============ */
        const navSettingsLink = document.getElementById('navSettingsLink');
        const settingsModal = document.getElementById('settingsModal');
        const closeSettingsModal = document.getElementById('closeSettingsModal');
        const settingsThemeBtn = document.getElementById('settingsThemeBtn');
        const settingsCurrencyBtn = document.getElementById('settingsCurrencyBtn');
        const settingsCurrencyLabel = document.getElementById('settingsCurrencyLabel');
        const resetCartBtn = document.getElementById('resetCartBtn');

        function syncSettingsLabels() {
            if (settingsCurrencyLabel) {
                settingsCurrencyLabel.textContent = currentCurrency === 'USD'
                    ? 'الدولار الأمريكي ($)'
                    : 'الدينار العراقي (د.ع)';
            }
        }

        if (navSettingsLink && settingsModal) {
            navSettingsLink.addEventListener('click', (e) => {
                e.preventDefault();
                mainNav.classList.remove('mobile-open');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                syncSettingsLabels();
                settingsModal.classList.add('open');
            });
        }

        if (closeSettingsModal && settingsModal) {
            closeSettingsModal.addEventListener('click', () => {
                settingsModal.classList.remove('open');
            });
            settingsModal.addEventListener('click', (e) => {
                if (e.target === settingsModal) {
                    settingsModal.classList.remove('open');
                }
            });
        }

        if (settingsThemeBtn) {
            settingsThemeBtn.addEventListener('click', () => {
                const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
                applyTheme(nextTheme);
            });
        }

        if (settingsCurrencyBtn) {
            settingsCurrencyBtn.addEventListener('click', () => {
                const nextCurrency = currentCurrency === 'IQD' ? 'USD' : 'IQD';
                setCurrency(nextCurrency);
                syncSettingsLabels();
            });
        }

        if (resetCartBtn) {
            resetCartBtn.addEventListener('click', () => {
                cartItems = DEFAULT_CART_ITEMS.map(item => ({ ...item }));
                saveData(STORAGE_KEYS.cart, cartItems);
                renderCart();
                settingsModal.classList.remove('open');
            });
        }

        function restoreActivePage() {
            const hash = window.location.hash.replace('#', '');
            let target = hash;
            if (target !== 'cart' && target !== 'contact' && target !== 'home') {
                target = loadSavedData(STORAGE_KEYS.activePage, 'home');
            }

            if (target === 'cart') {
                showCartPage(false);
            } else if (target === 'contact') {
                showContactPage(false);
            } else {
                showHomePage(false);
            }
        }

        window.addEventListener('hashchange', restoreActivePage);

        setCurrency(currentCurrency);
        restoreActivePage();
