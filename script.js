document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCountSpan = document.querySelector('.cart-count');
    const cartIcon = document.querySelector('.cart-icon');
    let cartItemCount = 0;

    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // Update cart count
            cartItemCount++;
            cartCountSpan.textContent = cartItemCount;

            // Add 'added' class for button animation
            const clickedButton = event.target;
            clickedButton.classList.add('added');
            clickedButton.textContent = 'Added!';

            // Remove 'added' class after animation to allow repeat
            setTimeout(() => {
                clickedButton.classList.remove('added');
                clickedButton.textContent = 'Add to Cart'; // Reset text
            }, 700); // Should match animation duration

            // Animate cart icon
            cartIcon.classList.add('animated');
            setTimeout(() => {
                cartIcon.classList.remove('animated');
            }, 500); // Should match shake animation duration
        });
    });
});