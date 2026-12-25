const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) {
  document.querySelectorAll('.card').forEach((card, i) => {
    card.animate(
      [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 500, delay: i * 120, easing: 'ease-out', fill: 'backwards' }
    );
  });
}

const viewer = document.createElement('dialog');
viewer.style.cssText = 'padding:0;border:none;background:transparent;max-width:95vw;max-height:95vh;cursor:zoom-out';
const bigImage = document.createElement('img');
bigImage.style.cssText = 'display:block;max-width:95vw;max-height:90vh;border-radius:10px';
viewer.appendChild(bigImage);
document.body.appendChild(viewer);
viewer.addEventListener('click', () => viewer.close()); 

document.querySelectorAll('.card img').forEach((img) => {
  img.style.cursor = 'zoom-in';
  img.tabIndex = 0; 
  const open = () => {
    bigImage.src = img.src;
    bigImage.alt = img.alt;
    viewer.showModal();
  };
  img.addEventListener('click', open);
  img.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') open();
  });
});
