/**
 * SHRISHAIL RAKATE – PORTFOLIO JAVASCRIPT
 * Features: Loader, Typing, Particles, Scroll, Theme, AJAX, Form Validation,
 *           Counters, Skill Bars, Toast, Visitor Counter, Cursor Glow, Sidebar
 */

$(document).ready(function () {

  /* ================================================
     1. LOADING SCREEN
  ================================================ */
  setTimeout(function () {
    $('#loader').addClass('hidden');
    $('body').css('overflow', 'auto');
    // Start counters and particles after load
    startCounters();
    drawParticles();
    showToast('Welcome to my portfolio! 👋', 'success', 3000);
  }, 2000);

  $('body').css('overflow', 'hidden');


  /* ================================================
     2. THEME TOGGLE (Dark / Light) with localStorage
  ================================================ */
  const savedTheme = localStorage.getItem('sr-theme') || 'dark';
  $('html').attr('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  $('#theme-toggle').on('click', function () {
    const current = $('html').attr('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    $('html').attr('data-theme', next);
    localStorage.setItem('sr-theme', next);
    updateThemeIcon(next);
    showToast(next === 'light' ? '☀ Light mode on' : '🌙 Dark mode on', 'info', 2000);
  });

  function updateThemeIcon(theme) {
    $('#theme-icon').text(theme === 'dark' ? '☀' : '🌙');
  }


  /* ================================================
     3. STICKY NAVBAR – Active link on scroll
  ================================================ */
  const sections = $('section[id]');

  $(window).on('scroll.nav', function () {
    const scrollY = $(this).scrollTop();

    // Scroll-to-top visibility
    if (scrollY > 400) {
      $('#scroll-top').addClass('visible');
    } else {
      $('#scroll-top').removeClass('visible');
    }

    // Active nav link
    sections.each(function () {
      const top    = $(this).offset().top - 120;
      const bottom = top + $(this).outerHeight();
      const id     = $(this).attr('id');

      if (scrollY >= top && scrollY < bottom) {
        $('.nav-link').removeClass('active');
        $(`.nav-link[href="#${id}"]`).addClass('active');
      }
    });
  });


  /* ================================================
     4. HAMBURGER / SIDEBAR MENU
  ================================================ */
  $('#hamburger').on('click', function () {
    $('#sidebar').addClass('open');
    $('#sidebarOverlay').addClass('active');
  });

  function closeSidebar() {
    $('#sidebar').removeClass('open');
    $('#sidebarOverlay').removeClass('active');
  }

  $('#sidebarClose, #sidebarOverlay').on('click', closeSidebar);

  $('.sidebar-link').on('click', function () {
    closeSidebar();
  });


  /* ================================================
     5. SMOOTH SCROLL for nav / sidebar / footer links
  ================================================ */
  $(document).on('click', 'a[href^="#"]', function (e) {
    const target = $(this.getAttribute('href'));
    if (target.length) {
      e.preventDefault();
      $('html, body').animate(
        { scrollTop: target.offset().top - 68 },
        600,
        'swing'
      );
    }
  });

  // Scroll-to-top button
  $('#scroll-top').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 600);
  });


  /* ================================================
     6. TYPING EFFECT (Hero role text)
  ================================================ */
  const roles = [
    'Web Developer 🌐',
    'Aspiring Data Analyst 📊',
    'MCA Student 🎓',
    'Problem Solver 💡',
    'Java Programmer ☕',
    'Full-Stack Learner 🚀',
  ];

  let roleIdx  = 0;
  let charIdx  = 0;
  let deleting = false;
  let typingTimer;

  function typeEffect() {
    const current = roles[roleIdx];
    const display = deleting
      ? current.substring(0, charIdx--)
      : current.substring(0, charIdx++);

    $('#typed-text').text(display);

    let speed = deleting ? 60 : 100;

    if (!deleting && charIdx > current.length) {
      speed    = 2000; // pause at full word
      deleting = true;
    } else if (deleting && charIdx < 0) {
      deleting = false;
      charIdx  = 0;
      roleIdx  = (roleIdx + 1) % roles.length;
      speed    = 400;
    }

    typingTimer = setTimeout(typeEffect, speed);
  }

  typeEffect();


  /* ================================================
     7. PARTICLE BACKGROUND (canvas)
  ================================================ */
  function drawParticles() {
    const canvas = document.getElementById('particles');
    if (!canvas) return;
    const ctx    = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    const COUNT = Math.min(60, Math.floor(W / 14));

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x:  Math.random() * W,
        y:  Math.random() * H,
        r:  Math.random() * 1.5 + 0.4,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        a:  Math.random() * 0.5 + 0.15,
      });
    }

    function getAccentColor() {
      return getComputedStyle(document.documentElement)
        .getPropertyValue('--accent').trim() || '#3b82f6';
    }

    function loop() {
      ctx.clearRect(0, 0, W, H);
      const color = getAccentColor();

      particles.forEach(function (p, i) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = p.a;
        ctx.fill();
        ctx.globalAlpha = 1;

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q  = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = color;
            ctx.globalAlpha = (1 - d / 110) * 0.12;
            ctx.lineWidth   = 0.6;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      });

      requestAnimationFrame(loop);
    }

    loop();
  }


  /* ================================================
     8. CURSOR GLOW EFFECT
  ================================================ */
  $(document).on('mousemove', function (e) {
    $('#cursor-glow').css({ left: e.clientX, top: e.clientY });
  });


  /* ================================================
     9. SCROLL REVEAL ANIMATION
  ================================================ */
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          $(entry.target).addClass('visible');
          // Animate skill bars if inside skills section
          $(entry.target).find('.skill-fill').each(function () {
            const pct = $(this).closest('.skill-bar-item').data('pct');
            $(this).css('width', pct + '%');
          });
        }
      });
    },
    { threshold: 0.12 }
  );

  // Also observe skill categories so bars animate
  $('.reveal, .skill-category').each(function () {
    revealObserver.observe(this);
  });


  /* ================================================
     10. ANIMATED COUNTERS (Hero stats)
  ================================================ */
  function startCounters() {
    const counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const el     = $(entry.target);
            const target = parseInt(el.data('target'));
            let current  = 0;
            const step   = Math.ceil(target / 50);
            const timer  = setInterval(function () {
              current += step;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              el.text(current);
            }, 30);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    $('.counter').each(function () {
      counterObserver.observe(this);
    });
  }


  /* ================================================
     11. VISITOR COUNTER (localStorage simulation)
  ================================================ */
  let visits = parseInt(localStorage.getItem('sr-visits') || '0') + 1;
  localStorage.setItem('sr-visits', visits);
  // Simulate a global-ish count
  const displayVisits = 1240 + visits;
  $('#visitorCount').text(displayVisits.toLocaleString());


  /* ================================================
     12. AJAX QUOTE LOADER (Quotable.io API)
  ================================================ */
  $('#loadQuote').on('click', function () {
    const btn = $(this);
    btn.prop('disabled', true);
    $('#quoteBtn-text').text('Loading...');
    $('#quoteSpinner').removeClass('hidden');
    $('#quoteBox').addClass('hidden');

    // AJAX call to public quotes API
    $.ajax({
      url:     'https://api.quotable.io/random?tags=technology,success',
      method:  'GET',
      timeout: 6000,
      success: function (data) {
        if (data && data.content) {
          $('#quoteBox')
            .html(`"${data.content}" <br/><br/><strong>— ${data.author}</strong>`)
            .removeClass('hidden');
        } else {
          showFallbackQuote();
        }
      },
      error: function (xhr, status) {
        // Graceful fallback on error
        showFallbackQuote();
      },
      complete: function () {
        btn.prop('disabled', false);
        $('#quoteBtn-text').text('✨ Load Inspiration');
        $('#quoteSpinner').addClass('hidden');
      }
    });
  });

  function showFallbackQuote() {
    const fallbacks = [
      { content: "The best way to predict the future is to invent it.", author: "Alan Kay" },
      { content: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
      { content: "First, solve the problem. Then, write the code.", author: "John Johnson" },
      { content: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson" },
    ];
    const q = fallbacks[Math.floor(Math.random() * fallbacks.length)];
    $('#quoteBox')
      .html(`"${q.content}" <br/><br/><strong>— ${q.author}</strong>`)
      .removeClass('hidden');
  }


  /* ================================================
     13. CONTACT FORM VALIDATION + AJAX SUBMISSION
  ================================================ */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();

    // Clear previous errors
    $('.form-error').text('');
    $('input, textarea').removeClass('error');

    const fname    = $('#fname').val().trim();
    const femail   = $('#femail').val().trim();
    const fsubject = $('#fsubject').val().trim();
    const fmessage = $('#fmessage').val().trim();
    const emailRgx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let valid = true;

    if (!fname) {
      $('#fname-error').text('Full name is required.');
      $('#fname').addClass('error');
      valid = false;
    }

    if (!femail) {
      $('#femail-error').text('Email address is required.');
      $('#femail').addClass('error');
      valid = false;
    } else if (!emailRgx.test(femail)) {
      $('#femail-error').text('Please enter a valid email address.');
      $('#femail').addClass('error');
      valid = false;
    }

    if (!fsubject) {
      $('#fsubject-error').text('Subject is required.');
      $('#fsubject').addClass('error');
      valid = false;
    }

    if (!fmessage || fmessage.length < 10) {
      $('#fmessage-error').text('Message must be at least 10 characters.');
      $('#fmessage').addClass('error');
      valid = false;
    }

    if (!valid) {
      showToast('Please fix the errors before submitting.', 'error', 3500);
      return;
    }

    // Simulate AJAX form submission
    $('#submitText').addClass('hidden');
    $('#formSpinner').removeClass('hidden');
    $('#formSubmitBtn').prop('disabled', true);

    setTimeout(function () {
      $('#submitText').removeClass('hidden');
      $('#formSpinner').addClass('hidden');
      $('#formSubmitBtn').prop('disabled', false);
      $('#contactForm')[0].reset();
      showToast('🎉 Message sent! I\'ll get back to you soon.', 'success', 4000);
    }, 2000);
  });


  /* ================================================
     14. TOAST NOTIFICATIONS
  ================================================ */
  window.showToast = function (message, type, duration) {
    const toast = $(`<div class="toast ${type || ''}">${message}</div>`);
    $('#toast-container').append(toast);
    setTimeout(function () {
      toast.css({ opacity: 0, transform: 'translateX(30px)', transition: '0.4s ease' });
      setTimeout(function () { toast.remove(); }, 400);
    }, duration || 3000);
  };


  /* ================================================
     15. SET FOOTER YEAR
  ================================================ */
  $('#year').text(new Date().getFullYear());


  /* ================================================
     16. PAGE TRANSITION EFFECT (section entry)
  ================================================ */
  // All nav/sidebar clicks get a subtle page flash
  $('.nav-link, .sidebar-link, .footer-links a').on('click', function () {
    $('body').css('opacity', 0.85);
    setTimeout(function () {
      $('body').css({ opacity: 1, transition: 'opacity 0.3s ease' });
    }, 300);
  });


  /* ================================================
     RESUME SECTION LOGIC
  ================================================ */
  // Show / Hide resume viewer
  $('#showResumeBtn').on('click', function () {
    const viewer = $('#resumeViewer');
    const isHidden = viewer.hasClass('hidden');

    if (isHidden) {
      viewer.removeClass('hidden');
      $(this).html('<span class="btn-icon">🙈</span> Hide Resume');
      $('html, body').animate({ scrollTop: $('#resumeViewer').offset().top - 90 }, 500);
      showToast('Resume loaded! You can also download or print it. 📄', 'success', 3000);
    } else {
      viewer.addClass('hidden');
      $(this).html('<span class="btn-icon">👁</span> Show Resume');
    }
  });

  // Close button inside toolbar
  $('#closeResumeBtn').on('click', function () {
    $('#resumeViewer').addClass('hidden');
    $('#showResumeBtn').html('<span class="btn-icon">👁</span> Show Resume');
    $('html, body').animate({ scrollTop: $('#resume').offset().top - 80 }, 400);
  });

  // Print resume
  $('#printResumeBtn').on('click', function () {
    window.print();
  });

  // Download resume as HTML file
  $('#downloadResumeBtn').on('click', function (e) {
    e.preventDefault();

    const card = document.getElementById('resumeCard').innerHTML;
    const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>Shrishail Rakate – Resume</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'DM Sans',sans-serif;background:#f4f7ff;display:flex;justify-content:center;padding:2rem}
.resume-card{background:#fff;max-width:900px;width:100%;border-radius:12px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.1);color:#1a202c;line-height:1.6}
.rc-header{background:linear-gradient(135deg,#1e3a5f,#2563eb);color:#fff;padding:2.5rem 3rem;display:flex;gap:2rem;align-items:center}
.rc-avatar{width:90px;height:90px;border-radius:50%;background:rgba(255,255,255,0.2);border:3px solid rgba(255,255,255,0.5);display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;flex-shrink:0}
.rc-name{font-family:'Syne',sans-serif;font-size:1.9rem;font-weight:800;letter-spacing:-0.5px;margin-bottom:.25rem;color:#fff}
.rc-role{font-size:.9rem;opacity:.85;margin-bottom:.85rem}
.rc-contacts{display:flex;flex-wrap:wrap;gap:.5rem 1.25rem;font-size:.78rem;opacity:.9}
.rc-contacts a{color:#93c5fd}
.rc-body{padding:2rem 3rem}
.rc-section{margin-bottom:1.75rem}
.rc-section-title{font-family:'Syne',sans-serif;font-size:.82rem;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:#2563eb;border-bottom:2px solid #dbeafe;padding-bottom:.4rem;margin-bottom:1rem}
.rc-text{font-size:.88rem;color:#475569;line-height:1.75}
.rc-two-col{display:grid;grid-template-columns:1fr 1.5fr;gap:2.5rem}
.rc-edu-item{padding:.65rem 0;border-bottom:1px dashed #e2e8f0}
.rc-edu-item:last-child{border-bottom:none}
.rc-edu-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:.2rem}
.rc-edu-top strong{font-size:.92rem;color:#1e293b}
.rc-edu-place{font-size:.8rem;color:#64748b}
.rc-edu-year{font-size:.75rem;color:#94a3b8}
.rc-badge{font-size:.7rem;font-weight:700;padding:.2rem .65rem;border-radius:999px;background:#f1f5f9;color:#64748b;border:1px solid #e2e8f0}
.rc-badge.pursuing{background:#dbeafe;color:#2563eb;border-color:#93c5fd}
.rc-badge.good{background:#d1fae5;color:#065f46;border-color:#6ee7b7}
.rc-badge.excellent{background:#fef9c3;color:#854d0e;border-color:#fde68a}
.rc-skill-group{margin-bottom:.75rem}
.rc-skill-label{font-size:.75rem;font-weight:600;color:#94a3b8;text-transform:uppercase;letter-spacing:1px;margin-bottom:.35rem}
.rc-pills{display:flex;flex-wrap:wrap;gap:.35rem}
.rc-pills span{font-size:.75rem;padding:.2rem .65rem;border-radius:999px;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-weight:500}
.rc-project{background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #2563eb;border-radius:8px;padding:1rem 1.25rem;margin-bottom:1rem}
.rc-project-top h3{font-size:.92rem;font-weight:700;color:#1e293b;margin-bottom:.4rem}
.rc-bullets{padding-left:1.1rem;list-style:disc}
.rc-bullets li{font-size:.82rem;color:#475569;margin-bottom:.25rem;line-height:1.6}
.rc-footer{text-align:center;padding:1.25rem;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:.78rem;color:#94a3b8}
.rc-footer a{color:#2563eb}
@media(max-width:768px){.rc-header{flex-direction:column;text-align:center;padding:2rem 1.5rem}.rc-body{padding:1.5rem}.rc-two-col{grid-template-columns:1fr}}
</style>
</head>
<body>
<div class="resume-card">${card}</div>
</body>
</html>`;

    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = 'Shrishail_Rakate_Resume.html';
    a.click();
    URL.revokeObjectURL(url);
    showToast('✅ Resume downloaded successfully!', 'success', 3000);
  });

}); // end document.ready

