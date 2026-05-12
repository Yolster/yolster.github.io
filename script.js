document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll('.bento-item-fade');
  
  // Staggered fade in on load for items already in view
  cards.forEach((card, index) => {
    // We add a slight delay based on the index to create a staggered loading effect
    setTimeout(() => {
      card.classList.add('is-visible');
    }, 100 * index); 
  });
});
