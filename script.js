// Dynamic Role Rotator
const roles = [
  'Clean Responsive Websites',
  'Ordering Stores & Sheet Sync',
  'ATS CV & Launch Bundles',
  'ID & Print Layouts'
];
const roleElement = document.getElementById('dynamicRole');
let roleIndex = 0;

if (roleElement) {
  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleElement.style.opacity = '0';
    setTimeout(() => {
      roleElement.textContent = roles[roleIndex];
      roleElement.style.opacity = '1';
    }, 180);
  }, 2600);
}

// Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const primaryNav = document.getElementById('primaryNav');

if (menuToggle && primaryNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  primaryNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      primaryNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Category Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    portfolioItems.forEach(item => {
      const matches = filter === 'all' || item.getAttribute('data-category') === filter;
      item.style.display = matches ? 'flex' : 'none';
    });
  });
});

// Clean Contact Brief Update
const contactBrief = document.getElementById('contactBrief');
document.querySelectorAll('.card-order-link').forEach(link => {
  link.addEventListener('click', () => {
    if (contactBrief) {
      contactBrief.textContent = 'Copy my email or message me on your preferred platform with your requirements.';
    }
  });
});

// Shared Image & Certificate Modal Preview
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');
const modalCaption = document.getElementById('modalCaption');
const closeModal = document.getElementById('closeModal');

function openModal(src, alt, caption) {
  if (!modal || !modalImg || !src) return;
  modal.style.display = 'flex';
  modalImg.src = encodeURI(src);
  modalImg.alt = alt || caption || 'Preview';
  if (modalCaption) {
    modalCaption.textContent = caption || alt || '';
  }
}

document.querySelectorAll('.variant-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const variantSrc = btn.getAttribute('data-variant-src');
    const variantCaption = btn.getAttribute('data-variant-caption') || 'Card Variant Preview';
    openModal(variantSrc, variantCaption, variantCaption);
  });
});

portfolioItems.forEach(item => {
  item.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    const img = item.querySelector('img');
    if (!img) return;
    openModal(img.getAttribute('src'), img.alt, item.getAttribute('data-caption') || img.alt);
  });
});

const certButtons = document.querySelectorAll('.cert-clickable');
certButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const certSrc = btn.getAttribute('data-cert');
    const caption = btn.getAttribute('data-caption') || 'Certificate Preview';
    openModal(certSrc, caption, caption);
  });
});

function hideModal() {
  if (modal) modal.style.display = 'none';
}

if (closeModal) {
  closeModal.addEventListener('click', hideModal);
}

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) hideModal();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') hideModal();
});

// Copy Email Helper
const copyEmailBtn = document.getElementById('copyEmailBtn');
const emailText = document.getElementById('emailText');

if (copyEmailBtn && emailText) {
  copyEmailBtn.addEventListener('click', () => {
    const text = emailText.textContent.trim();
    const originalText = copyEmailBtn.textContent;

    const showCopied = () => {
      copyEmailBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyEmailBtn.textContent = originalText;
      }, 1500);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(showCopied).catch(() => {
        copyEmailBtn.textContent = 'Copy manually';
      });
    } else {
      copyEmailBtn.textContent = 'Copy manually';
    }
  });
}
