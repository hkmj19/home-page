(() => {
  'use strict';
  const root = document.documentElement;
  const portfolio = 'https://portfolio.hemanthkumarmj.com/';
  const topics = {
    privacy: {
      category: 'Privacy & identity', title: 'When does sharing become revealing?',
      context: 'Information rarely travels alone. I’m interested in how separately reasonable disclosures can change privacy when people or systems combine them.',
      questions: ['What can someone infer from several permitted disclosures?', 'How should privacy decisions account for different audiences?', 'Can privacy assurances be independently checked?'],
      related: 'Related direction: Coalition-Safe Data Release', anchor: 'ongoing-research-title'
    },
    body: {
      category: 'The human body & security', title: 'When does the body become identifying data?',
      context: 'Interfaces can translate human activity into digital signals. I’m curious about what those outputs could reveal beyond the task they were created to support.',
      questions: ['Could control signals link sessions without a person’s name?', 'What happens when biometric information needs to be revoked?', 'How could interfaces expose less identity information?'],
      related: 'Related direction: NeuroPrivacy', anchor: 'ongoing-research-title'
    },
    mathematics: {
      category: 'Mathematics & cryptography', title: 'What makes a security claim verifiable?',
      context: 'I’m interested in the assumptions that support a security guarantee, and what an independent observer would need to check it.',
      questions: ['Which assumptions does a guarantee depend on?', 'Do security guarantees survive when systems interact?', 'How can verification remain meaningful to an independent reviewer?'],
      related: 'Explore my security research', anchor: 'research'
    },
    ai: {
      category: 'AI & trust', title: 'Who checks the systems that judge?',
      context: 'As AI systems evaluate information and carry context between decisions, I’m interested in how their judgments and memory can remain accountable.',
      questions: ['Can an evaluation be checked without relying on another AI judge?', 'What should it mean for a stateful model to forget an input?', 'When should an automated system acknowledge insufficient evidence?'],
      related: 'Explore AI evaluation & state research', anchor: 'research'
    },
    investigations: {
      category: 'Digital investigations', title: 'When does information become evidence?',
      context: 'Digital investigations often begin with fragments and incomplete observations. I’m interested in preserving context and separating a useful lead from a supported conclusion.',
      questions: ['Can an observer trace a conclusion back to its sources?', 'How should an investigation preserve uncertainty?', 'What alternative explanation could fit the same observations?'],
      related: 'Explore investigative tools & projects', anchor: 'projects'
    },
    adversarial: {
      category: 'Adversarial systems', title: 'Which assumptions break under pressure?',
      context: 'Application security keeps bringing me back to the gap between intended behavior and what a system actually permits, especially when workflows and permissions interact.',
      questions: ['What happens when valid actions are combined in an unexpected order?', 'Where does a system grant more trust than a workflow needs?', 'How do trust boundaries behave across connected applications?'],
      related: 'Explore responsible disclosure work', anchor: 'recognition-title'
    },
    human: {
      category: 'Human trust & deception', title: 'How do interfaces earn too much trust?',
      context: 'Trust is shaped by more than code. I’m curious about the signals people use to judge authenticity, and how interfaces can support better decisions.',
      questions: ['Which interface cues make an unfamiliar request feel credible?', 'How does AI-assisted impersonation change verification?', 'Can a design make trust decisions easier to reconsider?'],
      related: 'Explore security observations & field notes', anchor: 'linkedin-posts'
    },
    future: {
      category: 'Future technologies', title: 'What changes when our threat models age?',
      context: 'These are longer-horizon questions I want to keep exploring as autonomous systems, neurotechnology, and persistent digital records develop.',
      questions: ['What does privacy look like when records outlast their original context?', 'How should autonomous systems earn and limit each other’s trust?', 'Which security assumptions will need to change as computing evolves?'],
      related: 'Explore my current research directions', anchor: 'ongoing-research-title'
    }
  };

  const themeButtons = [...document.querySelectorAll('[data-theme-choice]')];
  const themePicker = document.querySelector('.theme-picker');
  const themeColors = { obsidian: '#111410', paper: '#f7f6f0', afterglow: '#141326' };
  function setTheme(theme) {
    if (!Object.prototype.hasOwnProperty.call(themeColors, theme)) return false;
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').setAttribute('content', themeColors[theme]);
    themeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme)));
    try { localStorage.setItem('hkmj-home-theme', theme); } catch {}
    return true;
  }
  setTheme(root.dataset.theme || 'obsidian');
  themeButtons.forEach(button => button.addEventListener('click', () => {
    setTheme(button.dataset.themeChoice);
    themePicker.open = false;
    themePicker.querySelector('summary').focus();
  }));

  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const motionButton = document.querySelector('.motion-toggle');
  const reveals = [...document.querySelectorAll('.reveal')];
  let paused = false;
  try { paused = localStorage.getItem('hkmj-home-motion') === 'paused'; } catch {}
  function updateMotion() {
    const stopped = preference.matches || paused;
    root.dataset.motion = stopped ? 'paused' : 'running';
    motionButton.hidden = preference.matches;
    const label = stopped ? 'Resume animations' : 'Pause animations';
    motionButton.setAttribute('aria-label', label);
    motionButton.title = label;
    if (stopped) reveals.forEach(node => node.classList.add('is-visible'));
    return !stopped;
  }
  function toggleMotion() {
    paused = !paused;
    try { localStorage.setItem('hkmj-home-motion', paused ? 'paused' : 'running'); } catch {}
    return updateMotion();
  }
  motionButton.addEventListener('click', toggleMotion);
  if (typeof preference.addEventListener === 'function') preference.addEventListener('change', updateMotion);
  else if (typeof preference.addListener === 'function') preference.addListener(updateMotion);
  updateMotion();

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  function closeMenu() {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    nav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    themePicker.open = false;
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', event => {
    if (!event.target.closest('.theme-picker')) themePicker.open = false;
    if (!event.target.closest('.header-inner')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (themePicker.open) { themePicker.open = false; themePicker.querySelector('summary').focus(); }
    if (menuButton.getAttribute('aria-expanded') === 'true') { closeMenu(); menuButton.focus(); }
  });

  const topicButtons = [...document.querySelectorAll('[data-topic]')];
  const panel = document.querySelector('#question-panel');
  function selectTopic(id, moveFocus = false) {
    if (!Object.prototype.hasOwnProperty.call(topics, id)) return false;
    const topic = topics[id];
    topicButtons.forEach(button => {
      const selected = button.dataset.topic === id;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected && moveFocus) button.focus();
    });
    panel.setAttribute('aria-labelledby', 'topic-' + id);
    document.querySelector('#question-category').textContent = topic.category;
    document.querySelector('#question-title').textContent = topic.title;
    document.querySelector('#question-context').textContent = topic.context;
    const list = document.querySelector('#question-list');
    list.replaceChildren();
    topic.questions.forEach(question => {
      const item = document.createElement('li');
      item.textContent = question;
      list.append(item);
    });
    const related = document.querySelector('#question-related');
    related.textContent = topic.related;
    related.href = portfolio + '#' + topic.anchor;
    panel.classList.remove('is-changing');
    if (root.dataset.motion === 'running') {
      void panel.offsetWidth;
      panel.classList.add('is-changing');
    }
    return true;
  }
  topicButtons.forEach((button, index) => {
    button.addEventListener('click', () => selectTopic(button.dataset.topic));
    button.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % topicButtons.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + topicButtons.length) % topicButtons.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = topicButtons.length - 1;
      else return;
      event.preventDefault();
      selectTopic(topicButtons[next].dataset.topic, true);
    });
  });

  function wireDialog(dialog, openButton, closeButton) {
    openButton.addEventListener('click', () => { if (!dialog.open) dialog.showModal(); });
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => openButton.focus());
  }
  const artwork = document.querySelector('#artwork-dialog');
  const artworkButton = document.querySelector('#artwork-open');
  wireDialog(artwork, artworkButton, artwork.querySelector('.dialog-close'));
  const terminal = document.querySelector('#terminal-dialog');
  const terminalButton = document.querySelector('.terminal-open');
  const terminalInput = document.querySelector('#terminal-input');
  const output = document.querySelector('#terminal-output');
  wireDialog(terminal, terminalButton, terminal.querySelector('.terminal-close'));
  terminalButton.hidden = false;
  terminalButton.addEventListener('click', () => terminalInput.focus());
  const history = [];
  let historyIndex = 0;
  function print(text, command = false, link) {
    const line = document.createElement('p');
    if (command) line.className = 'terminal-command';
    line.textContent = text;
    if (link) {
      const anchor = document.createElement('a');
      anchor.textContent = link.label;
      anchor.href = link.href;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      line.append(document.createTextNode('\n'), anchor);
    }
    output.append(line);
    while (output.children.length > 100) output.firstElementChild.remove();
    output.scrollTop = output.scrollHeight;
  }
  function goToQuestions(id) {
    if (id && !selectTopic(id, true)) return false;
    terminal.close();
    document.querySelector('#questions').scrollIntoView({ behavior: root.dataset.motion === 'running' ? 'smooth' : 'auto', block: 'start' });
    if (id) topicButtons.find(button => button.dataset.topic === id).focus({ preventScroll: true });
    return true;
  }
  function runCommand(raw) {
    const text = raw.trim().slice(0, 160);
    if (!text) return;
    print('hkmj19 ~ ' + text, true);
    history.push(text);
    if (history.length > 40) history.shift();
    historyIndex = history.length;
    const [command, ...args] = text.toLowerCase().split(/\s+/);
    switch (command) {
      case 'help': print('about             The person behind the questions\nquestions         Open the curiosity map\ntopic <name>      Explore privacy, body, mathematics, ai,\n                  investigations, adversarial, human, or future\nportfolio         Research & professional work\ntools             Security & developer utilities\ntheme <name>      obsidian / paper / afterglow\nmotion            Pause or resume animation\nclear             Clear this terminal\nexit              Return to the page'); break;
      case 'about': print('Hemanth Kumar M J. A security engineer and independent researcher, still learning and following questions about security, privacy, identity, evidence, and trust.'); break;
      case 'questions': goToQuestions(); break;
      case 'topic': if (!goToQuestions(args[0])) print('Choose a topic: ' + Object.keys(topics).join(', ') + '.'); break;
      case 'portfolio': print('Explore my research, projects, and professional journey.', false, { label: 'Open portfolio', href: portfolio }); break;
      case 'tools': print('Working security and developer utilities.', false, { label: 'Open toolbox', href: 'https://projects.hemanthkumarmj.com/' }); break;
      case 'theme': print(setTheme(args[0]) ? 'Theme changed to ' + args[0] + '.' : 'Choose a theme: obsidian, paper, afterglow.'); break;
      case 'motion': if (preference.matches) print('Reduced motion is enabled in your device settings.'); else print(toggleMotion() ? 'Animation resumed.' : 'Animation paused.'); break;
      case 'clear': output.replaceChildren(); break;
      case 'exit': terminal.close(); break;
      default: print('Unknown command. Type help to see the available commands.');
    }
  }
  document.querySelector('#terminal-form').addEventListener('submit', event => {
    event.preventDefault();
    runCommand(terminalInput.value);
    terminalInput.value = '';
    if (terminal.open) terminalInput.focus();
  });
  terminalInput.addEventListener('keydown', event => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    historyIndex = event.key === 'ArrowUp' ? Math.max(0, historyIndex - 1) : Math.min(history.length, historyIndex + 1);
    terminalInput.value = history[historyIndex] || '';
  });
  print('Welcome, curious human.\nTry help, topic ai, or theme afterglow.');

  if ('IntersectionObserver' in window && root.dataset.motion === 'running') {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.08 });
    reveals.forEach(node => { node.classList.add('is-ready'); observer.observe(node); });
  }
  const progress = document.querySelector('.reading-progress');
  let scrollPending = false;
  function updateProgress() {
    const range = root.scrollHeight - window.innerHeight;
    const value = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
    progress.style.transform = 'scaleX(' + value + ')';
    scrollPending = false;
  }
  window.addEventListener('scroll', () => { if (!scrollPending) { scrollPending = true; requestAnimationFrame(updateProgress); } }, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
  const finePointer = window.matchMedia('(pointer: fine)');
  let pointerPending = false;
  artworkButton.addEventListener('pointermove', event => {
    if (!finePointer.matches || root.dataset.motion !== 'running' || pointerPending) return;
    pointerPending = true;
    requestAnimationFrame(() => {
      const rect = artworkButton.getBoundingClientRect();
      artworkButton.style.setProperty('--art-x', ((event.clientX - rect.left) / rect.width - .5) * 4 + 'px');
      artworkButton.style.setProperty('--art-y', ((event.clientY - rect.top) / rect.height - .5) * 4 + 'px');
      pointerPending = false;
    });
  });
  artworkButton.addEventListener('pointerleave', () => {
    artworkButton.style.setProperty('--art-x', '0px');
    artworkButton.style.setProperty('--art-y', '0px');
  });
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
