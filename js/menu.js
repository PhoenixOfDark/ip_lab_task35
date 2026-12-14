(function ($) {
    'use strict';

    $(function () {
        var $body = $('body');
        var $burger = $('.burger');
        var $menu = $('#mobile-menu');
        var $menuLinks = $menu.find('a');
        var breakpoint = 900;
        var isOpen = false;
        var scrollPosition = 0;

        if (!$burger.length || !$menu.length) {
            return;
        }

        function setExpanded(state) {
            $burger
                .attr('aria-expanded', state ? 'true' : 'false')
                .attr('aria-label', state ? 'Закрыть меню' : 'Открыть меню');
            $menu.attr('aria-hidden', state ? 'false' : 'true');
        }

        function openMenu() {
            if (isOpen) {
                return;
            }

            isOpen = true;
            scrollPosition = $(window).scrollTop();

            var scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

            $body.addClass('menu-open');
            if (scrollbarWidth > 0) {
                $body.css('padding-right', scrollbarWidth + 'px');
            }

            $burger.addClass('is-active');
            $menu.addClass('is-open').removeAttr('inert');
            setExpanded(true);
        }

        function closeMenu(returnFocus) {
            if (!isOpen) {
                return;
            }

            isOpen = false;

            $burger.removeClass('is-active');
            $menu.removeClass('is-open').attr('inert', '');
            setExpanded(false);

            $body.removeClass('menu-open').css('padding-right', '');
            $(window).scrollTop(scrollPosition);

            if (returnFocus !== false) {
                $burger.trigger('focus');
            }
        }

        $burger.on('click', function () {
            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        $menuLinks.on('click', function () {
            closeMenu(false);
        });

        $menu.on('click', function (event) {
            if (event.target === this) {
                closeMenu();
            }
        });

        $(document).on('keydown.mobileMenu', function (event) {
            if (!isOpen) {
                return;
            }

            if (event.key === 'Escape' || event.keyCode === 27) {
                event.preventDefault();
                closeMenu();
                return;
            }

            if (event.key !== 'Tab' && event.keyCode !== 9) {
                return;
            }

            var $focusable = $burger.add($menu.find('a[href], button:not([disabled])'));
            var first = $focusable.first()[0];
            var last = $focusable.last()[0];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });

        $(window).on('resize.mobileMenu orientationchange.mobileMenu', function () {
            if (window.innerWidth > breakpoint && isOpen) {
                closeMenu(false);
            }
        });
    });
})(jQuery);
