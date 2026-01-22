// Versão SIMPLIFICADA e FUNCIONAL do menu mobile
$(document).ready(function() {
    console.log('Documento carregado, jQuery funcionando!');
    
    // ===== DEBUG: Verificar se elementos existem =====
    console.log('Elementos encontrados:');
    console.log('#mobile_btn:', $('#mobile_btn').length ? 'EXISTE' : 'NÃO EXISTE');
    console.log('#mobile_menu:', $('#mobile_menu').length ? 'EXISTE' : 'NÃO EXISTE');
    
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
    
    // ===== FECHAR MENU AO CLICAR EM LINK =====
    $(document).on('click', '#mobile_nav-list a', function(e) {
        e.preventDefault();
        
        const target = $(this).attr('href');
        const $targetSection = $(target);
        
        // Fechar menu
        $('#mobile_menu').removeClass('active');
        $('#mobile_btn i').removeClass('fa-times').addClass('fa-bars');
        $('.menu-overlay').remove();
        $('body').css('overflow', 'auto');
        
        // Rolar suavemente para a seção
        if ($targetSection.length) {
            $('html, body').animate({
                scrollTop: $targetSection.offset().top - 80
            }, 500);
        }
        
        // Atualizar item ativo
        $('.nav-item').removeClass('active');
        $(this).parent().addClass('active');
        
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
    
    // ===== ATUALIZAR ITEM ATIVO NO DESKTOP =====
    $('#nav-list a').on('click', function(e) {
        e.preventDefault();
        
        const target = $(this).attr('href');
        const $targetSection = $(target);
        
        // Rolar suavemente
        if ($targetSection.length) {
            $('html, body').animate({
                scrollTop: $targetSection.offset().top - 80
            }, 500);
        }
        
        // Atualizar item ativo
        $('.nav-item').removeClass('active');
        $(this).parent().addClass('active');
    });
    
    // ===== SCROLL SPY =====
    $(window).on('scroll', function() {
        const scrollPos = $(window).scrollTop() + 100;
        
        $('section').each(function() {
            const $section = $(this);
            const sectionTop = $section.offset().top;
            const sectionBottom = sectionTop + $section.outerHeight();
            
            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                const sectionId = $section.attr('id');
                
                // Remover classe active de todos
                $('.nav-item').removeClass('active');
                
                // Adicionar ao link correspondente
                $(`a[href="#${sectionId}"]`).parent().addClass('active');
            }
        });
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
});