// script.js

// Navbar scroll
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    if (window.scrollY > 500) backToTop.classList.add('visible');
    else backToTop.classList.remove('visible');
}, { passive: true });

// Menu mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// Voltar ao topo
if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Fallback de imagem com erro (Personagens e Grupo)
// Se a foto não carregar, esconde ela e mostra a inicial/número no fundo
document.querySelectorAll('.personagem-img img, .grupo-img img').forEach(img => {
    img.addEventListener('error', () => {
        img.classList.add('erro');
    });
});

// Citações rotativas
const citacoes = [
    '"Enquanto houver no mundo ignorância e miséria, livros como este não serão inúteis."',
    '"O amor é o único bem que se multiplica quando é dividido."',
    '"Mesmo a noite mais escura termina e o sol nasce."',
    '"Não há nem má erva nem homem mau; há apenas maus cultivadores."',
    '"O futuro pertence a quem acredita na beleza de seus sonhos."',
    '"A suprema felicidade da vida é a convicção de que somos amados."'
];

const citacaoTexto = document.getElementById('citacaoTexto');
const novaCitacao = document.getElementById('novaCitacao');
let citacaoIndex = 0;
let citacaoTimer = null;
let trocando = false;

function trocarCitacao() {
    if (trocando || !citacaoTexto) return;
    trocando = true;
    citacaoTexto.style.opacity = '0';

    setTimeout(() => {
        citacaoIndex = (citacaoIndex + 1) % citacoes.length;
        citacaoTexto.textContent = citacoes[citacaoIndex];
        citacaoTexto.style.opacity = '1';
        trocando = false;
    }, 300);
}

function iniciarAutoCitacao() {
    if (citacaoTimer) clearInterval(citacaoTimer);
    citacaoTimer = setInterval(trocarCitacao, 8000);
}

if (citacaoTexto) {
    iniciarAutoCitacao();
    if (novaCitacao) {
        novaCitacao.addEventListener('click', () => {
            trocarCitacao();
            iniciarAutoCitacao();
        });
    }
}

// Fade-in das seções
const secoes = document.querySelectorAll('.section');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

    secoes.forEach(sec => {
        sec.style.opacity = '0';
        sec.style.transform = 'translateY(20px)';
        sec.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(sec);
    });

    setTimeout(() => {
        secoes.forEach(sec => {
            if (sec.style.opacity === '0') {
                const rect = sec.getBoundingClientRect();
                if (rect.top < window.innerHeight) {
                    sec.style.opacity = '1';
                    sec.style.transform = 'translateY(0)';
                }
            }
        });
    }, 1000);
}