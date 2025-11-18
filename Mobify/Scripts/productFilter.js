$(function () {
    const priceRange = $('#priceRange');
    const priceValues = [1000, 150000];

    const brands = $('input[id^="brand"]');
    const categories = $('[name="category"]');
    const ratings = $('[name="rating"]');
    const defaultRating = $('[name="rating"][value="0"]');

    const filterClearLink = $('#filterClear');
    const categoryReset = $('#categoryReset');
    const priceReset = $('#priceReset');
    const ratingReset = $('#ratingReset');
    const brandFilterCount = $('#brandFilterCount');

    function setPriceRangeText(vals = priceValues) {
        $('#priceRangeText').html(vals.map(v => '&#8377;' + v.toLocaleString('en-IN')).join(' - '));
    }

    function setRatingText(val) {
        $('#ratingText').html((val < 5 ? '&ge; ' : '') + val);
    }

    function applyFilters() {
        const Brands = [];
        brands.filter(':checked').each(function () {
            Brands.push($(this).val());
        });

        const brandCount = Brands.length;

        const Category = categories.filter(':checked').val();
        const PriceRange = priceRange.slider('values');
        const Rating = ratings.filter(':checked').val();

        const filterData = { Brands, Category, PriceRange, Rating };

        let totalFiltercount = 0;

        if (brandCount > 0) {
            totalFiltercount++;
        }

        brandFilterCount.text(brandCount);

        if (Category) {
            categoryReset.removeClass('d-none');
            totalFiltercount++;
        } else {
            categoryReset.addClass('d-none');
        }

        if (PriceRange[0] !== priceValues[0] || PriceRange[1] !== priceValues[1]) {
            priceReset.removeClass('d-none');
            totalFiltercount++;
        } else {
            priceReset.addClass('d-none');
        }

        if (Rating !== '0') {
            ratingReset.removeClass('d-none');
            totalFiltercount++;
        } else {
            ratingReset.addClass('d-none');
        }

        if (totalFiltercount > 0) {
            filterClearLink.removeClass('d-none');
        } else {
            filterClearLink.addClass('d-none');
        }

        $('#totalFilterCount').text(totalFiltercount);

        $.ajax({
            url: '/Home/FilterProducts',
            type: 'GET',
            data: filterData,
            traditional: true,
            success: function (result) {
                $('#productList').html(result);
            },
            error: function (xhr, status, error) {
                console.error("Filter failed: " + error);
                alert('An error occurred while fetching products.');
            }
        });
    }

    function filterClear() {
        $('#filterCollapse input').prop('checked', false);

        priceRange.slider('values', priceValues);
        setPriceRangeText();

        defaultRating.prop('checked', true);
        setRatingText(defaultRating.val());
    }

    priceRange.slider({
        range: true,
        min: priceValues[0],
        max: priceValues[1],
        values: priceValues,
        classes: {
            'ui-slider': 'cs-ui-slider',
            'ui-slider-handle': 'cs-ui-slider-handle',
            'ui-slider-range': 'cs-ui-slider-range'
        },
        slide: function (event, ui) {
            setPriceRangeText(ui.values);
        },
        stop: applyFilters
    });

    setPriceRangeText();

    ratings.on('change', function () {
        setRatingText($(this).val());
    });

    $('.rating-group .rating-icon')
        .on('mouseenter', function () {
            setRatingText($('#' + $(this).attr('for')).val());
        })
        .on('mouseleave', function () {
            setRatingText(ratings.filter(':checked').val());
        });

    $('#filterCollapse input').on('change', applyFilters);

    $('[data-brand-name]').on('click', function () {
        const brandName = $(this).data('brand-name');
        filterClear();

        $(`input[id^="brand"][value="${brandName}"]`).prop('checked', true);

        applyFilters();
    });

    $('[data-category-name]').on('click', function () {
        const categoryName = $(this).data('category-name');
        filterClear();

        $(`[name="category"][value="${categoryName}"]`).prop('checked', true);

        applyFilters();
    });

    $('#brandSelectAll').on('click', function (e) {
        e.preventDefault();
        brands.prop('checked', true);
        applyFilters();
    });

    $('#brandDeselectAll').on('click', function (e) {
        e.preventDefault();
        brands.prop('checked', false);
        applyFilters();
    });

    categoryReset.on('click', function (e) {
        e.preventDefault();
        categories.prop('checked', false);
        applyFilters();
    });

    priceReset.on('click', function (e) {
        e.preventDefault();
        priceRange.slider('values', priceValues);
        setPriceRangeText();
        applyFilters();
    });

    ratingReset.on('click', function (e) {
        e.preventDefault();
        defaultRating.prop('checked', true);
        setRatingText(defaultRating.val());
        applyFilters();
    });

    filterClearLink.on('click', function (e) {
        e.preventDefault();
        filterClear();
        applyFilters();
    });
});