// Wait until the DOM is ready
document.addEventListener('DOMContentLoaded', function () {
    const submitBtn = document.getElementById('submit-btn');

    if (submitBtn) {
        submitBtn.addEventListener('click', function (e) {
            // Prevent the page from actually submitting/reloading (so the alert is visible)
            e.preventDefault();
            alert('Thank you for this class!');
        });
    }
});