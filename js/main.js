// ✅ START 01
(function ($) {
    "use strict";
    
    /* ────────────────────────────────────────────────────────────────
       ◉ PRELOADER / preloader
       ──────────────────────────────────────────────────────────────── */
    window.addEventListener("load", function () {
        const preloader = document.querySelector(".preloader");
        if (preloader) {
            preloader.style.transition = "opacity 0.5s ease";
            preloader.style.opacity = "0";
            setTimeout(() => {
                preloader.style.display = "none";
            }, 500);
        }
    });
    // ENDE PRELOADER

    // ✅ START 02
    // ✅ START 02
    $(document).ready(function () {
        /* ────────────────────────────────────────────────────────────────
           ◉ Header Style and Scroll to Top
           ──────────────────────────────────────────────────────────────── */
        function headerStyle() {
            if ($('.main-header').length) {
                var windowpos = $(window).scrollTop();
                var siteHeader = $('.main-header');
                var scrollLink = $('.scroll-top');
                if (windowpos >= 250) {
                    siteHeader.addClass('fixed-header');
                    scrollLink.fadeIn(300);
                } else {
                    siteHeader.removeClass('fixed-header');
                    scrollLink.fadeOut(300);
                }
            }
        }
        headerStyle();

        // ## Dropdown menu
        var mobileWidth = 992;
        var navcollapse = $('.navigation li.dropdown');

        // Hover-Funktion für Desktop
        navcollapse.hover(function () {
            if ($(window).innerWidth() >= mobileWidth) {
                $(this).children('ul').stop(true, false, true).slideDown(300);
                $(this).children('.megamenu').stop(true, false, true).slideDown(300);
            }
        }, function() {
            if ($(window).innerWidth() >= mobileWidth) {
                $(this).children('ul').stop(true, false, true).slideUp(300);
                $(this).children('.megamenu').stop(true, false, true).slideUp(300);
            }
        });

        // ## Submenu Dropdown Toggle
        if ($('.main-header .navigation li.dropdown ul').length) {
            // Klick auf den Link selbst (Blog)
            $('.navigation li.dropdown > a').on('click', function (e) {
                // Auf Mobile: Menü öffnen/schließen und Link verhindern
                if ($(window).innerWidth() < mobileWidth) {
                    e.preventDefault();
                    $(this).siblings('ul').slideToggle(500);
                    $(this).siblings('.megamenu').slideToggle(800);
                }
                // Auf Desktop: Standardverhalten (Link funktioniert)
            });

            // Klick auf das Plus-Icon (das im CSS als ::after pseudo-element existiert)
            // Da wir kein echtes Button-Element haben, nutzen wir den Link selbst
            $('.navigation li.dropdown > a').on('click', function(e) {
                if ($(window).innerWidth() >= mobileWidth) {
                    e.preventDefault();
                    $(this).siblings('ul').slideToggle(500);
                    $(this).siblings('.megamenu').slideToggle(800);
                }
            });
        }

        // Menüs schließen beim Klick außerhalb
        $(document).on('click', function(e) {
            if ($(window).innerWidth() >= mobileWidth) {
                if (!$(e.target).closest('.navigation li.dropdown').length) {
                    $('.navigation li.dropdown ul').slideUp(300);
                    $('.navigation li.dropdown .megamenu').slideUp(300);
                }
            }
        });

        // Mobile Menü Toggle
        if ($('.main-header .main-menu').length) {
            $('.main-header .main-menu .navbar-toggle').click(function () {
                $('.navbar-collapse li.dropdown ul').hide();
                $('.navbar-collapse li.dropdown .megamenu').hide();
            });
        }

        /* ────────────────────────────────────────────────────────────────
           ◉ OnePage Nav
           ──────────────────────────────────────────────────────────────── */
        $('.onepage a').on('click', function () {
            $('.navbar-collapse').removeClass('show');
        });

        /* ────────────────────────────────────────────────────────────────
           ◉ VIDEO PLAY / YOUTUBE PLAY
           ──────────────────────────────────────────────────────────────── */
        $(".video-play").magnificPopup({
            disableOn: 700,
            type: "iframe",
            mainClass: "mfp-fade",
            removalDelay: 160,
            preloader: false,
            fixedContentPos: false,
        });
    });
    //ENDE 02
    
    /* ────────────────────────────────────────────────────────────────
       ◉ DYNAMIC YEAR INSERTION
       ──────────────────────────────────────────────────────────────── */
    $('[data-year]').each(function() {
        $(this).text(new Date().getFullYear());
    });
    
    /* ────────────────────────────────────────────────────────────────
       ◉ COUNTER
       ──────────────────────────────────────────────────────────────── */
    if ("IntersectionObserver" in window) {  
        let counterObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    let counter = entry.target;
                    let target = parseInt(counter.innerText);
                    let step = target / 200;
                    let current = 0;

                    let timer = setInterval(function () {
                        current += step;
                        counter.innerText = Math.floor(current);

                        if (parseInt(counter.innerText) >= target) {
                            clearInterval(timer);
                        }
                    }, 10);

                    counterObserver.unobserve(counter);
                }
            });
        });

        let counters = document.querySelectorAll(".counter");
        counters.forEach(function (counter) {
            counterObserver.observe(counter);
        });
    }
    
    /* ────────────────────────────────────────────────────────────────
       ◉ AOS
       ──────────────────────────────────────────────────────────────── */
    AOS.init({
        offset: 120,
        delay: 200,
        easing: 'ease-out-back',
        duration: 3000,
        once: false,
        mirror: true,
        anchorPlacement: 'top-bottom'
    });
    
    /* ────────────────────────────────────────────────────────────────
       ◉ When document is resize, do
       ──────────────────────────────────────────────────────────────── */
    $(window).on('resize', function () {
        var mobileWidth = 992;
        var navcollapse = $('.navigation li.dropdown');
        navcollapse.children('ul').hide();
        navcollapse.children('.megamenu').hide();
    });
    
    /* ────────────────────────────────────────────────────────────────
       ◉ When document is scroll, do
       ──────────────────────────────────────────────────────────────── */
    $(window).on('scroll', function () {
        function headerStyle() {
            if ($('.main-header').length) {
                var windowpos = $(window).scrollTop();
                var siteHeader = $('.main-header');
                var scrollLink = $('.scroll-top');
                if (windowpos >= 100) {
                    siteHeader.addClass('fixed-header');
                    scrollLink.fadeIn(100);
                } else {
                    siteHeader.removeClass('fixed-header');
                    scrollLink.fadeOut(100);
                }
            }
        }
        headerStyle();
    });
    
    /* ────────────────────────────────────────────────────────────────
       ◉ Anchor Link Smooth Scroll Script
       ──────────────────────────────────────────────────────────────── */
    $(document).on('click', '.scroll-to-target', function(event) {
        event = event || window.event;
        event.preventDefault();

        const target = $(this).data('target');
        if (target) {
            $(window).stop().scrollTo(target, {
                duration: 1000,
                interrupt: true
            });
        }
    });
    
    /* ────────────────────────────────────────────────────────────────
       ◉ TESTIMONIALS / SWIPER SLIDER
       ──────────────────────────────────────────────────────────────── */
    // Initialize all Swiper sliders
    function initSwipers() {
        // Hero Slider
        if (document.querySelector(".hero-slider-container")) {
            const heroSwiper = new Swiper(".hero-slider-container", {
                spaceBetween: 0,
                loop: true,
                slidesPerView: 1,
                speed: 2000,
                effect: "fade",
                fadeEffect: { crossFade: true },
                navigation: {
                    nextEl: ".next-btn",
                    prevEl: ".prev-btn"
                },
                autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                },
            });
        }

        // Brand Slider
        if (document.querySelector(".brand-slider")) {
            const brandSwiper = new Swiper(".brand-slider", {
                loop: false,
                speed: 12000,
                freemode: false,
                spaceBetween: 45,
                simulateTouch: false,
                autoplay: {
                    delay: 1,
                    disableOnInteraction: false
                },
                breakpoints: {
                    0: { slidesPerView: 1.8 },
                    576: { slidesPerView: 2.8 },
                    768: { slidesPerView: 3.5 },
                    992: { slidesPerView: 4.5 },
                    1200: { slidesPerView: 5.5 },
                    1400: { slidesPerView: 6 }
                }
            });
        }

        // Testimonials Slider
        const testimonialEl = document.querySelector(".testimonials-swiper");
        if (testimonialEl) {
            const testimonialSwiper = new Swiper(".testimonials-swiper", {
                slidesPerView: 2,
                spaceBetween: 30,
                centeredSlides: true,
                loop: true,
                autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: ".swiper-pagination",
                    clickable: true,
                },
                navigation: {
                    nextEl: ".swiper-button-next",
                    prevEl: ".swiper-button-prev",
                },
                breakpoints: {
                    640: {
                        slidesPerView: 1,
                        spaceBetween: 20,
                        centeredSlides: true,
                    },
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 30,
                        centeredSlides: true,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 30,
                        centeredSlides: true,
                    },
                },
                effect: "slide",
                speed: 800,
            });

            // Add hover events only if slider exists
            testimonialEl.addEventListener("mouseenter", () => testimonialSwiper.autoplay.stop());
            testimonialEl.addEventListener("mouseleave", () => testimonialSwiper.autoplay.start());
        }
    }

    // Initialize Swipers when DOM is fully loaded
    document.addEventListener('DOMContentLoaded', initSwipers);

})(window.jQuery);
//ENDE 01