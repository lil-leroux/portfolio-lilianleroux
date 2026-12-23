const hamburger = document.querySelector('.header .nav-bar .nav-list .hamburger');
const mobile_menu = document.querySelector('.header .nav-bar .nav-list ul');
const menu_item = document.querySelectorAll('.header .nav-bar .nav-list ul li a');
const header = document.querySelector('.header.container');
if (window.matchMedia("(max-width: 768px)").matches || (navigator.deviceMemory && navigator.deviceMemory < 4)) {
    const interactive = document.querySelector('.interactive');
    if (interactive) interactive.style.display = 'none';
}
const setMenu = (open) => {
	hamburger.classList.toggle('active', open);
	mobile_menu.classList.toggle('active', open);
	hamburger.setAttribute('aria-expanded', String(open));
};

hamburger.addEventListener('click', () => {
	setMenu(!mobile_menu.classList.contains('active'));
});

hamburger.addEventListener('keydown', (event) => {
	if (event.key === 'Enter' || event.key === ' ') {
		event.preventDefault();
		setMenu(!mobile_menu.classList.contains('active'));
	}
});

document.addEventListener('scroll', () => {
	var scroll_position = window.scrollY;
	if (scroll_position > 50) {
		header.style.backgroundColor = '#102540';//'#D98471'
		
	} else {
		header.style.backgroundColor = 'transparent';
	}
});

menu_item.forEach((item) => {
	item.addEventListener('click', () => {
		setMenu(false);
	});
});