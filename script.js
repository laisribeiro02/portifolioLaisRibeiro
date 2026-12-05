// MENU DO CELULAR
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
};

// ROLAGEM DA PÁGINA
let sections = document.querySelectorAll('section');
let navlinks = document.querySelectorAll('header nav a');
let header = document.querySelector('header');

window.onscroll = () => {
    let top = window.scrollY;

    sections.forEach(sec => {
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navlinks.forEach(link => link.classList.remove('active'));
            document.querySelector('header nav a[href="#' + id + '"]').classList.add('active');
        }
    });

    header.classList.toggle('sticky', top > 100);

    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};

// BOTÕES SAIBA MAIS DOS SERVIÇOS
const botoes = document.querySelectorAll('.servicos .btn');

botoes.forEach(botao => {
    botao.addEventListener('click', event => {
        event.preventDefault();
        window.open('https://www.linkedin.com/in/la%C3%ADs-ribeiro-604ba2223/', '_blank');
    });
});

// ANIMAÇÃO AO ROLAR
ScrollReveal({
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .servicos-container, .portfolio-box', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .sobre-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .sobre-content', { origin: 'right' });

// ANIMAÇÃO DE TEXTO
const typed = new Typed('.multiple-text', {
    strings: ['Designer Institucional', 'Designer Gráfico', 'Desenvolvedora FrontEnd'],
    typeSpeed: 70,
    backSpeed: 50,
    backDelay: 300,
    loop: true
});