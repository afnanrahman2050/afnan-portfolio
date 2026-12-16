// Dynamic Role Rotator
const roles = [
  'ID & Print Layouts',
  'Menus & Brand Visuals',
  'Clean Responsive Websites'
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

// Category Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    portfolioItems.forEach(item => {
      if (filter === 'all' || item.getAttribute('data-category') === filter) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// Image Modal Preview
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');
const closeModal = document.getElementById('closeModal');

portfolioItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    modal.style.display = 'flex';
    modalImg.src = img.src;
  });
});

closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

// Copy Email Helper
const copyEmailBtn = document.getElementById('copyEmailBtn');
const emailText = document.getElementById('emailText');

if (copyEmailBtn && emailText) {
  copyEmailBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(emailText.textContent.trim()).then(() => {
      const originalText = copyEmailBtn.textContent;
      copyEmailBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyEmailBtn.textContent = originalText;
      }, 1500);
    });
  });
}
