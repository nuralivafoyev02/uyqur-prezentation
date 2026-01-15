const animatedItems = document.querySelectorAll('.card, .step, .mockup, .cta');
animatedItems.forEach(el => {
el.style.opacity = '0';
el.style.transform = 'translateY(30px)';
el.style.transition = 'all 0.7s ease';
});


const observer = new IntersectionObserver(entries => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.style.opacity = '1';
entry.target.style.transform = 'translateY(0)';
observer.unobserve(entry.target);
}
});
}, { threshold: 0.15 });


animatedItems.forEach(el => observer.observe(el));


// Hero button hover micro-interaction
document.querySelectorAll('.actions a').forEach(btn => {
btn.addEventListener('mouseenter', () => {
btn.style.transform = 'translateY(-2px) scale(1.03)';
btn.style.transition = 'all 0.25s ease';
});
btn.addEventListener('mouseleave', () => {
btn.style.transform = 'translateY(0) scale(1)';
});
});


console.log('Animations enabled');