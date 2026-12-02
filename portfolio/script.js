const progress = document.querySelector('.progress');
const updateProgress = () => { const max = document.documentElement.scrollHeight - innerHeight; progress.style.width = `${max ? (scrollY / max) * 100 : 0}%`; };
addEventListener('scroll', updateProgress, { passive: true }); updateProgress();
document.querySelector('#year').textContent = new Date().getFullYear();
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-in'); observer.unobserve(entry.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
