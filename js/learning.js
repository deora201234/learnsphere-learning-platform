(() => {
  const catalogue = window.LEARNSPHERE_CATALOGUE;
  const panel = document.querySelector('#journey-panel');
  const progress = document.querySelector('#journey-progress');
  const stepNames = ['Curriculum', 'IGCSE course', 'Subject', 'Chapter', 'Lesson'];
  const saved = sessionStorage.getItem('learnsphere-path');
  const state = saved ? JSON.parse(saved) : { step: 0, curriculum: null, level: null, subject: null, chapter: null, lesson: null };
  let selectedAnswer = null;
  let answered = false;
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const persist = () => sessionStorage.setItem('learnsphere-path', JSON.stringify(state));
  const findById = (items, id) => items.find((item) => item.id === id);

  function renderProgress() {
    progress.innerHTML = stepNames.map((name, index) => {
      const current = index === state.step ? 'aria-current="step"' : '';
      const done = index < state.step ? 'is-done' : '';
      return `<button type="button" class="${done}" ${current} tabindex="-1">${String(index + 1).padStart(2, '0')} · ${name}</button>`;
    }).join('');
  }

  function setStep(step) {
    state.step = step;
    selectedAnswer = null;
    answered = false;
    persist();
    render();
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function card(item, meta, status = 'available') {
    const disabled = status !== 'available';
    return `<button class="choice-card" type="button" data-choice="${escapeHtml(item.id)}" ${disabled ? 'disabled' : ''}>
      <strong>${escapeHtml(item.icon ? `${item.icon}  ` : '')}${escapeHtml(item.name)}</strong>
      <span>${escapeHtml(item.detail || item.summary || '')}</span>
      <small class="availability">${escapeHtml(meta)}</small>
    </button>`;
  }

  function frame(title, description, body, back = true, actionLabel = '') {
    panel.innerHTML = `<div class="section-kicker">STEP ${String(state.step + 1).padStart(2, '0')} OF 05</div><h2>${title}</h2><p class="step-description">${description}</p>${body}
      <div class="journey-actions">${back ? '<button type="button" data-back>← Back</button>' : '<span></span>'}${actionLabel ? `<button type="button" class="continue-button" data-continue>${actionLabel} →</button>` : ''}</div>`;
    renderProgress();
  }

  function render() {
    panel.setAttribute('aria-busy', 'true');
    if (state.step === 0) {
      frame('Choose your curriculum', 'Start with the programme this learning path is built for.', `<div class="choice-grid">${card({ id: 'cambridge-igcse', name: 'Cambridge IGCSE', detail: 'Starter catalogue' }, 'Starter path')}</div>`, false, 'Continue');
    } else if (state.step === 1) {
      frame('Choose your course part', 'Choose IGCSE 1 or IGCSE 2 based on where you are in your course.', `<div class="choice-grid">${catalogue.levels.map((item) => card(item, item.detail)).join('')}</div>`);
    } else if (state.step === 2) {
      frame('Choose a subject', 'Biology has starter lessons today. Other subjects are listed so we can grow the catalogue honestly.', `<div class="choice-grid">${catalogue.subjects.map((item) => card(item, item.status === 'starter' ? 'Starter lessons available' : 'Planned · not available yet', item.status === 'starter' ? 'available' : 'planned')).join('')}</div>`);
    } else if (state.step === 3) {
      const chapters = catalogue.chapters.filter((item) => item.subjectId === state.subject);
      frame('Choose a chapter', `Pick a Biology chapter for ${escapeHtml(findById(catalogue.levels, state.level)?.name || 'your course stage')}.`, `<div class="choice-grid">${chapters.map((item) => card(item, '1 starter lesson')).join('')}</div>`);
    } else if (state.step === 4) {
      const lessons = catalogue.lessons.filter((item) => item.chapterId === state.chapter);
      frame('Choose a lesson', 'Short, focused lessons combine a spoken explanation, a visual and a quick check.', `<div class="choice-grid">${lessons.map((item) => card(item, `${item.duration} · starter lesson`)).join('')}</div>`);
    } else {
      renderLesson();
      renderProgress();
    }
    panel.setAttribute('aria-busy', 'false');
  }

  function renderLesson() {
    const lesson = findById(catalogue.lessons, state.lesson);
    const isTransport = lesson?.id === 'water-through-plants';
    const title = lesson?.name || 'Starter lesson';
    const script = isTransport
      ? 'Water enters a plant through root hair cells. It moves up the xylem vessels in the stem and reaches the leaves. Water evaporates from leaf surfaces and diffuses out through tiny pores called stomata. This loss of water from a plant is called transpiration. As water leaves the leaf, more water is drawn upward through the xylem.'
      : 'Cells contain structures that each have a role. The cell membrane controls what enters and leaves. The cytoplasm is where many chemical reactions happen. The nucleus contains genetic material and helps control the cell. In plant cells, a cell wall supports the cell, chloroplasts absorb light for photosynthesis, and a large vacuole contains cell sap.';
    const visual = isTransport
      ? `<svg viewBox="0 0 330 300" role="img" aria-labelledby="plant-title plant-desc"><title id="plant-title">Water path through a plant</title><desc id="plant-desc">Blue arrows move from the soil through roots and stem to the leaves, then upward into the air.</desc><rect x="0" y="224" width="330" height="76" rx="14" fill="#332d28"/><path d="M166 222V101" stroke="#74d5ad" stroke-width="12" stroke-linecap="round"/><path d="M165 147C124 124 106 91 115 69c31 3 52 24 57 51M168 124c37-28 68-29 84-13-11 27-39 41-79 43" fill="#367e62" stroke="#73d4a9" stroke-width="4"/><path d="M165 220c-24 10-26 28-38 43m40-42c9 13 13 27 12 43m-12-43c20 9 32 22 35 37" fill="none" stroke="#b78b65" stroke-width="6" stroke-linecap="round"/><path d="M165 211V105M165 105l-28 0m28 0 19 0" stroke="#81caff" stroke-width="5" stroke-linecap="round" stroke-dasharray="7 8"/><path d="M216 58V24m0 0-8 12m8-12 8 12" fill="none" stroke="#81caff" stroke-width="4" stroke-linecap="round"/><text x="18" y="28" fill="#cbd2e1" font-size="13">WATER VAPOUR</text><text x="20" y="199" fill="#cbd2e1" font-size="13">XYLEM</text><text x="20" y="274" fill="#cbd2e1" font-size="13">ROOTS</text></svg><figcaption>Follow the water: roots → xylem → leaves → air.</figcaption>`
      : `<svg viewBox="0 0 330 260" role="img" aria-labelledby="cell-title cell-desc"><title id="cell-title">Simplified plant cell</title><desc id="cell-desc">A plant cell diagram labels the cell wall, membrane, nucleus, chloroplasts and vacuole.</desc><rect x="38" y="30" width="250" height="195" rx="40" fill="#16392f" stroke="#78d7ac" stroke-width="8"/><rect x="52" y="44" width="222" height="167" rx="32" fill="#152838" stroke="#72a9c7" stroke-width="3"/><ellipse cx="164" cy="126" rx="58" ry="38" fill="#51437a"/><circle cx="106" cy="92" r="13" fill="#8bcf80"/><circle cx="223" cy="95" r="13" fill="#8bcf80"/><circle cx="100" cy="168" r="13" fill="#8bcf80"/><circle cx="225" cy="166" r="13" fill="#8bcf80"/><text x="128" y="131" fill="white" font-size="13">VACUOLE</text><text x="12" y="22" fill="#cbd2e1" font-size="12">CELL WALL + MEMBRANE</text><text x="130" y="236" fill="#cbd2e1" font-size="12">CHLOROPLASTS · NUCLEUS</text></svg><figcaption>A simplified diagram to connect structures to their roles.</figcaption>`;
    const question = isTransport ? 'Which tissue carries water upward from the roots?' : 'Which structure controls what enters and leaves a cell?';
    const options = isTransport ? ['Phloem', 'Xylem', 'Cell wall'] : ['Cell membrane', 'Chloroplast', 'Vacuole'];
    const correct = isTransport ? 1 : 0;
    panel.innerHTML = `<div class="section-kicker">BIOLOGY · ${escapeHtml(findById(catalogue.chapters, state.chapter)?.name || '')}</div><h2>${escapeHtml(title)}</h2><p class="step-description">${escapeHtml(lesson?.summary || '')}</p>
      <div class="audio-controls"><button class="lesson-button primary" type="button" data-speak>▶ Listen to explanation</button><button class="lesson-button" type="button" data-stop-speech>Stop audio</button><p>Uses your browser's speech voice. The written explanation is below.</p></div>
      <div class="lesson-layout"><article class="lesson-copy"><h3>Let's work through it</h3><p>${isTransport ? 'Plants need a steady route to move water from the soil to their leaves. Tiny root hair cells take in water. From there, water travels upward inside xylem vessels.' : 'A cell is a small system made of structures with different jobs. In a plant cell, a strong cell wall supports the outside, while the cell membrane controls what passes in and out.'}</p><div class="lesson-callout">${isTransport ? 'Remember the route: roots take in water, xylem carries it upward, and leaves lose water vapour.' : 'A useful memory link: the membrane is the cell’s selective boundary, while the wall gives extra support in plant cells.'}</div><h3>Full explanation</h3><p id="spoken-explanation">${escapeHtml(script)}</p><div class="lesson-check"><div class="section-kicker">QUICK CHECK · ONE QUESTION</div><h3>${escapeHtml(question)}</h3><div class="answer-list">${options.map((option, index) => `<button type="button" class="answer-option" data-answer="${index}" aria-pressed="false">${String.fromCharCode(65 + index)} · ${escapeHtml(option)}</button>`).join('')}</div><button type="button" class="lesson-button primary" data-check ${answered ? 'disabled' : ''}>Check my answer</button><p class="answer-feedback" aria-live="polite"></p></div></article><figure class="lesson-visual">${visual}</figure></div>
      <div class="journey-actions"><button type="button" data-back>← Back to lessons</button><button type="button" class="continue-button" data-restart>Choose another lesson ↻</button></div>`;
    panel.querySelector('[data-speak]').addEventListener('click', speak);
    panel.querySelector('[data-stop-speech]').addEventListener('click', stopSpeech);
    panel.querySelector('[data-restart]').addEventListener('click', () => { state.lesson = null; setStep(4); });
    panel.querySelector('[data-back]').addEventListener('click', () => setStep(4));
    panel.querySelectorAll('[data-answer]').forEach((button) => button.addEventListener('click', () => {
      if (answered) return;
      selectedAnswer = Number(button.dataset.answer);
      panel.querySelectorAll('[data-answer]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    }));
    panel.querySelector('[data-check]').addEventListener('click', () => {
      const feedback = panel.querySelector('.answer-feedback');
      if (selectedAnswer === null) { feedback.textContent = 'Choose an answer first, then check it.'; return; }
      answered = true;
      panel.querySelector('[data-check]').disabled = true;
      if (selectedAnswer === correct) {
        feedback.textContent = 'That is right. Can you explain why this structure fits the job?';
        feedback.classList.add('correct');
        const result = document.createElement('div');
        result.className = 'completion-panel';
        result.innerHTML = '<h3>Nice work — lesson check complete.</h3><p>This is a practice check, not a grade. Revisit the explanation any time.</p>';
        panel.querySelector('.lesson-check').append(result);
      } else {
        feedback.textContent = `Not quite. Review the explanation and try the question again. Hint: ${isTransport ? 'look for the vessel that transports water.' : 'look for the selectively permeable boundary.'}`;
        feedback.classList.add('incorrect');
        answered = false;
        panel.querySelector('[data-check]').disabled = false;
      }
    });
  }

  function speak() {
    if (!('speechSynthesis' in window)) { panel.querySelector('.answer-feedback').textContent = 'This browser does not provide speech playback. The full written explanation is available above.'; return; }
    stopSpeech();
    const utterance = new SpeechSynthesisUtterance(panel.querySelector('#spoken-explanation').textContent);
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  }
  function stopSpeech() { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); }

  panel.addEventListener('click', (event) => {
    const back = event.target.closest('[data-back]');
    const choice = event.target.closest('[data-choice]');
    const next = event.target.closest('[data-continue]');
    if (back) setStep(Math.max(0, state.step - 1));
    if (next && state.step === 0) { state.curriculum = 'cambridge-igcse'; setStep(1); }
    if (choice) {
      const id = choice.dataset.choice;
      if (state.step === 1) { state.level = id; setStep(2); }
      else if (state.step === 2) { state.subject = id; setStep(3); }
      else if (state.step === 3) { state.chapter = id; setStep(4); }
      else if (state.step === 4) { state.lesson = id; stopSpeech(); setStep(5); }
    }
  });

  render();
})();
