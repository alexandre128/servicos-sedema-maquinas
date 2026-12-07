/* =====================================================
   SEDEMA MÁQUINAS AGRÍCOLAS — script.js (v2)
   Inclui controle do modal de Política de Privacidade.
   ===================================================== */

(function () {
  'use strict';

  /* ---------- ANO ATUAL ---------- */
  const anoEl = document.getElementById('anoAtual');
  if (anoEl) anoEl.textContent = new Date().getFullYear();

  /* ---------- HEADER ---------- */
  const header = document.getElementById('header');
  const onScrollHeader = () => {
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScrollHeader);
  onScrollHeader();

  /* ---------- MENU MOBILE ---------- */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  const icon = navToggle ? navToggle.querySelector('i') : null;

  const toggleMenu = () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    if (icon) {
      icon.classList.toggle('fa-bars', !isOpen);
      icon.classList.toggle('fa-xmark', isOpen);
    }
  };

  if (navToggle && nav) {
    navToggle.addEventListener('click', toggleMenu);

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (nav.classList.contains('open')) toggleMenu();
      });
    });

    document.addEventListener('click', (e) => {
      if (
        nav.classList.contains('open') &&
        !nav.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        toggleMenu();
      }
    });
  }

  /* ---------- BOTÃO VOLTAR AO TOPO ---------- */
  const backTop = document.getElementById('backTop');
  const onScrollTop = () => {
    if (window.scrollY > 500) backTop.classList.add('show');
    else backTop.classList.remove('show');
  };
  window.addEventListener('scroll', onScrollTop);
  onScrollTop();

  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- SCROLL SUAVE (fallback) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length <= 1) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const offset = header ? header.offsetHeight : 0;
      const y = target.getBoundingClientRect().top + window.scrollY - offset + 1;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

  /* =====================================================
     MODAL POLÍTICA DE PRIVACIDADE
     ===================================================== */
  const privacyModal = document.getElementById('privacyModal');
  const privacyBackdrop = document.getElementById('privacyBackdrop');
  const privacyClose = document.getElementById('privacyClose');
  const privacyAccept = document.getElementById('privacyAccept');

  // Botões que abrem o modal (id diferentes, todos abrem)
  const openButtons = [
    'openPrivacy',
    'openPrivacyForm',
    'openPrivacyFooter',
    'openPrivacyCookies',
  ]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let lastFocusedEl = null;

  const openPrivacyModal = () => {
    if (!privacyModal) return;
    lastFocusedEl = document.activeElement;
    privacyModal.classList.add('open');
    privacyModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (privacyClose) privacyClose.focus();
  };

  const closePrivacyModal = () => {
    if (!privacyModal) return;
    privacyModal.classList.remove('open');
    privacyModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  openButtons.forEach((btn) => btn.addEventListener('click', openPrivacyModal));

  if (privacyClose) privacyClose.addEventListener('click', closePrivacyModal);
  if (privacyBackdrop) privacyBackdrop.addEventListener('click', closePrivacyModal);
  if (privacyAccept) privacyAccept.addEventListener('click', closePrivacyModal);

  // ESC fecha o modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && privacyModal && privacyModal.classList.contains('open')) {
      closePrivacyModal();
    }
  });

  /* ---------- VALIDAÇÃO E ENVIO DO FORMULÁRIO ---------- */
  const form = document.getElementById('contatoForm');
  const feedback = document.getElementById('formFeedback');

  const setFeedback = (msg, type) => {
    if (!feedback) return;
    feedback.textContent = msg;
    feedback.classList.remove('success', 'error');
    feedback.classList.add(type);
  };

  const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome = form.nome.value.trim();
      const email = form.email.value.trim();
      const telefone = form.telefone.value.trim();
      const mensagem = form.mensagem.value.trim();
      const aceite = form.aceite.checked;

      if (!nome || !email || !telefone || !mensagem) {
        setFeedback('Por favor, preencha todos os campos.', 'error');
        return;
      }
      if (!isValidEmail(email)) {
        setFeedback('Informe um e-mail válido.', 'error');
        return;
      }
      if (telefone.replace(/\D/g, '').length < 10) {
        setFeedback('Informe um telefone válido com DDD.', 'error');
        return;
      }
      if (!aceite) {
        setFeedback('É necessário aceitar a Política de Privacidade.', 'error');
        return;
      }

      const texto = encodeURIComponent(
        `*Nova mensagem pelo site*\n\n` +
        `*Nome:* ${nome}\n` +
        `*E-mail:* ${email}\n` +
        `*Telefone:* ${telefone}\n\n` +
        `*Mensagem:*\n${mensagem}`
      );
      const whatsappURL = `https://wa.me/5554999732109?text=${texto}`;

      setFeedback('Redirecionando para o WhatsApp...', 'success');
      form.reset();

      setTimeout(() => {
        window.open(whatsappURL, '_blank', 'noopener');
        setFeedback('Mensagem enviada! Obrigado pelo contato.', 'success');
        setTimeout(() => setFeedback('', 'success'), 4000);
      }, 800);
    });
  }

  /* ---------- MÁSCARA DE TELEFONE ---------- */
  const telInput = document.getElementById('telefone');
  if (telInput) {
    telInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 11);
      if (v.length > 6) {
        v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
      } else if (v.length > 2) {
        v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
      } else if (v.length > 0) {
        v = `(${v}`;
      }
      e.target.value = v;
    });
  }

  /* ---------- ANIMAÇÃO DE ENTRADA ---------- */
  const animatedSelectors = [
    '.dif-card',
    '.serv-card',
    '.prod-card',
    '.emp-card',
    '.sobre-text',
    '.sobre-image',
    '.section-header',
  ];

  const animatedEls = document.querySelectorAll(animatedSelectors.join(','));

  if ('IntersectionObserver' in window) {
    animatedEls.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    animatedEls.forEach((el) => observer.observe(el));
  }
})();
