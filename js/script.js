// ===== CONFIGURAÇÃO DAS SEÇÕES =====
// Array com todas as seções a serem carregadas - CAMINHO CORRETO PARA SUA ESTRUTURA
const sections = [
    'pages/inicio/inicio',
    'pages/sobre/sobre', 
    'pages/diferenciais/diferenciais',
    'pages/galeria/galeria',
    'pages/protecao/protecao',
    'pages/depoimentos/depoimentos',
    'pages/localizacao/localizacao',
    'pages/contato/contato'
];

// ===== FUNÇÃO PRINCIPAL PARA CARREGAR SEÇÕES =====
// Função para carregar uma seção individual
async function loadSection(sectionPath) {
    try {
        const response = await fetch(`${sectionPath}.html`);
        if (!response.ok) throw new Error('Seção não encontrada');
        const html = await response.text();
        return html;
    } catch (error) {
        console.error(`Erro ao carregar ${sectionPath}:`, error);
        return `<div class="container text-center py-5">
            <h3>Erro ao carregar a seção</h3>
        </div>`;
    }
}

// ===== CARREGAMENTO DO CSS DAS SEÇÕES =====
// Função para carregar o CSS de uma seção
function loadSectionCSS(sectionPath) {
    const cssPath = `${sectionPath}.css`;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = cssPath;
    document.head.appendChild(link);
}

// ===== CARREGAMENTO DE TODAS AS SEÇÕES =====
// Carrega todas as seções quando a página abre
async function loadAllSections() {
    const mainContent = document.getElementById('main-content');
    
    // Itera sobre cada seção definida no array
    for (const section of sections) {
        // Carrega o HTML da seção
        const sectionHTML = await loadSection(section);
        mainContent.innerHTML += sectionHTML;
        
        // Carrega o CSS específico da seção
        loadSectionCSS(section);
    }
    
    // ===== INICIALIZAÇÃO DAS FUNCIONALIDADES =====
    // Inicializa todas as funcionalidades após carregar todo o conteúdo
    initSmoothScroll();
    initHeaderScroll();
    initContactForm();
    initAnimations();
}

// ===== SCROLL SUAVE ENTRE SEÇÕES =====
// Navegação suave entre seções
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 80, // Ajuste para o header fixo
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ===== EFEITO DE SCROLL NO HEADER =====
// Efeito de scroll no header
function initHeaderScroll() {
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.cabecalho');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// ===== VALIDAÇÃO DO FORMULÁRIO =====
// Validação do formulário de contato
function initContactForm() {
    const form = document.getElementById('formContato');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Solicitação enviada com sucesso! Entraremos em contato em breve.');
            form.reset();
        });
    }
}

// ===== ANIMAÇÕES DE ENTRADA =====
// Animação de entrada para elementos
function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    // Elementos que receberão animação
    const animatedElements = document.querySelectorAll('.diferencial, .galeria-item, .depoimento-card, .protecao-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
}

// ===== INICIALIZAÇÃO DA PÁGINA =====
// Inicia tudo quando a página carrega
document.addEventListener('DOMContentLoaded', loadAllSections);