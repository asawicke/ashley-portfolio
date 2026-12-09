import './styles.css';

const yearNode = document.querySelector('#current-year');
if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}

const navLinks = [...document.querySelectorAll('[data-nav]')];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href') || ''))
  .filter(Boolean);

function setActiveLink(activeId) {
  navLinks.forEach((link) => {
    if (link.getAttribute('data-nav') === activeId) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function updateActiveLink() {
  if (sections.length === 0) return;

  const marker = window.innerHeight * 0.32;
  let activeSection = sections[0];

  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= marker) {
      activeSection = section;
    }
  });

  setActiveLink(activeSection.id);
}

let scrollUpdateQueued = false;
function queueActiveLinkUpdate() {
  if (scrollUpdateQueued) return;
  scrollUpdateQueued = true;
  window.requestAnimationFrame(() => {
    updateActiveLink();
    scrollUpdateQueued = false;
  });
}

window.addEventListener('scroll', queueActiveLinkUpdate, { passive: true });
window.addEventListener('resize', queueActiveLinkUpdate);
window.addEventListener('hashchange', queueActiveLinkUpdate);
updateActiveLink();

const revealElements = document.querySelectorAll('.reveal');
if (revealElements.length > 0 && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observerInstance.unobserve(entry.target);
        }
      });
    },
    { threshold: 0 },
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}

document.querySelectorAll('.profile-photo, .project-visual').forEach((element) => {
  element.addEventListener('dragstart', (event) => event.preventDefault());
});

const dialog = document.querySelector('[data-contact-dialog]');
const openButton = document.querySelector('[data-open-contact]');
const closeButtons = document.querySelectorAll('[data-close-contact]');
const contactForm = document.querySelector('[data-contact-form]');

function openDialog() {
  if (dialog instanceof HTMLDialogElement && typeof dialog.showModal === 'function') {
    dialog.showModal();
  }
}

function closeDialog() {
  if (dialog instanceof HTMLDialogElement && dialog.open) {
    dialog.close();
  }
}

openButton?.addEventListener('click', openDialog);
closeButtons.forEach((button) => button.addEventListener('click', closeDialog));

dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) {
    closeDialog();
  }
});

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const email = String(formData.get('email') || '').trim();
  const subject = String(formData.get('subject') || '').trim();
  const message = String(formData.get('message') || '').trim();

  const recipient = 'asawicke@gmail.com';
  const mailSubject = encodeURIComponent(subject || 'Portfolio inquiry');
  const body = encodeURIComponent(`From: ${email}\n\n${message}`);

  window.location.href = `mailto:${recipient}?subject=${mailSubject}&body=${body}`;
  closeDialog();
});
