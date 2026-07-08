// Basic interactions: mobile menu, project modal, contact form handling and anchor smooth scroll

document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu toggle
  const burger = document.querySelector('.burger');
  const mobileNav = document.getElementById('mobile-nav');
  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!expanded));
      if (mobileNav.hasAttribute('hidden')) {
        mobileNav.removeAttribute('hidden');
      } else {
        mobileNav.setAttribute('hidden', '');
      }
    });
  }

  // Smooth anchor scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // close mobile nav if open
        if (!mobileNav.hasAttribute('hidden')) mobileNav.setAttribute('hidden', '');
      }
    });
  });

  // Project modal
  const modal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.querySelector('.modal-close');

  document.querySelectorAll('.project-details').forEach(btn => {
    btn.addEventListener('click', () => {
      const title = btn.dataset.title || 'Project';
      const desc = btn.dataset.desc || '';
      modalTitle.textContent = title;
      modalDesc.textContent = desc;
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => {
    if (e.target === modal.querySelector('.modal-backdrop')) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });

  // Contact form (simple client-side validation + fake send)
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      formMessage.textContent = '';
      const name = form.fullName.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const consent = form.consent.checked;

      if (!name || !email || !message || !consent) {
        formMessage.style.color = 'crimson';
        formMessage.textContent = 'Veuillez remplir tous les champs et accepter la condition.';
        return;
      }

      // Simulate sending
      formMessage.style.color = 'green';
      formMessage.textContent = 'Message envoyé. Merci — je vous répondrai sous peu.';
      form.reset();
    });
  }
});
