// Функция для показа уведомления
function showWelcomeNotification() {
    const notification = document.getElementById('welcomeNotification');
    setTimeout(() => {
        notification.classList.add('show');
    }, 1000);
}

// Функция для закрытия уведомления
function closeNotification() {
    const notification = document.getElementById('welcomeNotification');
    notification.classList.remove('show');
}

// Функция для активации табов
function activateTab(tabId) {
    const tabTrigger = document.getElementById(tabId);
    if (tabTrigger) {
        const tab = new bootstrap.Tab(tabTrigger);
        tab.show();
    }
}

// Основная функция инициализации
document.addEventListener('DOMContentLoaded', function() {
    // Показываем уведомление
    showWelcomeNotification();
    
    // Автоматически скрываем уведомление через 5 секунд
    setTimeout(closeNotification, 5000);
    
    // Инициализация слайдера портфолио
    if (typeof $ !== 'undefined' && $.fn.slick) {
        $('.portfolio-slider').slick({
            dots: true,
            arrows: true,
            infinite: true,
            speed: 300,
            slidesToShow: 3,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 4000,
            responsive: [
                {
                    breakpoint: 1200,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 1
                    }
                },
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1
                    }
                }
            ]
        });
    }

    // FAQ функционал
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Закрываем все открытые элементы
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Переключаем текущий элемент
            item.classList.toggle('active');
        });
    });

    // Обработка форм
    const heroForm = document.getElementById('heroForm');
    const contactForm = document.getElementById('contactForm');
    const successModal = new bootstrap.Modal(document.getElementById('successModal'));

    if (heroForm) {
        heroForm.addEventListener('submit', function(e) {
            e.preventDefault();
            successModal.show();
            this.reset();
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            successModal.show();
            this.reset();
        });
    }

    // Обработка ссылок из выпадающего меню
    document.querySelectorAll('.dropdown-item[data-tab-target]').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const tabTarget = this.getAttribute('data-tab-target');
            
            // Прокручиваем к секции "О компании"
            document.querySelector('#about').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Активируем соответствующий таб
            setTimeout(() => {
                activateTab(tabTarget);
            }, 500);
            
            // Закрываем выпадающее меню на мобильных устройствах
            if (window.innerWidth < 992) {
                const navbarCollapse = document.querySelector('.navbar-collapse');
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: false
                });
                bsCollapse.hide();
            }
        });
    });

    // Плавная прокрутка для обычных ссылок
    document.querySelectorAll('a.nav-link[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Закрываем меню на мобильных устройствах
                if (window.innerWidth < 992) {
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                        toggle: false
                    });
                    bsCollapse.hide();
                }
            }
        });
    });
});