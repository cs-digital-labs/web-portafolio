// Manejo del menú móvil
const menubtn = document.getElementById('menu-btn');
const navLinks = document.querySelector('.hidden.md\\:flex');

menubtn.addEventListener('click', () => {
    const menubtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuLinks = document.querySelectorAll('#mobile-menu a');

    menubtn.onclick = () => mobileMenu.classList.remove('hidden');
    closeBtn.onclick = () => mobileMenu.classList.add('hidden');

    // Cerrar menú al hacer clic en un link
    menuLinks.forEach(link => {
        link.onclick = () => mobileMenu.classList.add('hidden');
    });
    alert('Menú móvil activado. En una versión final, aquí se despliega un menú lateral elegante.');
});

// Efecto de cambio de color en el Navbar al hacer scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('bg-white', 'shadow-md');
        nav.classList.remove('bg-white/80');
    } else {
        nav.classList.remove('bg-white', 'shadow-md');
        nav.classList.add('bg-white/80');
    }
});