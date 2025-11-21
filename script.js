// Simple cart counter
document.addEventListener('DOMContentLoaded', () => {
  const addButtons = document.querySelectorAll('.add-btn');
  const cartCount = document.getElementById('cartCount');

  let count = 0;

  addButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      count++;
      cartCount.textContent = count;
      cartCount.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(1.3)' },
          { transform: 'scale(1)' }
        ],
        { duration: 250, easing: 'ease-out' }
      );
    });
  });
});
