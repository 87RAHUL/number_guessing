(function() {
  const $ = (id) => document.getElementById(id);

  const elGuess = $("guess");
  const elForm = $("game-form");
  const elMsg = $("message");
  const elAttempts = $("attempts");
  const elHint = $("hint");
  const elPrev = $("previous");
  const elReset = $("btn-reset");
  const elMin = $("min");
  const elMax = $("max");
  const elApply = $("apply-range");
  const minLabel = $("min-label");
  const maxLabel = $("max-label");

  let secret = 0;
  let attempts = 0;
  let min = 1, max = 100;

  function randInt(a, b) {
    return Math.floor(Math.random() * (b - a + 1)) + a;
  }

  function startNewRound(newMin = min, newMax = max) {
    min = Number(newMin);
    max = Number(newMax);
    if (isNaN(min) || isNaN(max) || min >= max) { min = 1; max = 100; }
    secret = randInt(min, max);
    attempts = 0;
    elAttempts.textContent = attempts;
    elHint.textContent = "–";
    elPrev.innerHTML = "";
    setMessage(`New number picked! Start guessing…`, "warn");
    elGuess.disabled = false;
    elGuess.value = "";
    elGuess.min = String(min);
    elGuess.max = String(max);
    elGuess.focus();
    minLabel.textContent = min;
    maxLabel.textContent = max;
  }

  function setMessage(text, type = "") {
    elMsg.className = `msg ${type}`.trim();
    elMsg.textContent = text;
  }

  function addPill(v) {
    const span = document.createElement('span');
    span.className = 'pill';
    span.textContent = v;
    elPrev.prepend(span);
  }

  elForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (elGuess.disabled) return;

    const val = Number(elGuess.value);
    if (!Number.isFinite(val)) {
      setMessage('Please enter a valid number.', 'err');
      return;
    }
    if (val < min || val > max) {
      setMessage(`Your guess must be between ${min} and ${max}.`, 'err');
      return;
    }

    attempts++;
    elAttempts.textContent = attempts;
    addPill(val);

    if (val === secret) {
      setMessage(`🎉 Correct! ${val} is the number.`, 'ok');
      elHint.textContent = 'Correct';
      elGuess.disabled = true;
      elGuess.blur();
    } else if (val < secret) {
      setMessage('Too low! Try a higher number.', 'warn');
      elHint.textContent = 'Higher ↑';
    } else {
      setMessage('Too high! Try a lower number.', 'warn');
      elHint.textContent = 'Lower ↓';
    }

    elGuess.value = '';
    elGuess.focus();
  });

  elReset.addEventListener('click', () => startNewRound());

  elApply.addEventListener('click', () => {
    startNewRound(elMin.value, elMax.value);
  });

  startNewRound();
})();