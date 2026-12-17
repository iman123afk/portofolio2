const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-menu');
const header = document.querySelector('.site-header');

const setMenuOpen = (isOpen) => {
	menuButton.setAttribute('aria-expanded', String(isOpen));
	menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
	navigation.classList.toggle('is-open', isOpen);
};

menuButton.addEventListener('click', () => {
	setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});

navigation.querySelectorAll('a').forEach((link) => {
	link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', (event) => {
	if (event.key === 'Escape') setMenuOpen(false);
});

const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

if ('IntersectionObserver' in window) {
	const revealObserver = new IntersectionObserver((entries, observer) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.remove('is-pending');
				entry.target.classList.add('is-visible');
				observer.unobserve(entry.target);
			}
		});
	}, { threshold: 0.14 });

	document.querySelectorAll('.reveal').forEach((element) => {
		element.classList.add('is-pending');
		revealObserver.observe(element);
	});
}
