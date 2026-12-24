/* ============================================================
   VINOS UNIÓN — PROPUESTA INTERACTIVA (app.js)
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
    const header = document.querySelector('.site-header');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    /* 1. Navbar scroll state */
    function handleScroll() {
        if (!header) return;
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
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

    /* 3. Animaciones de entrada al hacer scroll */
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.fade-in').forEach(function (el) {
        observer.observe(el);
    });

    /* 4. Filtros de catálogo (productos.html) */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.producto-card[data-category]');

    if (filterButtons.length && productCards.length) {
        filterButtons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                const target = btn.getAttribute('data-filter');

                filterButtons.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');

                productCards.forEach(function (card) {
                    const category = card.getAttribute('data-category');
                    if (target === 'all' || category === target) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    }

    /* 5. Carrito / Lista de pedido rápido por WhatsApp */
    const CART_KEY = 'vinos_union_propuesta_cart';
    const cartToggle = document.getElementById('cart-toggle');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartBackdrop = document.getElementById('cart-backdrop');
    const cartClose = document.getElementById('cart-close');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total-value');
    const cartCountEl = document.getElementById('cart-count');
    const cartSendBtn = document.getElementById('cart-send-whatsapp');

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

    function formatCOP(value) {
        return '$' + value.toLocaleString('es-CO');
    }

    function renderCart() {
        if (!cartToggle || !cartItemsContainer) return;
        const cart = getCart();
        const totalQty = cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
        const totalPrice = cart.reduce(function (sum, item) { return sum + item.price * item.qty; }, 0);

        if (cartCountEl) cartCountEl.textContent = String(totalQty);
        if (cartTotalEl) cartTotalEl.textContent = formatCOP(totalPrice);

        if (totalQty > 0) {
            cartToggle.classList.add('has-items');
        } else {
            cartToggle.classList.remove('has-items');
        }

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="color:#666;font-size:0.9rem;">Aún no has agregado productos a tu pedido.</p>';
            return;
        }

        cartItemsContainer.innerHTML = cart.map(function (item, idx) {
            return (
                '<div class="cart-item">' +
                    '<div class="cart-item-info">' +
                        '<strong>' + item.name + '</strong>' +
                        '<span>' + item.presentation + ' · ' + formatCOP(item.price) + '</span>' +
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
            saveCart(cart);
        });
    }

    document.querySelectorAll('.add-to-cart').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const name = btn.getAttribute('data-name');
            const presentation = btn.getAttribute('data-presentation');
            const price = parseInt(btn.getAttribute('data-price'), 10);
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
            openCart();
        });
    });

    if (cartSendBtn) {
        cartSendBtn.addEventListener('click', function () {
            const cart = getCart();
            if (cart.length === 0) return;

            const lines = ['¡Hola Vinos Unión! Quisiera hacer el siguiente pedido:', ''];
            let total = 0;
            cart.forEach(function (item) {
                const sub = item.price * item.qty;
                total += sub;
                lines.push('• ' + item.qty + 'x ' + item.name + ' (' + item.presentation + ') — ' + formatCOP(sub));
            });
            lines.push('', 'Total estimado: ' + formatCOP(total));

            const url = 'https://wa.me/573004941172?text=' + encodeURIComponent(lines.join('\n'));
            window.open(url, '_blank', 'noopener');
        });
    }

    renderCart();

    /* 6. Validación del formulario de distribuidores (contacto.html) */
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

            const urlWhatsApp = 'https://wa.me/573004732293?text=' + encodeURIComponent(texto);
            const exito = document.getElementById('form-exito');
            if (exito) exito.classList.add('visible');
            form.reset();

            setTimeout(function () {
                window.open(urlWhatsApp, '_blank', 'noopener');
            }, 700);
        });
    }
});
