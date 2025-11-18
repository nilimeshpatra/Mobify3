$(function () {
    const thumbnails = $('.product-thumbnail');
    const cartBtn = $('[data-product-id]');
    const quantityInput = $('#quantity');
    const params = new URLSearchParams(window.location.search);
    const quantityParam = params.get('quantity');

    function changeThumbnail() {
        const thumbnail = $(this);
        const newSrc = thumbnail.attr('src');

        $('#activeThumbnail').attr('src', newSrc);

        thumbnails.removeClass('border-3');
        thumbnail.addClass('border-3');
    }

    function updateTotalPrice() {
        const formatter = new Intl.NumberFormat('en-IN', {
            style: 'decimal',
            maximumFractionDigits: 0
        });
        const quantity = parseInt(quantityInput.val());
        const price = parseFloat(cartBtn.data('product-price'));

        $('#totalPrice').html('&#8377;' + formatter.format(price * quantity));
    }

    if (quantityParam && !isNaN(quantityParam) && parseInt(quantityParam) > 0) {
        const qty = parseInt(quantityParam);
        quantityInput.val(qty);
    }

    updateTotalPrice();

    changeThumbnail.call(thumbnails.first());
    thumbnails.on('click', changeThumbnail);

    $('[data-bs-toggle="tooltip"]').each(function () {
        const tooltip = new bootstrap.Tooltip(this, {
            title: 'Added to Cart!',
            trigger: 'click'
        });

        $(this).on('click', function () {
            setTimeout(() => {
                tooltip.hide();
            }, 500);
        });
    });

    quantityInput.on('change', updateTotalPrice);

    cartBtn.on('click', function () {
        const product = $(this);
        const id = product.data('product-id');
        const name = product.data('product-name');
        const brand = product.data('product-brand');
        const category = product.data('product-category');
        const price = parseFloat(product.data('product-price'));
        const rating = parseFloat(product.data('product-rating'));
        const quantity = parseInt(quantityInput.val());
        addToCart(id, name, brand, category, price, rating, quantity);
    });
});