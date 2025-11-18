$(function () {
    $('form').on('invalid-form.validate', function (event, validator) {
        $('.form-control').removeClass('is-invalid');

        validator.errorList.forEach(function (err) {
            const el = $(err.element);
            el.addClass('is-invalid');
            el.next('.invalid-feedback').text(err.message);
        });
    });
});