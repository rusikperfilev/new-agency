/* ═══════════════════════════════════
   TELEGRAM API CONFIG
   ═══════════════════════════════════ */
const TELEGRAM_TOKEN = 'YOUR_BOT_TOKEN';
const TELEGRAM_CHAT_ID = 'YOUR_CHAT_ID';
const TG_LINK = 'https://t.me/ruslan_perfilev';

/* ═══════════════════════════════════
   DOM READY
   ═══════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initBurger();
    initScrollAnimations();
    initCountUp();
    initTabs();
    initFAQ();
    initQuiz();
    initPopups();
    initForm();
    initOfferPopup();
    initSmoothScroll();
    initAnalytics();
});

/* ═══════════════════════════════════
   NAVBAR
   ═══════════════════════════════════ */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                navbar.classList.toggle('scrolled', window.scrollY > 50);
                ticking = false;
            });
            ticking = true;
        }
    });
}

/* ═══════════════════════════════════
   BURGER MENU
   ═══════════════════════════════════ */
function initBurger() {
    const burger = document.getElementById('burger');
    const menu = document.getElementById('mobileMenu');
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        menu.classList.toggle('active');
        document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
    });
    menu.querySelectorAll('a, button').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            menu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* ═══════════════════════════════════
   SCROLL ANIMATIONS
   ═══════════════════════════════════ */
function initScrollAnimations() {
    const elements = document.querySelectorAll('.anim-fade, .anim-fade-up');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const parent = entry.target.parentElement;
                const siblings = parent.querySelectorAll('.anim-fade-up');
                let delay = 0;
                if (siblings.length > 1) {
                    const idx = Array.from(siblings).indexOf(entry.target);
                    delay = idx * 100;
                }
                setTimeout(() => entry.target.classList.add('visible'), delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    elements.forEach(el => observer.observe(el));
}

/* ═══════════════════════════════════
   COUNT-UP
   ═══════════════════════════════════ */
function initCountUp() {
    const numbers = document.querySelectorAll('.stat-card__number[data-count]');
    let counted = false;
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !counted) {
            counted = true;
            numbers.forEach(el => {
                const target = parseInt(el.dataset.count);
                const duration = 1500;
                const start = performance.now();
                function update(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.round(target * eased);
                    if (progress < 1) requestAnimationFrame(update);
                }
                requestAnimationFrame(update);
            });
            observer.disconnect();
        }
    }, { threshold: 0.3 });
    const statsSection = document.querySelector('.hero__stats');
    if (statsSection) observer.observe(statsSection);
}

/* ═══════════════════════════════════
   PRICING TABS
   ═══════════════════════════════════ */
function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.pricing__panel');
    const indicator = document.querySelector('.tab-indicator');
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
            indicator.style.transform = index === 0 ? 'translateX(0)' : 'translateX(100%)';
            const newCards = document.getElementById('tab-' + tab.dataset.tab).querySelectorAll('.anim-fade-up');
            newCards.forEach((card, i) => {
                card.classList.remove('visible');
                setTimeout(() => card.classList.add('visible'), i * 80);
            });
        });
    });
}

/* ═══════════════════════════════════
   FAQ ACCORDION
   ═══════════════════════════════════ */
function initFAQ() {
    document.querySelectorAll('.faq__item').forEach(item => {
        item.querySelector('.faq__question').addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.faq__item').forEach(i => i.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });
}

/* ═══════════════════════════════════
   POPUPS (form + offer)
   ═══════════════════════════════════ */
function initPopups() {
    // All buttons with data-popup="form" open the form popup
    document.querySelectorAll('[data-popup="form"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openPopup('popupForm');
            trackEvent('popup_form_open', btn.closest('section')?.id || 'navbar');
        });
    });

    // Close buttons
    document.querySelectorAll('.popup__close').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.popup-overlay').classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close on overlay click
    document.querySelectorAll('.popup-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
}

function openPopup(id) {
    document.getElementById(id).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAllPopups() {
    document.querySelectorAll('.popup-overlay').forEach(p => p.classList.remove('active'));
    document.body.style.overflow = '';
}

/* ═══════════════════════════════════
   OFFER POPUP (after pricing scroll)
   ═══════════════════════════════════ */
function initOfferPopup() {
    if (sessionStorage.getItem('offerShown')) return;
    const pricingSection = document.getElementById('pricing');
    if (!pricingSection) return;

    let shown = false;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting && entry.boundingClientRect.top < 0 && !shown) {
                shown = true;
                sessionStorage.setItem('offerShown', '1');
                setTimeout(() => openPopup('popupOffer'), 800);
                observer.disconnect();
            }
        });
    }, { threshold: 0 });
    observer.observe(pricingSection);
}

/* ═══════════════════════════════════
   PHONE MASK
   ═══════════════════════════════════ */
function initPhoneMask(input) {
    input.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (!value.length) { e.target.value = ''; return; }
        if (value[0] === '8') value = '7' + value.slice(1);
        if (value[0] !== '7') value = '7' + value;
        let formatted = '+7';
        if (value.length > 1) formatted += ' (' + value.slice(1, 4);
        if (value.length > 4) formatted += ') ' + value.slice(4, 7);
        if (value.length > 7) formatted += '-' + value.slice(7, 9);
        if (value.length > 9) formatted += '-' + value.slice(9, 11);
        e.target.value = formatted;
    });
    input.addEventListener('focus', () => { if (!input.value) input.value = '+7'; });
    input.addEventListener('blur', () => { if (input.value === '+7') input.value = ''; });
}

/* ═══════════════════════════════════
   FORM
   ═══════════════════════════════════ */
function initForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    const nameInput = document.getElementById('formName');
    const phoneInput = document.getElementById('formPhone');
    const telegramInput = document.getElementById('formTelegram');
    const taskInput = document.getElementById('formTask');
    const submitText = form.querySelector('.form__submit-text');
    const submitLoader = form.querySelector('.form__submit-loader');
    const successEl = document.getElementById('formSuccess');

    initPhoneMask(phoneInput);

    [nameInput, phoneInput].forEach(input => {
        input.addEventListener('blur', () => {
            if (input.value.trim()) {
                input.classList.remove('error');
                if (input === phoneInput) {
                    const digits = input.value.replace(/\D/g, '');
                    input.classList.toggle('valid', digits.length === 11);
                    input.classList.toggle('error', digits.length > 0 && digits.length < 11);
                } else {
                    input.classList.add('valid');
                }
            } else if (input.required) {
                input.classList.add('error');
                input.classList.remove('valid');
            }
        });
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        let valid = true;
        if (!nameInput.value.trim()) { nameInput.classList.add('error'); valid = false; }
        const phoneDigits = phoneInput.value.replace(/\D/g, '');
        if (phoneDigits.length < 11) { phoneInput.classList.add('error'); valid = false; }
        if (!valid) return;

        const submitBtn = form.querySelector('.form__submit');
        submitBtn.disabled = true;
        submitText.style.display = 'none';
        submitLoader.style.display = 'inline-flex';

        const message = [
            '🔔 Новая заявка с сайта New Agency',
            '',
            `👤 Имя: ${nameInput.value.trim()}`,
            `📱 Телефон: ${phoneInput.value}`,
            `✈️ Telegram: ${telegramInput.value.trim() || '—'}`,
            `📝 Задача: ${taskInput.value.trim() || '—'}`
        ].join('\n');

        try {
            if (TELEGRAM_TOKEN !== 'YOUR_BOT_TOKEN') {
                await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message })
                });
            }
            await new Promise(r => setTimeout(r, 800));
            form.style.display = 'none';
            successEl.style.display = 'flex';
            trackEvent('form_submit', 'success');
        } catch (err) {
            console.log('Form data:', message);
            form.style.display = 'none';
            successEl.style.display = 'flex';
        }
    });
}

/* ═══════════════════════════════════
   QUIZ
   ═══════════════════════════════════ */
function initQuiz() {
    const container = document.getElementById('quizContainer');
    if (!container) return;
    const progress = document.getElementById('quizProgress');
    const nextBtn = document.getElementById('quizNext');
    const submitBtn = document.getElementById('quizSubmit');
    let currentStep = 1;
    const answers = {};

    const solutions = {
        entrepreneur: ['AI-ассистент руководителя','Автообработка входящих заявок','Контроль задач и дедлайнов','Генерация отчётов','Бот базы знаний компании','Автоматический follow-up клиентов','Дашборд состояния бизнеса'],
        expert: ['Образовательная платформа','Бот-куратор для учеников','Автоворонка продаж','Лендинг под запуск','Автообработка заявок с вебинара','Сбор и оформление кейсов','Бот мини-продуктов'],
        freelancer: ['Портфолио-сайт','Бот приёма заявок','Генератор коммерческих предложений','Мини-CRM','Автоотчёты для клиентов','Трекинг задач','Бот обратной связи'],
        offline: ['Бот онлайн-записи','Автоподтверждение записи','Реактивация клиентской базы','Помощник админа','Программа лояльности','Лендинг с записью','Дашборд владельца']
    };

    function goToStep(step) {
        container.querySelectorAll('.quiz__step').forEach(s => s.classList.remove('active'));
        const target = container.querySelector(`[data-step="${step}"]`);
        if (target) target.classList.add('active');
        if (step === 'result') {
            progress.style.width = '100%';
            nextBtn.style.display = 'none';
        } else {
            progress.style.width = (step / 5 * 100) + '%';
        }
        currentStep = step;
    }

    container.addEventListener('click', (e) => {
        const option = e.target.closest('.quiz__option');
        if (!option) return;
        const optionsContainer = option.closest('.quiz__options');
        const name = optionsContainer.dataset.name;
        const isMulti = optionsContainer.classList.contains('quiz__options--multi');
        const maxSelect = parseInt(optionsContainer.dataset.max) || 1;

        if (isMulti) {
            option.classList.toggle('selected');
            const selected = optionsContainer.querySelectorAll('.selected');
            if (selected.length > maxSelect) selected[0].classList.remove('selected');
            answers[name] = Array.from(optionsContainer.querySelectorAll('.selected')).map(o => o.dataset.value);
            nextBtn.style.display = answers[name].length > 0 ? 'inline-flex' : 'none';
        } else {
            optionsContainer.querySelectorAll('.quiz__option').forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            answers[name] = option.dataset.value;
            setTimeout(() => { nextBtn.style.display = 'none'; if (currentStep < 5) goToStep(currentStep + 1); }, 300);
        }
    });

    nextBtn.addEventListener('click', () => { nextBtn.style.display = 'none'; if (currentStep < 5) goToStep(currentStep + 1); });

    submitBtn.addEventListener('click', () => {
        answers.freeText = document.getElementById('quizText').value;
        const role = answers.role || 'entrepreneur';
        const items = solutions[role] || solutions.entrepreneur;
        document.getElementById('quizResults').innerHTML = items.map((item, i) => `
            <div class="quiz__result-item" style="animation-delay:${i*80}ms">
                <div class="quiz__result-icon"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 8l2 2 4-4" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
                <span>${item}</span>
            </div>
        `).join('');
        goToStep('result');
        trackEvent('quiz_complete', role);
    });
}

/* ═══════════════════════════════════
   SMOOTH SCROLL
   ═══════════════════════════════════ */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            const navHeight = document.getElementById('navbar').offsetHeight;
            window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navHeight, behavior: 'smooth' });
        });
    });
}

/* ═══════════════════════════════════
   ANALYTICS (Telegram bot tracking)
   ═══════════════════════════════════ */
function trackEvent(event, detail) {
    // Send analytics to Telegram bot
    if (TELEGRAM_TOKEN === 'YOUR_BOT_TOKEN') {
        console.log(`[Analytics] ${event}: ${detail}`);
        return;
    }
    const text = `📊 Аналитика сайта\n\n🔹 Событие: ${event}\n🔹 Детали: ${detail}\n🕐 Время: ${new Date().toLocaleString('ru-RU')}`;
    fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: text })
    }).catch(() => {});
}

function initAnalytics() {
    // Track CTA clicks
    document.querySelectorAll('.btn--primary, .btn--secondary').forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.closest('section')?.id || btn.closest('.popup')?.closest('.popup-overlay')?.id || 'other';
            const text = btn.textContent.trim().slice(0, 30);
            trackEvent('button_click', `${text} (${section})`);
        });
    });

    // Track section views
    const sections = document.querySelectorAll('section[id]');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                trackEvent('section_view', entry.target.id);
                sectionObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    sections.forEach(s => sectionObserver.observe(s));
}
