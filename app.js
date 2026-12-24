/* ============================================================
   VINOS UNIÓN — INTERACTIVIDAD, CATÁLOGO Y WHATSAPP (app.js)
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
    const WA_PHONE = '573004941172';
    const header = document.querySelector('.site-header');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    function formatCOP(value) {
        return '$' + Number(value).toLocaleString('es-CO');
    }

    /* 1. Navbar scroll state */
    function handleScroll() {
        if (!header) return;
        header.classList.toggle('scrolled', window.scrollY > 30);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    /* 2. Menú móvil accesible */
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            const isOpen = navLinks.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* 3. Toast de notificación */
    let toastEl = document.getElementById('app-toast');
    if (!toastEl) {
        toastEl = document.createElement('div');
        toastEl.id = 'app-toast';
        toastEl.className = 'app-toast';
        toastEl.setAttribute('role', 'status');
        document.body.appendChild(toastEl);
    }
    let toastTimer = null;
    function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toastEl.classList.remove('show');
        }, 2400);
    }

    /* 4. Animaciones de entrada al hacer scroll */
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

    function observeFadeIns() {
        document.querySelectorAll('.fade-in:not(.visible)').forEach(function (el) {
            observer.observe(el);
        });
    }
    observeFadeIns();

    /* 5. Renderizado dinámico desde data/catalogo.js */
    const retailGrid = document.getElementById('productos-grid');
    const anchetasGrid = document.getElementById('anchetas-grid');
    const wholesaleGrid = document.getElementById('distribuidores-grid');

    if (retailGrid && window.VINOS_DATA) {
        retailGrid.innerHTML = window.VINOS_DATA.productos.map(function (p) {
            return (
                '<article class="producto-card fade-in" data-category="' + p.category + '" data-search="' + (p.name + ' ' + p.categoryLabel + ' ' + p.presentation).toLowerCase() + '">' +
                    '<div class="producto-media">' +
                        '<span class="producto-badge">' + p.badge + '</span>' +
                        '<img src="' + p.image + '" alt="' + p.name + ' ' + p.presentation + '" loading="lazy" decoding="async">' +
                    '</div>' +
                    '<div class="producto-body">' +
                        '<span class="producto-meta">' + p.categoryLabel + '</span>' +
                        '<h3>' + p.name + '</h3>' +
                        '<p>' + p.description + '</p>' +
                        '<div class="producto-footer">' +
                            '<span class="producto-precio">' + formatCOP(p.retailPrice) + '</span>' +
                            '<div class="producto-actions">' +
                                '<button type="button" class="btn btn-dorado btn-sm add-to-cart" data-name="' + p.name + '" data-presentation="' + p.presentation + '" data-price="' + p.retailPrice + '">+ Agregar</button>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</article>'
            );
        }).join('');
        observeFadeIns();
    }

    if (anchetasGrid && window.VINOS_DATA) {
        anchetasGrid.innerHTML = window.VINOS_DATA.anchetas.map(function (a) {
            return (
                '<article class="producto-card fade-in">' +
                    '<div class="producto-media">' +
                        '<span class="producto-badge">' + a.badge + '</span>' +
                        '<img src="' + a.image + '" alt="' + a.name + '" loading="lazy" decoding="async">' +
                    '</div>' +
                    '<div class="producto-body">' +
                        '<span class="producto-meta">' + a.categoryLabel + '</span>' +
                        '<h3>' + a.name + '</h3>' +
                        '<p>' + a.description + '</p>' +
                        '<div class="producto-footer">' +
                            '<span class="producto-precio">' + formatCOP(a.retailPrice) + '</span>' +
                            '<div class="producto-actions">' +
                                '<button type="button" class="btn btn-dorado btn-sm add-to-cart" data-name="' + a.name + '" data-presentation="' + a.presentation + '" data-price="' + a.retailPrice + '">+ Agregar</button>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</article>'
            );
        }).join('');
        observeFadeIns();
    }

    if (wholesaleGrid && window.VINOS_DATA) {
        const wholesaleItems = window.VINOS_DATA.productos.concat(window.VINOS_DATA.anchetas).filter(function (item) {
            return Array.isArray(item.wholesaleTiers) && item.wholesaleTiers.length > 0;
        });

        wholesaleGrid.innerHTML = wholesaleItems.map(function (item) {
            const minQty = item.wholesaleTiers[0].min;
            const tiersHtml = item.wholesaleTiers.map(function (t) {
                return '<div class="precio-tier"><span>' + t.label + '</span><strong>' + formatCOP(t.price) + '</strong></div>';
            }).join('');

            return (
                '<article class="producto-card fade-in" data-category="' + item.category + '" data-search="' + (item.name + ' ' + item.categoryLabel + ' ' + item.presentation).toLowerCase() + '">' +
                    '<div class="producto-media">' +
                        '<span class="producto-badge">' + item.badge + '</span>' +
                        '<img src="' + item.image + '" alt="' + item.name + ' ' + item.presentation + '" loading="lazy" decoding="async">' +
                    '</div>' +
                    '<div class="producto-body">' +
                        '<span class="producto-meta">' + item.categoryLabel + ' · ' + item.presentation + '</span>' +
                        '<h3>' + item.name + '</h3>' +
                        '<div class="precios-mayoristas">' + tiersHtml + '</div>' +
                        '<div class="wholesale-qty-row">' +
                            '<label for="qty-' + item.id + '">Cantidad:</label>' +
                            '<input type="number" id="qty-' + item.id + '" class="wholesale-qty-input" min="' + minQty + '" value="' + minQty + '">' +
                            '<button type="button" class="btn btn-dorado btn-sm add-wholesale" data-id="' + item.id + '">+ Agregar</button>' +
                        '</div>' +
                    '</div>' +
                '</article>'
            );
        }).join('');
        observeFadeIns();
    }

    /* 6. Filtros por categoría y búsqueda en tiempo real */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('catalog-search');
    const emptyMsg = document.getElementById('catalog-empty');
    let activeCategory = 'all';

    function applyCatalogFilters() {
        const cards = document.querySelectorAll('.producto-card[data-category]');
        if (!cards.length) return;
        const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
        let visibleCount = 0;

        cards.forEach(function (card) {
            const cat = card.getAttribute('data-category');
            const text = card.getAttribute('data-search') || card.textContent.toLowerCase();
            const matchesCat = activeCategory === 'all' || cat === activeCategory;
            const matchesSearch = !query || text.indexOf(query) !== -1;

            if (matchesCat && matchesSearch) {
                card.classList.remove('hidden');
                visibleCount += 1;
            } else {
                card.classList.add('hidden');
            }
        });

        if (emptyMsg) {
            emptyMsg.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    }

    if (filterButtons.length) {
        filterButtons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                activeCategory = btn.getAttribute('data-filter');
                filterButtons.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');
                applyCatalogFilters();
            });
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', applyCatalogFilters);
    }

    /* 7. Carrito Retail y Mayorista por WhatsApp */
    const isWholesalePage = Boolean(wholesaleGrid);
    const CART_KEY = isWholesalePage ? 'vinos_union_wholesale_cart' : 'vinos_union_retail_cart';

    const cartToggle = document.getElementById('cart-toggle');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartBackdrop = document.getElementById('cart-backdrop');
    const cartClose = document.getElementById('cart-close');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total-value');
    const cartCountEl = document.getElementById('cart-count');
    const cartSendBtn = document.getElementById('cart-send-whatsapp');
    const cartClearBtn = document.getElementById('cart-clear-btn');

    function getCart() {
        try {
            return JSON.parse(localStorage.getItem(CART_KEY)) || [];
        } catch (e) {
            return [];
        }
    }

    function saveCart(cart) {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        renderCart();
    }

    function getWholesaleUnitPrice(itemId, qty) {
        if (!window.VINOS_DATA) return 0;
        const all = window.VINOS_DATA.productos.concat(window.VINOS_DATA.anchetas);
        const found = all.find(function (i) { return i.id === itemId; });
        if (!found || !found.wholesaleTiers) return 0;
        let unitPrice = found.wholesaleTiers[0].price;
        found.wholesaleTiers.forEach(function (tier) {
            if (qty >= tier.min) unitPrice = tier.price;
        });
        return unitPrice;
    }

    function renderCart() {
        if (!cartToggle || !cartItemsContainer) return;
        const cart = getCart();
        const totalQty = cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
        const totalPrice = cart.reduce(function (sum, item) { return sum + item.price * item.qty; }, 0);

        if (cartCountEl) cartCountEl.textContent = String(totalQty);
        if (cartTotalEl) cartTotalEl.textContent = formatCOP(totalPrice);
        cartToggle.classList.toggle('has-items', totalQty > 0);
        if (cartClearBtn) cartClearBtn.style.display = cart.length > 0 ? 'inline-flex' : 'none';

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="color:#666;font-size:0.9rem;">Aún no has agregado productos a tu pedido.</p>';
            return;
        }

        cartItemsContainer.innerHTML = cart.map(function (item, idx) {
            return (
                '<div class="cart-item">' +
                    '<div class="cart-item-info">' +
                        '<strong>' + item.name + '</strong>' +
                        '<span>' + item.presentation + ' · ' + formatCOP(item.price) + ' c/u</span>' +
                    '</div>' +
                    '<div class="cart-item-qty">' +
                        '<button type="button" data-action="dec" data-idx="' + idx + '" aria-label="Disminuir cantidad">-</button>' +
                        '<span>' + item.qty + '</span>' +
                        '<button type="button" data-action="inc" data-idx="' + idx + '" aria-label="Aumentar cantidad">+</button>' +
                    '</div>' +
                '</div>'
            );
        }).join('');
    }

    function openCart() {
        if (cartDrawer && cartBackdrop) {
            cartDrawer.classList.add('open');
            cartBackdrop.classList.add('open');
        }
    }

    function closeCart() {
        if (cartDrawer && cartBackdrop) {
            cartDrawer.classList.remove('open');
            cartBackdrop.classList.remove('open');
        }
    }

    if (cartToggle) cartToggle.addEventListener('click', openCart);
    if (cartClose) cartClose.addEventListener('click', closeCart);
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);

    if (cartClearBtn) {
        cartClearBtn.addEventListener('click', function () {
            saveCart([]);
            showToast('Pedido vaciado');
        });
    }

    if (cartItemsContainer) {
        cartItemsContainer.addEventListener('click', function (e) {
            const btn = e.target.closest('button[data-action]');
            if (!btn) return;
            const idx = parseInt(btn.getAttribute('data-idx'), 10);
            const action = btn.getAttribute('data-action');
            const cart = getCart();
            if (!cart[idx]) return;

            if (action === 'inc') {
                cart[idx].qty += 1;
            } else if (action === 'dec') {
                cart[idx].qty -= 1;
                if (cart[idx].qty <= 0) cart.splice(idx, 1);
            }

            if (isWholesalePage && cart[idx] && cart[idx].id) {
                cart[idx].price = getWholesaleUnitPrice(cart[idx].id, cart[idx].qty);
            }
            saveCart(cart);
        });
    }

    document.addEventListener('click', function (e) {
        const retailBtn = e.target.closest('.add-to-cart');
        if (retailBtn) {
            const name = retailBtn.getAttribute('data-name');
            const presentation = retailBtn.getAttribute('data-presentation');
            const price = parseInt(retailBtn.getAttribute('data-price'), 10);
            const cart = getCart();
            const existing = cart.find(function (i) {
                return i.name === name && i.presentation === presentation;
            });

            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({ name: name, presentation: presentation, price: price, qty: 1 });
            }
            saveCart(cart);
            showToast('Agregado: ' + name + ' (' + presentation + ')');
            return;
        }

        const wholesaleBtn = e.target.closest('.add-wholesale');
        if (wholesaleBtn && window.VINOS_DATA) {
            const itemId = wholesaleBtn.getAttribute('data-id');
            const all = window.VINOS_DATA.productos.concat(window.VINOS_DATA.anchetas);
            const product = all.find(function (i) { return i.id === itemId; });
            if (!product) return;

            const qtyInput = document.getElementById('qty-' + itemId);
            const minQty = product.wholesaleTiers[0].min;
            const qty = Math.max(minQty, parseInt(qtyInput ? qtyInput.value : minQty, 10) || minQty);

            const cart = getCart();
            const existing = cart.find(function (i) { return i.id === itemId; });
            if (existing) {
                existing.qty += qty;
                existing.price = getWholesaleUnitPrice(itemId, existing.qty);
            } else {
                cart.push({
                    id: itemId,
                    name: product.name,
                    presentation: product.presentation,
                    price: getWholesaleUnitPrice(itemId, qty),
                    qty: qty
                });
            }
            saveCart(cart);
            showToast('Agregado: ' + qty + 'x ' + product.name);
        }
    });

    if (cartSendBtn) {
        cartSendBtn.addEventListener('click', function () {
            const cart = getCart();
            if (cart.length === 0) return;

            const headerLine = isWholesalePage
                ? '¡Hola Vinos Unión! Soy distribuidor y quiero hacer el siguiente pedido mayorista:'
                : '¡Hola Vinos Unión! Quisiera hacer el siguiente pedido:';
            const lines = [headerLine, ''];
            let total = 0;

            cart.forEach(function (item) {
                const sub = item.price * item.qty;
                total += sub;
                lines.push('• ' + item.qty + 'x ' + item.name + ' (' + item.presentation + ') — ' + formatCOP(item.price) + ' c/u = ' + formatCOP(sub));
            });
            lines.push('', 'Total estimado: ' + formatCOP(total));

            const url = 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(lines.join('\n'));
            window.open(url, '_blank', 'noopener');
        });
    }

    renderCart();

    /* 8. Validación del formulario de distribuidores (contacto.html) */
    const form = document.getElementById('miForm');
    if (form) {
        const campos = {
            userName:  { el: document.getElementById('userName'),  error: document.getElementById('error-nombre'),   min: 3 },
            email:     { el: document.getElementById('email'),     error: document.getElementById('error-email'),    min: 0 },
            userPhone: { el: document.getElementById('userPhone'), error: document.getElementById('error-telefono'), min: 7 },
            userCity:  { el: document.getElementById('userCity'),  error: document.getElementById('error-ciudad'),   min: 2 }
        };

        function mostrarError(campo, mensaje) {
            campo.error.textContent = mensaje;
            campo.error.classList.add('visible');
            campo.el.style.borderColor = '#ff7b7b';
        }

        function limpiarError(campo) {
            campo.error.classList.remove('visible');
            campo.el.style.borderColor = '';
        }

        function validarCampo(campo) {
            const valor = campo.el.value.trim();
            if (!valor) {
                mostrarError(campo, 'Este campo es obligatorio.');
                return false;
            }
            if (campo.el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
                mostrarError(campo, 'Ingresa un correo electrónico válido.');
                return false;
            }
            if (campo.el.type === 'tel' && valor.replace(/\D/g, '').length < 7) {
                mostrarError(campo, 'Ingresa un número de teléfono válido.');
                return false;
            }
            if (valor.length < campo.min) {
                mostrarError(campo, 'Este campo es demasiado corto.');
                return false;
            }
            limpiarError(campo);
            return true;
        }

        Object.values(campos).forEach(function (campo) {
            campo.el.addEventListener('blur', function () { validarCampo(campo); });
            campo.el.addEventListener('input', function () { limpiarError(campo); });
        });

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            let valido = true;
            Object.values(campos).forEach(function (campo) {
                if (!validarCampo(campo)) valido = false;
            });
            if (!valido) return;

            const nombre   = campos.userName.el.value.trim();
            const email    = campos.email.el.value.trim();
            const telefono = campos.userPhone.el.value.trim();
            const ciudad   = campos.userCity.el.value.trim();
            const mensaje  = document.getElementById('userMessage').value.trim();

            const texto = [
                '¡Hola Vinos Unión! Me interesa ser distribuidor.',
                '',
                'Nombre: ' + nombre,
                'Correo: ' + email,
                'Teléfono: ' + telefono,
                'Ciudad: ' + ciudad,
                mensaje ? 'Mensaje: ' + mensaje : ''
            ].filter(Boolean).join('\n');

            const urlWhatsApp = 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(texto);
            const exito = document.getElementById('form-exito');
            if (exito) exito.classList.add('visible');
            form.reset();

            setTimeout(function () {
                window.open(urlWhatsApp, '_blank', 'noopener');
            }, 600);
        });
    }
});
