// ===== VERSÃO FINAL - MENU COMPLETO COM SCROLL SPY =====
$(document).ready(function() {
    console.log('Documento carregado, jQuery funcionando!');
    
    // ===== DEBUG: Verificar se elementos existem =====
    console.log('Elementos encontrados:');
    console.log('#mobile_btn:', $('#mobile_btn').length ? 'EXISTE' : 'NÃO EXISTE');
    console.log('#mobile_menu:', $('#mobile_menu').length ? 'EXISTE' : 'NÃO EXISTE');
    
    // ===== FUNÇÃO PARA ATUALIZAR ITEM ATIVO =====
    function updateActiveMenuItem(sectionId) {
        // Remove 'active' de todos os itens
        $('.nav-item').removeClass('active');
        
        // Adiciona 'active' ao item correspondente
        // Usa seletor mais específico para evitar duplicação
        $(`a[href="#${sectionId}"]`).closest('.nav-item').addClass('active');
        console.log('Item ativo atualizado para:', sectionId);
    }
    
    // ===== INICIALIZAÇÃO: Remove active duplicado =====
    // Garante que apenas o primeiro item (Sobre) está ativo no início
    $('.nav-item').not(':first').removeClass('active');
    console.log('Active duplicado removido. Apenas "Sobre" está ativo.');
    
    // ===== MENU MOBILE =====
    $('#mobile_btn').on('click', function(e) {
        e.stopPropagation();
        e.preventDefault();
        
        console.log('Botão hamburguer clicado!');
        
        // Alternar menu
        $('#mobile_menu').toggleClass('active');
        
        // Alternar ícone
        const $icon = $(this).find('i');
        if ($icon.hasClass('fa-bars')) {
            $icon.removeClass('fa-bars').addClass('fa-times');
        } else {
            $icon.removeClass('fa-times').addClass('fa-bars');
        }
        
        // Adicionar/remover overlay
        if ($('#mobile_menu').hasClass('active')) {
            $('body').append('<div class="menu-overlay"></div>');
            $('body').css('overflow', 'hidden');
        } else {
            $('.menu-overlay').remove();
            $('body').css('overflow', 'auto');
        }
    });
    
    // ===== NAVEGAÇÃO POR CLIQUE (DESKTOP E MOBILE) =====
    $(document).on('click', '#nav-list a, #mobile_nav-list a', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const targetHref = $(this).attr('href');
        const targetId = targetHref.substring(1); // Remove o #
        const $targetSection = $(targetHref);
        
        console.log('Link clicado:', targetId);
        
        // Atualizar item ativo IMEDIATAMENTE
        updateActiveMenuItem(targetId);
        
        // Fechar menu mobile se estiver aberto
        if ($('#mobile_menu').hasClass('active')) {
            $('#mobile_menu').removeClass('active');
            $('#mobile_btn i').removeClass('fa-times').addClass('fa-bars');
            $('.menu-overlay').remove();
            $('body').css('overflow', 'auto');
        }
        
        // Rolar suavemente para a seção
        if ($targetSection.length) {
            $('html, body').animate({
                scrollTop: $targetSection.offset().top - 80
            }, 600);
        }
        
        return false;
    });
    
    // ===== FECHAR MENU AO CLICAR NO OVERLAY =====
    $(document).on('click', '.menu-overlay', function() {
        $('#mobile_menu').removeClass('active');
        $('#mobile_btn i').removeClass('fa-times').addClass('fa-bars');
        $(this).remove();
        $('body').css('overflow', 'auto');
    });
    
    // ===== FECHAR MENU COM ESC =====
    $(document).on('keydown', function(e) {
        if (e.key === 'Escape' && $('#mobile_menu').hasClass('active')) {
            $('#mobile_menu').removeClass('active');
            $('#mobile_btn i').removeClass('fa-times').addClass('fa-bars');
            $('.menu-overlay').remove();
            $('body').css('overflow', 'auto');
        }
    });
    
    // ===== SCROLL SPY AVANÇADO =====
    $(window).on('scroll', function() {
        const scrollPos = $(window).scrollTop() + 100;
        let currentSection = null;
        
        // Verifica cada seção
        $('section').each(function() {
            const $section = $(this);
            const sectionTop = $section.offset().top;
            const sectionBottom = sectionTop + $section.outerHeight();
            const sectionId = $section.attr('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                currentSection = sectionId;
                return false; // Sai do loop quando encontra a seção
            }
        });
        
        // Caso especial: se estiver no topo, usa "home"
        if (scrollPos < 150) {
            currentSection = 'home';
        }
        
        // Atualiza o item ativo se encontrou uma seção
        if (currentSection) {
            updateActiveMenuItem(currentSection);
        }
    });
    
    // ===== EFEITO BOTÕES =====
    $('.btn-dft, .hero-social a').on({
        'mousedown': function() {
            $(this).css('transform', 'translateY(1px)');
        },
        'mouseup': function() {
            $(this).css('transform', 'translateY(-2px)');
        },
        'mouseleave': function() {
            $(this).css('transform', 'translateY(0)');
        }
    });
    
    // ===== DEBUG: Monitorar mudanças =====
    let lastActive = '';
    setInterval(function() {
        const currentActive = $('.nav-item.active a').text();
        if (currentActive !== lastActive) {
            console.log('DEBUG - Item ativo mudou para:', currentActive);
            console.log('Quantidade de itens ativos:', $('.nav-item.active').length);
            lastActive = currentActive;
        }
    }, 1000);
});

// ===== CORREÇÃO CSS DINÂMICA =====
$(document).ready(function() {
    // Adiciona CSS para garantir o comportamento correto
    const fixCSS = `
        /* Força apenas UM item ativo */
        .nav-item.active ~ .nav-item.active {
            background: red !important;
        }
        
        /* Debug visual */
        .nav-item.active {
            position: relative;
        }
        
        .nav-item.active::before {
            content: "✓ ATIVO";
            position: absolute;
            top: -20px;
            left: 0;
            font-size: 10px;
            color: green;
            background: white;
            padding: 2px;
            border-radius: 3px;
            display: none; /* Altere para 'block' para verificar visualmente */
        }
    `;
    
    $('head').append(`<style>${fixCSS}</style>`);
});