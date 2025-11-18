const key = 'cart';

function getCart() {
    const cart = localStorage.getItem(key);
    return cart ? JSON.parse(cart) : [];
}

function setCart(cart) {
    localStorage.setItem(key, JSON.stringify(cart));
}

function updateCartSummary() {
    const cart = getCart();
    const formatter = new Intl.NumberFormat('en-IN', {
        style: 'decimal',
        maximumFractionDigits: 0
    });
    const offcanvasFooter = $('.offcanvas-footer');

    let itemList;

    if (cart.length > 0) {
        itemList = cart.map((item) => {
            const price = formatter.format(item.price);
            const totalPrice = formatter.format(item.price * item.quantity);

            const fullStars = Math.floor(item.rating);
            const hasHalfStar = (item.rating - fullStars) >= 0.5;
            const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

            let rating = '';

            for (let i = 0; i < fullStars; i++) {
                rating += '<i class="fa fa-star me-1"></i>';
            }

            if (hasHalfStar) {
                rating += '<i class="fa fa-star-half-o me-1"></i>';
            }

            for (let i = 0; i < emptyStars; i++) {
                rating += '<i class="fa fa-star-o me-1"></i>';
            }

            return (
                `<div class="card">
                    <img src="/Content/Images/products/${item.id}/thumbnail_1.jpg" class="card-img-top" alt="${item.name}">
                    <div class="card-body">
                        <h5 class="card-title fw-bold">${item.name}</h5>
                        <p class="text-muted small">Product ID: ${item.id}<br />${item.brand} | ${item.category}</p>
                        <p class="fs-5 fw-bold text-primary">&#8377;${price}</p>
                        <p>
                            <span class="text-warning">${rating}</span>
                            <span class="small text-muted">(${item.rating})</span>
                        </p>
                        <div class="d-flex align-items-center mb-3">
                            <h5 class="fw-normal me-3">Quantity:</h5>
                            <input class="form-control" type="number" value="${item.quantity}" min="1" onchange="setQuantity(${item.id}, this);" style="max-width: 80px;">
                        </div>
                        <p class="fs-6 fw-bold">Total: <span class="text-primary">&#8377;${totalPrice}</span></p>
                        <a href="/Products/Details/${item.id}?quantity=${item.quantity}" class="btn btn-outline-primary w-100 mb-3">Buy Now</a>
                        <button class="btn btn-outline-danger w-100" onclick="removeFromCart(${item.id})">Remove from Cart</button>
                    </div>
                </div>`
            );
        }).join('');

        offcanvasFooter.removeClass('d-none');
        offcanvasFooter.addClass('d-flex');
    } else {
        itemList =
            `<div class="text-center">
                <svg xmlns="http://www.w3.org/2000/svg" height="75" viewBox="0 0 16 16" style="fill: rgba(0, 0, 0, 0.25);">
                    <path d="M9 5.5a.5.5 0 0 0-1 0V7H6.5a.5.5 0 0 0 0 1H8v1.5a.5.5 0 0 0 1 0V8h1.5a.5.5 0 0 0 0-1H9z" />
                    <path d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 3H2.89l-.405-1.621A.5.5 0 0 0 2 1zm3.915 10L3.102 4h10.796l-1.313 7zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
                </svg>
                <p class="fw-bold mt-4 text-body-tertiary">Looks like you haven't added to your cart yet. Add a product to see it here.</p>
            </div>`;

        offcanvasFooter.removeClass('d-flex');
        offcanvasFooter.addClass('d-none');
    }

    $('.offcanvas-body').html(itemList);
    $('.cart-count').text(cart.length);
}

function addToCart(id, name, brand, category, price, rating, quantity = 1) {
    const cart = getCart();
    const cartItem = cart.find((item) => item.id === id);

    if (cartItem) {
        cartItem.quantity += quantity;
    } else {
        cart.push({ id, name, brand, category, price, rating, quantity });
    }

    setCart(cart);
    updateCartSummary();
}

function setQuantity(id, el) {
    const cart = getCart();
    const cartItem = cart.find((item) => item.id === id);

    cartItem.quantity = parseInt($(el).val());

    setCart(cart);
    updateCartSummary();
}

function removeFromCart(id) {
    const cart = getCart();
    const newCart = cart.filter((item) => item.id !== id);

    setCart(newCart);
    updateCartSummary();
}