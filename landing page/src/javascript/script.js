// ===== REFATORAÇÃO FINAL - MENU COMPLETO COM SCROLL SPY =====
$(function() {
    'use strict';

    // ---------- CONSTANTES / CACHE ----------
    const $window          = $(window);
    const $body            = $('body');
    const $mobileBtn       = $('#mobile_btn');
    const $mobileMenu      = $('#mobile_menu');
    const $mobileNavLinks  = $('#mobile_nav-list a');
    const $desktopNavLinks = $('#nav-list a');
    const $allNavLinks     = $desktopNavLinks.add($mobileNavLinks);
    const $sections        = $('section');  // assume que cada bloco é <section id="...">

    const HEADER_OFFSET    = () => $('#header').height() || 80; // dinâmico
    const SCROLL_DEBOUNCE  = 50; // ms (0 para imediato)

    let scrollTimeout;

    // ---------- FUNÇÕES ----------

    // Atualiza item ativo do menu (desktop e mobile sincronizados)
    function setActiveMenuItem(sectionId) {
        // Remove de todos
        $('.nav-item').removeClass('active');
        // Adiciona no link correspondente (usa atributo href="#...")
        $(`a[href="#${sectionId}"]`).closest('.nav-item').addClass('active');
    }

    // Fecha menu mobile e limpa overlay
    function closeMobileMenu() {
        if (!$mobileMenu.hasClass('active')) return;

        $mobileMenu.removeClass('active');
        $mobileBtn.find('i').removeClass('fa-times').addClass('fa-bars');
        $('.menu-overlay').remove();
        $body.css('overflow', 'auto');
    }

    // Abre menu mobile
    function openMobileMenu() {
        $mobileMenu.addClass('active');
        $mobileBtn.find('i').removeClass('fa-bars').addClass('fa-times');
        // Overlay: só adiciona se não existir
        if (!$('.menu-overlay').length) {
            $body.append('<div class="menu-overlay"></div>');
        }
        $body.css('overflow', 'hidden');
    }

    // Alterna menu mobile
    function toggleMobileMenu() {
        if ($mobileMenu.hasClass('active')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }

    // Rola até a seção alvo
    function scrollToSection(targetHref) {
        const $target = $(targetHref);
        if (!$target.length) return;
        $('html, body').stop(true, true).animate({
            scrollTop: $target.offset().top - HEADER_OFFSET()
        }, 600);
    }

    // Atualiza ativo baseado na rolagem (scroll spy real)
    function onScrollUpdate() {
        const scrollTop = $window.scrollTop() + HEADER_OFFSET() + 20; // margem

        let currentId = '';

        $sections.each(function() {
            const $section = $(this);
            const sectionTop = $section.offset().top;
            const sectionBottom = sectionTop + $section.outerHeight();

            if (scrollTop >= sectionTop && scrollTop < sectionBottom) {
                currentId = $section.attr('id');
                return false; // break loop
            }
        });

        if (currentId) {
            setActiveMenuItem(currentId);
        }
        // Se não achou nenhuma (ex.: topo antes da primeira seção), mantém a última definida
    }

    // Debounce para scroll
    function debouncedScroll() {
        if (scrollTimeout) clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(onScrollUpdate, SCROLL_DEBOUNCE);
    }

    // Efeito de clique nos botões
    function applyButtonEffects() {
        $('.btn-dft, .hero-social a').on({
            mousedown: function() { $(this).css('transform', 'translateY(1px)'); },
            mouseup: function()   { $(this).css('transform', 'translateY(-2px)'); },
            mouseleave: function(){ $(this).css('transform', 'translateY(0)'); }
        });
    }

    // ---------- INICIALIZAÇÃO ----------
    function init() {
        // Remove 'active' extra de todos itens, mantendo o primeiro (Sobre)
        $('.nav-item').not(':first').removeClass('active');
        
        // Se URL veio com hash, ativa a seção correspondente
        if (window.location.hash) {
            const hashId = window.location.hash.substring(1);
            setActiveMenuItem(hashId);
            // Pequeno delay para garantir que o DOM esteja posicionado antes de rolar
            setTimeout(() => scrollToSection(window.location.hash), 100);
        }

        applyButtonEffects();

        // Aciona scroll spy na primeira vez (posição atual)
        onScrollUpdate();
    }

    // ---------- EVENTOS ----------
    function bindEvents() {
        // Mobile: clique no botão hambúrguer
        $mobileBtn.on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleMobileMenu();
        });

        // Clique em qualquer link de navegação (desktop e mobile)
        $allNavLinks.on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            const targetHref = $(this).attr('href');
            const targetId   = targetHref.substring(1);

            setActiveMenuItem(targetId);
            closeMobileMenu();
            scrollToSection(targetHref);
        });

        // Overlay: fecha menu mobile
        $(document).on('click', '.menu-overlay', function() {
            closeMobileMenu();
        });

        // Tecla ESC
        $(document).on('keydown', function(e) {
            if (e.key === 'Escape') {
                closeMobileMenu();
            }
        });

        // Scroll spy com debounce
        $window.on('scroll', debouncedScroll);
        
        // Recalcula offset caso a janela redimensione (opcional)
        $window.on('resize', function() {
            // Força atualização do offset dinâmico se houver mudanças
            // Não precisamos recalcular agora, só na próxima chamada de HEADER_OFFSET()
        });
    }

    // ---------- EXECUÇÃO ----------
    init();
    bindEvents();
});