document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     Theme Toggle
     ======================================================================== */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch (e) {
        // Ignore storage restrictions
      }
    });
  }

  /* ========================================================================
     Mobile Navigation Menu
     ======================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function setMobileMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileMenu.hidden = !open;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isExpanded);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        setMobileMenu(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenu(false);
        menuToggle.focus();
      }
    });
  }

  /* ========================================================================
     Active Navigation Link on Scroll
     ======================================================================== */
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    observedSections.forEach((section) => navObserver.observe(section));
  }

  /* ========================================================================
     Project Category Filtering
     ======================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      projectCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  /* ========================================================================
     Case Study Modal
     ======================================================================== */
  const CASE_STUDIES = {
    ciphertrial: {
      category: 'Web3 & ZK • Healthcare dApp',
      title: 'CipherTrial — Anonymous Clinical Trial Matching dApp',
      summary:
        'A privacy-first healthcare dApp built on the Midnight blockchain for matching eligible patients to clinical trials without exposing sensitive health records.',
      challenge:
        'Traditional clinical trial matching requires patients to share confidential medical histories upfront, creating privacy risks and hesitation to participate.',
      solution:
        'Implemented privacy-preserving smart contract logic using Compact on the Midnight Network so eligibility checks are verified through zero-knowledge proofs.',
      highlights: [
        'Patients prove clinical trial eligibility via zero-knowledge proofs with zero medical data revealed.',
        'Built with Midnight Network and Compact privacy-preserving smart contracts.',
        'Designed for clear, accessible patient onboarding and trust.'
      ],
      tags: ['Midnight Network', 'Compact', 'Zero-Knowledge Proofs', 'Web3'],
      repo: 'https://github.com/shritesh263'
    },
    gsttracker: {
      category: 'Full-Stack • SME Platform',
      title: 'Smart Business & GST Tracker',
      summary:
        'A full-stack web application built for SME owners, freelancers, and small businesses to manage day-to-day operations and GST tracking in a single platform.',
      challenge:
        'Small businesses and freelancers often juggle fragmented spreadsheets for daily operations and separate tools for GST tracking, leading to errors and lost time.',
      solution:
        'Engineered a unified Python and Flask full-stack web application combining operational tracking and GST workflows in a clean, easy-to-use interface.',
      highlights: [
        'Covers day-to-day business operations and GST tracking in one unified system.',
        'Tailored specifically for SME owners, freelancers, and small business teams.',
        'Built with a clean Python/Flask backend and responsive web UI.'
      ],
      tags: ['Python', 'Flask', 'Full-Stack Web App'],
      repo: 'https://github.com/shritesh263'
    },
    civicsort: {
      category: 'AI & NLP • Civic Tech',
      title: 'Civic Sort — Smart Public Complaint Routing System',
      summary:
        'An AI-powered civic-tech system that uses Natural Language Processing (NLP) to automatically classify citizen complaints and route them to the proper department.',
      challenge:
        'Manual triaging of public complaints—ranging from water leaks to road repairs—creates bottlenecks, misrouted tickets, and slow response times.',
      solution:
        'Built an automated Python NLP classification pipeline that parses incoming citizen reports and immediately assigns each ticket to the responsible department.',
      highlights: [
        'Automatically classifies diverse civic issues from water leaks to road repairs.',
        'Routes each complaint to the correct department instantly.',
        'Cuts manual sorting errors and accelerates municipal response times.'
      ],
      tags: ['Python', 'NLP', 'AI', 'Civic Tech'],
      repo: 'https://github.com/shritesh263'
    }
  };

  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalChallenge = document.getElementById('modal-challenge');
  const modalSolution = document.getElementById('modal-solution');
  const modalHighlights = document.getElementById('modal-highlights-list');
  const modalTags = document.getElementById('modal-tags');
  const modalRepoLink = document.getElementById('modal-repo-link');
  let lastFocusedTrigger = null;

  function openModal(projectKey, triggerEl) {
    const data = CASE_STUDIES[projectKey];
    if (!data || !modal) return;

    lastFocusedTrigger = triggerEl || document.activeElement;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalChallenge.textContent = data.challenge;
    modalSolution.textContent = data.solution;
    modalRepoLink.href = data.repo;

    modalHighlights.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    data.tags.forEach((tagText) => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tagText;
      modalTags.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('.view-case-study').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.project, btn));
  });

  if (modal && modalClose) {
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* ========================================================================
     Copy Email & Print Resume
     ======================================================================== */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  if (copyEmailBtn && copyFeedback) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'shritesh@civicsort.dev';
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = `Copied ${email} to clipboard.`;
      } catch (err) {
        copyFeedback.textContent = `Email: ${email}`;
      }
      setTimeout(() => {
        copyFeedback.textContent = '';
      }, 3500);
    });
  }

  const printResumeBtn = document.getElementById('print-resume-btn');
  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => {
      window.print();
    });
  }

  /* ========================================================================
     Contact Form Validation & Submission
     ======================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');

      const errorName = document.getElementById('error-name');
      const errorEmail = document.getElementById('error-email');
      const errorMessage = document.getElementById('error-message');

      errorName.textContent = '';
      errorEmail.textContent = '';
      errorMessage.textContent = '';
      formStatus.textContent = '';

      let isValid = true;
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nameInput.value.trim()) {
        errorName.textContent = 'Please enter your name.';
        isValid = false;
      }

      if (!emailPattern.test(emailInput.value.trim())) {
        errorEmail.textContent = 'Please enter a valid email address.';
        isValid = false;
      }

      if (messageInput.value.trim().length < 10) {
        errorMessage.textContent = 'Please share at least 10 characters about your project.';
        isValid = false;
      }

      if (!isValid) return;

      formStatus.textContent = `Thanks, ${nameInput.value.trim()}! Your message is ready — I'll reply soon.`;
      contactForm.reset();
    });
  }

  /* ========================================================================
     Scroll Reveal & Footer Year
     ======================================================================== */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
});
