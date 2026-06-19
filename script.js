(function initDarkMode() {
  const btn   = document.getElementById('darkModeToggle');
  const saved = localStorage.getItem('theme');

  if (saved === 'dark') {
    document.body.classList.add('dark-mode');
    if (btn) btn.textContent = '☀️';
  }

  if (btn) {
    btn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      btn.textContent = isDark ? '☀️' : '🌙';
    });
  }
})();


/* ── 2. Typing Effect (Home Hero) ────────────────────────── */
(function initTyping() {
  const el = document.getElementById('typingText');
  if (!el) return;

  const phrases = [
    'Full Stack Developer',
    'HTML Craftsman',
    'CSS Stylist',
    'JavaScript Enthusiast',
    'Bootstrap Expert',
    'Problem Solver'
  ];

  let phraseIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }
    setTimeout(type, deleting ? 60 : 95);
  }
  type();
})();


/* ── 3. Digital Clock ─────────────────────────────────────── */
(function initClock() {
  const clockEl = document.getElementById('clockDisplay');
  const dateEl  = document.getElementById('dateDisplay');
  if (!clockEl) return;

  const days   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  function updateClock() {
    const now = new Date();
    const h   = String(now.getHours()).padStart(2,'0');
    const m   = String(now.getMinutes()).padStart(2,'0');
    const s   = String(now.getSeconds()).padStart(2,'0');
    clockEl.textContent = `${h}:${m}:${s}`;
    if (dateEl) {
      dateEl.textContent = `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
    }
  }
  updateClock();
  setInterval(updateClock, 1000);
})();


/* ── 4. Character Counter ─────────────────────────────────── */
(function initCharCounter() {
  const textarea  = document.getElementById('charInput');
  const countEl   = document.getElementById('charCount');
  const wordEl    = document.getElementById('wordCount');
  const barFill   = document.getElementById('charBarFill');
  const maxChars  = 200;

  if (!textarea) return;

  textarea.addEventListener('input', () => {
    const text  = textarea.value;
    const chars = text.length;
    const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;

    if (countEl) countEl.textContent = chars;
    if (wordEl)  wordEl.textContent  = words;
    if (barFill) {
      const pct = Math.min((chars / maxChars) * 100, 100);
      barFill.style.width = pct + '%';
      barFill.style.background = pct > 85
        ? 'linear-gradient(90deg,#ef4444,#f97316)'
        : 'linear-gradient(90deg,var(--primary),var(--accent))';
    }
  });
})();


/* ── 5. Calculator ────────────────────────────────────────── */
(function initCalculator() {
  const display = document.getElementById('calcDisplay');
  if (!display) return;

  let expression = '';
  let justEvaled = false;

  function updateDisplay(val) {
    display.textContent = val || '0';
  }

  function calcPress(val) {
    const ops = ['+', '-', '×', '÷'];

    if (val === 'C') {
      expression = '';
      justEvaled = false;
      updateDisplay('0');
      return;
    }
    if (val === '⌫') {
      expression = expression.slice(0, -1);
      updateDisplay(expression || '0');
      return;
    }
    if (val === '=') {
      try {
        const safe = expression.replace(/×/g, '*').replace(/÷/g, '/');
        // eslint-disable-next-line no-new-func
        const result = Function('"use strict"; return (' + safe + ')')();
        expression = String(parseFloat(result.toFixed(10)));
        updateDisplay(expression);
        justEvaled = true;
      } catch {
        display.textContent = 'Error';
        expression = '';
      }
      return;
    }
    // If last eval, starting new expression with operator continues; with number resets
    if (justEvaled && !ops.includes(val)) {
      expression = '';
      justEvaled = false;
    }
    if (justEvaled && ops.includes(val)) {
      justEvaled = false;
    }
    // Prevent double operators
    const last = expression.slice(-1);
    if (ops.includes(val) && ops.includes(last)) {
      expression = expression.slice(0, -1);
    }
    expression += val;
    updateDisplay(expression);
  }

  // Attach via event delegation on the calc grid
  const calcGrid = document.getElementById('calcGrid');
  if (calcGrid) {
    calcGrid.addEventListener('click', e => {
      const btn = e.target.closest('.calc-btn');
      if (btn) calcPress(btn.dataset.val);
    });
  }

  // Keyboard support
  document.addEventListener('keydown', e => {
    if (!document.getElementById('calcDisplay')) return;
    const map = { Enter: '=', Backspace: '⌫', Escape: 'C', '*': '×', '/': '÷' };
    const key = map[e.key] || e.key;
    const valid = '0123456789.+-×÷=C⌫'.includes(key) || key === '=';
    if (valid) { e.preventDefault(); calcPress(key); }
  });

  updateDisplay('0');
})();


/* ── 6. Random Quote Generator ───────────────────────────── */
(function initQuotes() {
  const quoteEl  = document.getElementById('quoteText');
  const authorEl = document.getElementById('quoteAuthor');
  const btn      = document.getElementById('newQuoteBtn');
  if (!quoteEl || !btn) return;

  const quotes = [
    { text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.", author: "Martin Fowler" },
    { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
    { text: "Experience is the name everyone gives to their mistakes.", author: "Oscar Wilde" },
    { text: "The only way to learn a new programming language is by writing programs in it.", author: "Dennis Ritchie" },
    { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
    { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
    { text: "Before software can be reusable it first has to be usable.", author: "Ralph Johnson" },
    { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
    { text: "Every great developer you know got there by solving problems they were unqualified to solve.", author: "Patrick McKenzie" },
    { text: "The best error message is the one that never shows up.", author: "Thomas Fuchs" }
  ];

  let lastIdx = -1;

  function showQuote() {
    let idx;
    do { idx = Math.floor(Math.random() * quotes.length); } while (idx === lastIdx);
    lastIdx = idx;
    if (quoteEl) {
      quoteEl.style.opacity = '0';
      setTimeout(() => {
        quoteEl.textContent = `"${quotes[idx].text}"`;
        if (authorEl) authorEl.textContent = `— ${quotes[idx].author}`;
        quoteEl.style.opacity = '1';
      }, 280);
    }
  }

  btn.addEventListener('click', showQuote);
  showQuote();
})();


/* ── 7. To-Do List ────────────────────────────────────────── */
(function initTodo() {
  const input  = document.getElementById('todoInput');
  const addBtn = document.getElementById('todoAddBtn');
  const list   = document.getElementById('todoList');
  if (!input || !addBtn || !list) return;

  let todos = JSON.parse(localStorage.getItem('portfolio-todos') || '[]');

  function saveTodos() {
    localStorage.setItem('portfolio-todos', JSON.stringify(todos));
  }

  function render() {
    list.innerHTML = '';
    if (todos.length === 0) {
      list.innerHTML = '<li style="text-align:center;color:var(--text-muted);font-size:.88rem;padding:.5rem">No tasks yet. Add one above! ✨</li>';
      return;
    }
    todos.forEach((todo, i) => {
      const li = document.createElement('li');
      li.className = 'todo-item' + (todo.done ? ' done' : '');

      const cb = document.createElement('input');
      cb.type = 'checkbox'; cb.checked = todo.done;
      cb.addEventListener('change', () => { todos[i].done = cb.checked; saveTodos(); render(); });

      const span = document.createElement('span');
      span.textContent = todo.text;

      const del = document.createElement('button');
      del.innerHTML = '🗑'; del.title = 'Delete task';
      del.addEventListener('click', () => { todos.splice(i, 1); saveTodos(); render(); });

      li.append(cb, span, del);
      list.appendChild(li);
    });
  }

  function addTodo() {
    const text = input.value.trim();
    if (!text) { input.focus(); return; }
    todos.push({ text, done: false });
    input.value = '';
    saveTodos();
    render();
  }

  addBtn.addEventListener('click', addTodo);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') addTodo(); });

  render();
})();


/* ── 8. Theme Toggle Demo (JS Page) ──────────────────────── */
(function initThemeDemo() {
  const pill   = document.getElementById('demoPill');
  const demoBg = document.getElementById('themeDemoBg');
  const label  = document.getElementById('themeLabel');
  if (!pill || !demoBg) return;

  let dark = false;

  pill.addEventListener('click', () => {
    dark = !dark;
    pill.classList.toggle('active', dark);
    demoBg.classList.toggle('dark-theme', dark);
    demoBg.classList.toggle('light-theme', !dark);
    if (label) label.textContent = dark ? '🌙 Dark Mode' : '☀️ Light Mode';
  });
})();


/* ── 9. Scroll-Reveal Animation ───────────────────────────── */
(function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
})();


/* ── 10. Navbar Active Link Detection ────────────────────── */
(function initNavActive() {
  const path  = window.location.pathname.split('/').pop() || 'index.html';
  const links = document.querySelectorAll('.navbar .nav-link');

  links.forEach(link => {
    const href = link.getAttribute('href') || '';
    if (
      href === path ||
      (path === '' && href === 'index.html') ||
      (path === 'index.html' && href === 'index.html')
    ) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
})();


/* ── 11. Animated Progress Bars ───────────────────────────── */
(function initProgressBars() {
  const fills = document.querySelectorAll('.custom-progress-fill[data-width]');
  if (!fills.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill  = entry.target;
        const width = fill.dataset.width || '80';
        setTimeout(() => { fill.style.width = width + '%'; }, 200);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(f => observer.observe(f));
})();


/* ── 12. Bootstrap Alert Dismiss Helper (Bootstrap page) ─── */
(function initAlertDemo() {
  const triggerBtn = document.getElementById('showAlertBtn');
  const alertBox   = document.getElementById('demoAlert');
  if (!triggerBtn || !alertBox) return;

  triggerBtn.addEventListener('click', () => {
    alertBox.classList.remove('d-none');
    alertBox.style.opacity = '0';
    alertBox.style.transition = 'opacity .4s';
    requestAnimationFrame(() => { alertBox.style.opacity = '1'; });
  });
})();


/* ── 13. Smooth scroll for anchor links ───────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ── 14. Navbar scroll shadow ─────────────────────────────── */
(function initNavShadow() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.style.boxShadow = window.scrollY > 20
      ? '0 4px 24px rgba(0,0,0,.10)'
      : 'none';
  }, { passive: true });
})();