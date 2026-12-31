/* Simple practice quiz for the JSON question banks.
 * Runs from file:// by loading data.js (window.PREP_BANKS).
 */
(function () {
  'use strict';

  var banks = window.PREP_BANKS || {};
  var BANK_ORDER = ['english', 'code_reading', 'ai_literacy', 'situational', 'speaking'];
  var LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  var app = document.getElementById('app');
  var bankSelect = document.getElementById('bank');
  var meta = document.getElementById('meta');
  var state = null;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function toQuestion(raw) {
    if (raw.scenario) {
      return {
        id: raw.id,
        topic: 'situational',
        prompt: raw.scenario,
        options: raw.options,
        answer: raw.best,
        explanation:
          'Best choice: ' + raw.options[raw.best] + '\n' +
          'Worst choice: ' + raw.options[raw.worst] + '\n' +
          raw.reasoning,
      };
    }
    return {
      id: raw.id,
      topic: raw.topic || '',
      passage: raw.passage || '',
      prompt: raw.prompt,
      options: raw.options,
      answer: raw.answer,
      explanation: raw.explanation || '',
    };
  }

  function score() {
    return state.questions.filter(function (q) {
      return q.checked && q.given === q.answer;
    }).length;
  }

  function updateMeta() {
    if (!state || state.mode !== 'mcq') {
      meta.textContent = '';
      return;
    }
    var answered = state.questions.filter(function (q) { return q.given !== null; }).length;
    meta.textContent =
      'Question ' + (state.index + 1) + ' of ' + state.questions.length +
      ' · answered ' + answered + ' · correct ' + score();
  }

  function startBank(key) {
    var bank = banks[key];
    clear(app);
    if (!bank) return;
    if (bank.prompts) {
      state = { key: key, mode: 'speaking', prompts: bank.prompts };
      updateMeta();
      renderSpeaking();
      return;
    }
    state = {
      key: key,
      mode: 'mcq',
      index: 0,
      questions: bank.questions.map(function (raw) {
        var q = toQuestion(raw);
        q.given = null;
        q.checked = false;
        return q;
      }),
    };
    renderQuestion();
  }

  function renderQuestion() {
    updateMeta();
    clear(app);
    var q = state.questions[state.index];
    var total = state.questions.length;

    var card = el('section', 'card');
    var label = 'Q' + (state.index + 1) + ' · ' + q.id + (q.topic ? ' · ' + q.topic : '');
    card.appendChild(el('div', 'row', label));
    if (q.passage) card.appendChild(el('blockquote', 'passage', q.passage));
    card.appendChild(el('p', 'prompt', q.prompt));

    var options = el('div', 'options');
    q.options.forEach(function (text, i) {
      var cls = 'option';
      if (q.checked) {
        if (i === q.answer) cls += ' correct';
        if (i === q.given && q.given !== q.answer) cls += ' wrong';
      }
      var row = el('label', cls);
      var input = document.createElement('input');
      input.type = 'radio';
      input.name = 'quiz-option';
      input.value = String(i);
      input.checked = q.given === i;
      input.disabled = q.checked;
      input.addEventListener('change', function () {
        q.given = i;
        renderQuestion();
      });
      row.appendChild(input);
      row.appendChild(document.createTextNode(LETTERS[i] + '. ' + text));
      options.appendChild(row);
    });
    card.appendChild(options);

    if (q.checked) {
      var ok = q.given === q.answer;
      var fb = el('div', 'feedback ' + (ok ? 'ok' : 'bad'));
      var head = ok ? 'Correct.' : 'Not quite. Correct answer: ' + LETTERS[q.answer] + '.';
      fb.textContent = head + (q.explanation ? '\n' + q.explanation : '');
      card.appendChild(fb);
    } else {
      card.appendChild(el('p', 'hint', 'Choose one answer, then click Check answer.'));
    }

    var actions = el('div', 'actions');
    var prev = el('button', 'secondary', 'Previous');
    prev.type = 'button';
    prev.disabled = state.index === 0;
    prev.addEventListener('click', function () {
      state.index -= 1;
      renderQuestion();
    });
    actions.appendChild(prev);

    if (!q.checked) {
      var check = el('button', null, 'Check answer');
      check.type = 'button';
      check.disabled = q.given === null;
      check.addEventListener('click', function () {
        q.checked = true;
        renderQuestion();
      });
      actions.appendChild(check);
    } else if (state.index < total - 1) {
      var next = el('button', null, 'Next question');
      next.type = 'button';
      next.addEventListener('click', function () {
        state.index += 1;
        renderQuestion();
      });
      actions.appendChild(next);
    } else {
      var finish = el('button', null, 'See results');
      finish.type = 'button';
      finish.addEventListener('click', renderResults);
      actions.appendChild(finish);
    }

    card.appendChild(actions);
    app.appendChild(card);
  }

  function renderResults() {
    updateMeta();
    clear(app);
    var questions = state.questions;
    var correct = 0;
    var skipped = 0;
    var wrong = [];
    questions.forEach(function (q, i) {
      if (q.given === null) {
        skipped += 1;
        wrong.push('Q' + (i + 1) + ' (' + q.id + ') — not answered');
      } else if (q.given === q.answer) {
        correct += 1;
      } else {
        wrong.push('Q' + (i + 1) + ' (' + q.id + ') — you chose ' + LETTERS[q.given] + ', correct is ' + LETTERS[q.answer]);
      }
    });

    var card = el('section', 'card');
    card.appendChild(el('h3', null, 'Results — ' + banks[state.key].title));
    card.appendChild(el('div', 'score-big', correct + ' / ' + questions.length + ' correct (' + Math.round((100 * correct) / questions.length) + '%)'));
    if (skipped > 0) card.appendChild(el('p', 'hint', skipped + ' question(s) not answered and counted as wrong.'));
    if (wrong.length === 0) {
      card.appendChild(el('p', null, 'All correct. Try the timed runner for this section next.'));
    } else {
      card.appendChild(el('p', null, 'Review these:'));
      var list = el('ul', 'wrong-list');
      wrong.forEach(function (line) { list.appendChild(el('li', null, line)); });
      card.appendChild(list);
    }
    var actions = el('div', 'actions');
    var restart = el('button', null, 'Practice this bank again');
    restart.type = 'button';
    restart.addEventListener('click', function () { startBank(state.key); });
    actions.appendChild(restart);
    card.appendChild(actions);
    app.appendChild(card);
  }

  function renderSpeaking() {
    clear(app);
    app.appendChild(el('p', 'hint', 'Answer each prompt out loud. Start the timer, speak for the full time, then check your answer against the tip.'));
    state.prompts.forEach(function (p) {
      var card = el('section', 'card');
      card.appendChild(el('h3', null, p.id.toUpperCase() + ' — ' + p.seconds + ' seconds'));
      card.appendChild(el('p', 'prompt', p.prompt));
      card.appendChild(el('p', 'hint', 'Tip: ' + p.tip));

      var left = p.seconds;
      var timerId = null;
      var time = el('span', 'timer', left + 's');
      var btn = el('button', null, 'Start timer');
      btn.type = 'button';

      btn.addEventListener('click', function () {
        if (timerId) {
          window.clearInterval(timerId);
          timerId = null;
          left = p.seconds;
          time.textContent = left + 's';
          btn.textContent = 'Start timer';
          return;
        }
        if (left <= 0) left = p.seconds;
        time.textContent = left + 's';
        btn.textContent = 'Stop';
        timerId = window.setInterval(function () {
          left -= 1;
          if (left <= 0) {
            left = 0;
            window.clearInterval(timerId);
            timerId = null;
            time.textContent = 'Time is up';
            btn.textContent = 'Restart timer';
            return;
          }
          time.textContent = left + 's';
        }, 1000);
      });

      var actions = el('div', 'actions');
      actions.appendChild(time);
      actions.appendChild(btn);
      card.appendChild(actions);
      app.appendChild(card);
    });
  }

  function init() {
    BANK_ORDER.forEach(function (key) {
      var bank = banks[key];
      if (!bank) return;
      var opt = document.createElement('option');
      opt.value = key;
      if (bank.questions) {
        opt.textContent = bank.title + ' (' + bank.questions.length + ' questions)';
      } else {
        opt.textContent = bank.title + ' (' + bank.prompts.length + ' prompts)';
      }
      bankSelect.appendChild(opt);
    });
    bankSelect.addEventListener('change', function () {
      startBank(bankSelect.value);
    });
    if (bankSelect.options.length === 0) {
      app.appendChild(el('p', null, 'data.js is missing or empty. Run: python3 build_data.py'));
      return;
    }
    startBank(bankSelect.value);
  }

  init();
})();
