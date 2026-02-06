// Apple Website Replica - JavaScript

document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Menu Toggle ---
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Scroll Animations ---
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe hero content and product card content
  document.querySelectorAll('.hero-content, .product-card-content').forEach(el => {
    observer.observe(el);
  });

  // --- Navbar Background on Scroll ---
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 0) {
      navbar.style.background = 'rgba(29, 29, 31, 0.92)';
    } else {
      navbar.style.background = 'rgba(29, 29, 31, 0.72)';
    }

    lastScroll = currentScroll;
  }, { passive: true });

  // --- Footer Accordion (Mobile) ---
  const footerColumns = document.querySelectorAll('.footer-column');

  footerColumns.forEach(column => {
    const headings = column.querySelectorAll('h4');
    headings.forEach(heading => {
      heading.addEventListener('click', () => {
        if (window.innerWidth <= 834) {
          // Close other open columns
          footerColumns.forEach(col => {
            if (col !== column) {
              col.classList.remove('open');
            }
          });
          column.classList.toggle('open');
        }
      });
    });
  });

  // --- Smooth Scroll for Navigation Links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = 44;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // --- Search Button Interaction ---
  const searchBtn = document.querySelector('.search-btn');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      // Placeholder for search functionality
      console.log('Search clicked');
    });
  }

  // --- Bag Button Interaction ---
  const bagBtn = document.querySelector('.bag-btn');
  if (bagBtn) {
    bagBtn.addEventListener('click', () => {
      // Placeholder for bag functionality
      console.log('Bag clicked');
    });
  }
});
