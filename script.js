/* =====================================================
   SEDEMA MÁQUINAS AGRÍCOLAS — style.css (v2)
   ===================================================== */

*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --verde: #1e7a3c;
  --verde-escuro: #145a2b;
  --verde-claro: #3ddc84;
  --amarelo: #f5c518;
  --amarelo-escuro: #d4a800;
  --azul: #0b5ed7;
  --azul-escuro: #083e8f;
  --vermelho: #e74c3c;

  --branco: #ffffff;
  --cinza-100: #f8f9fa;
  --cinza-200: #eef1f4;
  --cinza-300: #d9dee3;
  --cinza-500: #6c757d;
  --cinza-700: #343a40;
  --preto: #101418;

  --sombra-sm: 0 2px 8px rgba(0, 0, 0, 0.08);
  --sombra-md: 0 6px 24px rgba(0, 0, 0, 0.12);
  --sombra-lg: 0 12px 40px rgba(0, 0, 0, 0.18);

  --radius: 14px;
  --radius-sm: 8px;
  --transicao: 0.3s ease;

  --fonte: 'Poppins', system-ui, -apple-system, sans-serif;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  font-family: var(--fonte);
  color: var(--cinza-700);
  background: var(--branco);
  line-height: 1.6;
  overflow-x: hidden;
}

body.modal-open { overflow: hidden; }

img { max-width: 100%; display: block; }
a { color: inherit; text-decoration: none; }
ul { list-style: none; }
button { font-family: inherit; cursor: pointer; border: none; background: none; }

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

h1, h2, h3, h4 { line-height: 1.2; font-weight: 700; color: var(--preto); }

section { padding: 90px 0; position: relative; }

.section-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(30, 122, 60, 0.1);
  color: var(--verde);
  font-weight: 600;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 8px 16px;
  border-radius: 999px;
  margin-bottom: 16px;
}

.section-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 60px;
}

.section-header h2 { font-size: clamp(1.8rem, 3vw, 2.6rem); margin-bottom: 12px; }
.section-header p { color: var(--cinza-500); font-size: 1.05rem; }

.btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 1rem;
  transition: var(--transicao);
  border: 2px solid transparent;
  white-space: nowrap;
}

.btn-primary {
  background: linear-gradient(135deg, var(--verde), var(--verde-escuro));
  color: var(--branco);
  box-shadow: 0 6px 18px rgba(30, 122, 60, 0.35);
}
.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 24px rgba(30, 122, 60, 0.5);
  background: linear-gradient(135deg, var(--verde-escuro), var(--verde));
}

.btn-outline {
  border-color: var(--branco);
  color: var(--branco);
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(6px);
}
.btn-outline:hover {
  background: var(--branco);
  color: var(--verde);
  transform: translateY(-3px);
}

.btn-block { width: 100%; justify-content: center; }

/* ---------- HEADER ---------- */
.header {
  position: fixed;
  top: 0; left: 0;
  width: 100%;
  z-index: 999;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  box-shadow: var(--sombra-sm);
  transition: var(--transicao);
}
.header.scrolled { box-shadow: var(--sombra-md); }

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
}

.logo { display: flex; align-items: center; gap: 12px; }
.logo-icon {
  width: 48px; height: 48px;
  display: grid; place-items: center;
  background: linear-gradient(135deg, var(--verde), var(--verde-claro));
  color: var(--branco);
  border-radius: 12px;
  font-size: 1.4rem;
  box-shadow: 0 4px 12px rgba(30, 122, 60, 0.35);
}
.logo-text { display: flex; flex-direction: column; line-height: 1.1; }
.logo-text strong { color: var(--verde-escuro); font-size: 1.25rem; letter-spacing: 1px; }
.logo-text small { color: var(--cinza-500); font-size: 0.72rem; font-weight: 500; }

.nav ul { display: flex; align-items: center; gap: 8px; }
.nav a, .nav .nav-privacy {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  font-weight: 500;
  font-size: 0.95rem;
  color: var(--cinza-700);
  transition: var(--transicao);
}
.nav a:hover, .nav .nav-privacy:hover { color: var(--verde); background: rgba(30, 122, 60, 0.08); }
.nav .nav-privacy {
  background: var(--verde);
  color: var(--branco);
}
.nav .nav-privacy:hover { background: var(--verde-escuro); color: var(--branco); }

.nav-toggle {
  display: none;
  font-size: 1.5rem;
  color: var(--verde-escuro);
  padding: 8px;
}

/* ---------- HERO ---------- */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  background:
    linear-gradient(135deg, rgba(10, 60, 25, 0.88), rgba(20, 90, 43, 0.75)),
    url("https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1600&q=80") center/cover no-repeat;
  padding-top: 100px;
  color: var(--branco);
  position: relative;
  overflow: hidden;
}
.hero::after {
  content: '';
  position: absolute;
  bottom: -1px; left: 0; right: 0;
  height: 80px;
  background: linear-gradient(to top, var(--branco), transparent);
}
.hero-overlay {
  position: absolute; inset: 0;
  background: radial-gradient(circle at 20% 30%, rgba(61, 220, 132, 0.15), transparent 60%);
}
.hero-content { position: relative; z-index: 2; max-width: 780px; }

.badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(245, 197, 24, 0.2);
  color: var(--amarelo);
  border: 1px solid rgba(245, 197, 24, 0.4);
  padding: 8px 18px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 24px;
}

.hero h1 {
  color: var(--branco);
  font-size: clamp(2.2rem, 5vw, 4rem);
  font-weight: 800;
  margin-bottom: 20px;
  line-height: 1.1;
}
.hero h1 .highlight { color: var(--amarelo); display: inline-block; }

.hero p {
  font-size: 1.15rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 32px;
  max-width: 620px;
}

.hero-actions { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 50px; }

.hero-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  max-width: 520px;
}
.hero-stats .stat {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 18px;
  border-radius: var(--radius);
  text-align: center;
  backdrop-filter: blur(8px);
}
.hero-stats strong { display: block; font-size: 1.8rem; color: var(--amarelo); font-weight: 800; }
.hero-stats span { font-size: 0.85rem; color: rgba(255, 255, 255, 0.85); }

/* ---------- DIFERENCIAIS ---------- */
.diferenciais { background: var(--cinza-100); padding: 70px 0; }
.grid-diferenciais {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
}
.dif-card {
  background: var(--branco);
  padding: 32px 24px;
  border-radius: var(--radius);
  text-align: center;
  box-shadow: var(--sombra-sm);
  transition: var(--transicao);
  border-top: 4px solid var(--verde);
}
.dif-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--sombra-md);
  border-top-color: var(--amarelo);
}
.dif-card i { font-size: 2.2rem; color: var(--verde); margin-bottom: 14px; display: block; }
.dif-card h3 { font-size: 1.15rem; margin-bottom: 8px; }
.dif-card p { color: var(--cinza-500); font-size: 0.92rem; }

/* ---------- SOBRE ---------- */
.sobre { background: var(--branco); }
.sobre-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 60px;
  align-items: center;
}
.sobre-image {
  aspect-ratio: 1 / 1;
  background: linear-gradient(135deg, var(--verde), var(--verde-claro));
  border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
  display: grid;
  place-items: center;
  font-size: 8rem;
  color: var(--branco);
  box-shadow: var(--sombra-lg);
  animation: morph 8s ease-in-out infinite;
}
@keyframes morph {
  0%, 100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
  50% { border-radius: 70% 30% 30% 70% / 60% 40% 60% 40%; }
}

.sobre-text h2 { font-size: clamp(1.8rem, 3vw, 2.4rem); margin-bottom: 20px; }
.sobre-text p { margin-bottom: 16px; color: var(--cinza-500); }

.sobre-lista {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin: 24px 0 32px;
}
.sobre-lista li { display: flex; align-items: center; gap: 10px; font-size: 0.95rem; color: var(--cinza-700); }
.sobre-lista i {
  color: var(--branco);
  background: var(--verde);
  width: 22px; height: 22px;
  border-radius: 50%;
  display: grid; place-items: center;
  font-size: 0.7rem;
  flex-shrink: 0;
}

/* ---------- SERVIÇOS ---------- */
.servicos { background: var(--cinza-100); }
.grid-servicos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 26px;
}
.serv-card {
  background: var(--branco);
  padding: 36px 28px;
  border-radius: var(--radius);
  transition: var(--transicao);
  box-shadow: var(--sombra-sm);
  position: relative;
  overflow: hidden;
}
.serv-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 4px;
  background: linear-gradient(90deg, var(--verde), var(--amarelo));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s ease;
}
.serv-card:hover { transform: translateY(-8px); box-shadow: var(--sombra-md); }
.serv-card:hover::before { transform: scaleX(1); }

.serv-icon {
  width: 68px; height: 68px;
  border-radius: 18px;
  display: grid; place-items: center;
  font-size: 1.7rem;
  color: var(--branco);
  background: linear-gradient(135deg, var(--verde), var(--verde-claro));
  margin-bottom: 20px;
  box-shadow: 0 6px 16px rgba(30, 122, 60, 0.3);
  transition: var(--transicao);
}
.serv-card:hover .serv-icon {
  background: linear-gradient(135deg, var(--amarelo), var(--amarelo-escuro));
  transform: rotate(-6deg) scale(1.05);
}
.serv-card h3 { font-size: 1.2rem; margin-bottom: 10px; }
.serv-card p { color: var(--cinza-500); font-size: 0.95rem; }

/* ---------- PRODUTOS ---------- */
.produtos { background: var(--branco); }
.grid-produtos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 22px;
}
.prod-card {
  background: linear-gradient(135deg, #f0faf3, #e8f5ec);
  border: 2px solid transparent;
  border-radius: var(--radius);
  padding: 32px 24px;
  text-align: center;
  transition: var(--transicao);
  cursor: pointer;
}
.prod-card:hover {
  border-color: var(--verde);
  transform: translateY(-6px);
  box-shadow: var(--sombra-md);
  background: var(--branco);
}
.prod-card i {
  font-size: 2.6rem;
  color: var(--verde);
  margin-bottom: 16px;
  display: block;
  transition: var(--transicao);
}
.prod-card:hover i { color: var(--amarelo-escuro); transform: scale(1.15); }
.prod-card h3 { font-size: 1.15rem; margin-bottom: 8px; }
.prod-card p { color: var(--cinza-500); font-size: 0.92rem; }

/* ---------- EMPRESA ---------- */
.empresa { background: linear-gradient(135deg, var(--verde-escuro), var(--verde)); color: var(--branco); }
.empresa .section-header h2 { color: var(--branco); }
.empresa .section-header p { color: rgba(255, 255, 255, 0.85); }
.empresa .section-tag { background: rgba(255, 255, 255, 0.15); color: var(--amarelo); }
.empresa-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 22px;
}
.emp-card {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: var(--radius);
  padding: 26px;
  transition: var(--transicao);
  backdrop-filter: blur(6px);
}
.emp-card:hover { background: rgba(255, 255, 255, 0.15); transform: translateY(-6px); }
.emp-card i { font-size: 1.8rem; color: var(--amarelo); margin-bottom: 12px; display: block; }
.emp-card h4 {
  color: var(--branco);
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 8px;
  opacity: 0.85;
}
.emp-card p { color: var(--branco); font-size: 1rem; font-weight: 500; }

/* ---------- CONTATO ---------- */
.contato { background: var(--cinza-100); }
.contato-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: start;
}
.contato-info h2 { font-size: clamp(1.8rem, 3vw, 2.4rem); margin-bottom: 16px; }
.contato-info > p { color: var(--cinza-500); margin-bottom: 30px; }

.contato-lista { display: flex; flex-direction: column; gap: 20px; }
.contato-lista li {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  background: var(--branco);
  padding: 18px;
  border-radius: var(--radius);
  box-shadow: var(--sombra-sm);
  transition: var(--transicao);
}
.contato-lista li:hover { transform: translateX(6px); box-shadow: var(--sombra-md); }
.contato-lista i {
  font-size: 1.4rem;
  color: var(--branco);
  background: linear-gradient(135deg, var(--verde), var(--verde-claro));
  width: 48px; height: 48px;
  border-radius: 12px;
  display: grid; place-items: center;
  flex-shrink: 0;
}
.contato-lista strong { display: block; font-size: 0.85rem; text-transform: uppercase; color: var(--verde); letter-spacing: 1px; margin-bottom: 4px; }
.contato-lista span, .contato-lista a { color: var(--cinza-700); font-size: 0.95rem; }
.contato-lista a:hover { color: var(--verde); }

.contato-form {
  background: var(--branco);
  padding: 36px;
  border-radius: var(--radius);
  box-shadow: var(--sombra-md);
}
.contato-form h3 { font-size: 1.4rem; margin-bottom: 24px; color: var(--verde-escuro); }
.form-group { margin-bottom: 18px; }
.form-group label {
  display: block;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--cinza-700);
  margin-bottom: 6px;
}
.form-group input[type="text"],
.form-group input[type="email"],
.form-group input[type="tel"],
.form-group textarea {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid var(--cinza-300);
  border-radius: var(--radius-sm);
  font-family: inherit;
  font-size: 0.95rem;
  transition: var(--transicao);
  background: var(--cinza-100);
}
.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--verde);
  background: var(--branco);
  box-shadow: 0 0 0 4px rgba(30, 122, 60, 0.12);
}

/* Checkbox de aceite */
.form-check {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.form-check input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: var(--verde);
  margin-top: 3px;
  flex-shrink: 0;
  cursor: pointer;
}
.form-check label {
  font-size: 0.85rem;
  font-weight: 400;
  color: var(--cinza-500);
  margin: 0;
  line-height: 1.5;
}
.link-privacy {
  color: var(--verde);
  font-weight: 600;
  text-decoration: underline;
  font-size: inherit;
  padding: 0;
}
.link-privacy:hover { color: var(--verde-escuro); }

.form-feedback {
  margin-top: 14px;
  font-size: 0.92rem;
  font-weight: 500;
  text-align: center;
  min-height: 20px;
}
.form-feedback.success { color: var(--verde); }
.form-feedback.error { color: var(--vermelho); }

/* ---------- WHATSAPP FLUTUANTE ---------- */
.whats-float {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 60px; height: 60px;
  background: #25d366;
  color: var(--branco);
  border-radius: 50%;
  display: grid; place-items: center;
  font-size: 1.8rem;
  box-shadow: 0 6px 20px rgba(37, 211, 102, 0.5);
  z-index: 998;
  transition: var(--transicao);
  animation: pulse 2s infinite;
}
.whats-float:hover { transform: scale(1.1); }
@keyframes pulse {
  0%, 100% { box-shadow: 0 6px 20px rgba(37, 211, 102, 0.5); }
  50% { box-shadow: 0 6px 30px rgba(37, 211, 102, 0.85); }
}
.whats-tooltip {
  position: absolute;
  right: 72px;
  top: 50%;
  transform: translateY(-50%) translateX(10px);
  background: var(--preto);
  color: var(--branco);
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 0.85rem;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: var(--transicao);
}
.whats-float:hover .whats-tooltip { opacity: 1; transform: translateY(-50%) translateX(0); }

/* ---------- BACK TO TOP ---------- */
.back-top {
  position: fixed;
  bottom: 24px;
  left: 24px;
  width: 48px; height: 48px;
  border-radius: 50%;
  background: var(--verde);
  color: var(--branco);
  display: grid; place-items: center;
  font-size: 1.1rem;
  box-shadow: var(--sombra-md);
  opacity: 0;
  pointer-events: none;
  transition: var(--transicao);
  z-index: 997;
}
.back-top.show { opacity: 1; pointer-events: auto; }
.back-top:hover { background: var(--verde-escuro); transform: translateY(-4px); }

/* ---------- FOOTER ---------- */
.footer {
  background: var(--preto);
  color: rgba(255, 255, 255, 0.75);
  padding: 70px 0 0;
}
.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1.3fr 1.2fr;
  gap: 40px;
  padding-bottom: 50px;
}
.logo-footer .logo-text strong { color: var(--branco); }
.logo-footer .logo-text small { color: rgba(255, 255, 255, 0.6); }
.footer-desc { margin-top: 18px; font-size: 0.92rem; line-height: 1.7; }

.footer h4 {
  color: var(--branco);
  font-size: 1rem;
  margin-bottom: 18px;
  position: relative;
  padding-bottom: 10px;
}
.footer h4::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0;
  width: 36px; height: 3px;
  background: var(--amarelo);
  border-radius: 2px;
}
.footer ul { display: flex; flex-direction: column; gap: 12px; }
.footer ul li { font-size: 0.92rem; display: flex; align-items: center; gap: 8px; }
.footer ul a, .link-privacy-footer {
  transition: var(--transicao);
  color: inherit;
  font-size: inherit;
  text-align: left;
  padding: 0;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.footer ul a:hover, .link-privacy-footer:hover { color: var(--amarelo); padding-left: 4px; }
.footer ul i { color: var(--amarelo); width: 16px; }

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 24px 0;
  text-align: center;
  font-size: 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* =====================================================
   MODAL POLÍTICA DE PRIVACIDADE
   ===================================================== */
.privacy-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.privacy-modal.open { display: flex; }

.privacy-modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(4px);
  animation: fadeIn 0.25s ease;
}

.privacy-modal-content {
  position: relative;
  background: var(--branco);
  width: 100%;
  max-width: 820px;
  max-height: 90vh;
  border-radius: var(--radius);
  box-shadow: var(--sombra-lg);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: slideUp 0.35s ease;
}

.privacy-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 28px;
  background: linear-gradient(135deg, var(--verde-escuro), var(--verde));
  color: var(--branco);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}
.privacy-modal-header h2 {
  color: var(--branco);
  font-size: 1.25rem;
  display: flex;
  align-items: center;
  gap: 10px;
}
.privacy-close {
  width: 38px; height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  color: var(--branco);
  font-size: 1.1rem;
  display: grid; place-items: center;
  transition: var(--transicao);
}
.privacy-close:hover { background: rgba(255, 255, 255, 0.3); transform: rotate(90deg); }

.privacy-body {
  padding: 28px 32px;
  overflow-y: auto;
  color: var(--cinza-700);
  font-size: 0.93rem;
  line-height: 1.7;
}
.privacy-body h3 {
  color: var(--verde-escuro);
  font-size: 1.05rem;
  margin: 24px 0 10px;
  padding-bottom: 6px;
  border-bottom: 2px solid rgba(30, 122, 60, 0.15);
}
.privacy-body h3:first-of-type { margin-top: 8px; }
.privacy-body p { margin-bottom: 12px; }
.privacy-body ul {
  list-style: disc;
  padding-left: 22px;
  margin-bottom: 14px;
}
.privacy-body ul li { margin-bottom: 6px; }
.privacy-body a {
  color: var(--azul);
  text-decoration: underline;
  word-break: break-word;
}
.privacy-body a:hover { color: var(--azul-escuro); }
.privacy-updated {
  background: rgba(30, 122, 60, 0.08);
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  border-left: 4px solid var(--verde);
  color: var(--cinza-700);
  font-size: 0.88rem;
}
.privacy-footer-note {
  margin-top: 24px;
  padding: 14px;
  background: rgba(245, 197, 24, 0.12);
  border-left: 4px solid var(--amarelo);
  border-radius: var(--radius-sm);
  font-weight: 500;
}

.privacy-modal-footer {
  padding: 16px 28px;
  background: var(--cinza-100);
  border-top: 1px solid var(--cinza-300);
  display: flex;
  justify-content: flex-end;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes slideUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ---------- RESPONSIVO ---------- */
@media (max-width: 992px) {
  .sobre-grid, .contato-grid { grid-template-columns: 1fr; gap: 40px; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
  .sobre-image { max-width: 360px; margin: 0 auto; }
}

@media (max-width: 768px) {
  section { padding: 70px 0; }

  .nav {
    position: fixed;
    top: 80px;
    right: 0;
    width: 80%;
    max-width: 320px;
    height: calc(100vh - 80px);
    background: var(--branco);
    box-shadow: -6px 0 24px rgba(0,0,0,0.15);
    transform: translateX(110%);
    transition: transform 0.35s ease;
    padding: 30px 24px;
    overflow-y: auto;
  }
  .nav.open { transform: translateX(0); }
  .nav ul { flex-direction: column; align-items: stretch; gap: 6px; }
  .nav a, .nav .nav-privacy { padding: 14px 16px; font-size: 1rem; text-align: left; }

  .nav-toggle { display: block; }

  .hero-stats { grid-template-columns: 1fr 1fr; }
  .hero-stats .stat:last-child { grid-column: span 2; }

  .sobre-lista { grid-template-columns: 1fr; }
  .footer-grid { grid-template-columns: 1fr; gap: 32px; }

  .contato-form { padding: 24px; }

  .privacy-body { padding: 22px 20px; }
  .privacy-modal-header, .privacy-modal-footer { padding-left: 20px; padding-right: 20px; }
}

@media (max-width: 480px) {
  .hero h1 { font-size: 2rem; }
  .hero-actions { flex-direction: column; }
  .hero-actions .btn { width: 100%; justify-content: center; }
  .logo-text small { display: none; }
}
