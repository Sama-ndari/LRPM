/* The prayer form: it writes the message and hands it to the visitor's mail app. */

const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SHORTEST_MESSAGE = 10;

/** What is missing in a request: the key of the sentence to show, by field. */
function findMistakes({ name, email, message, isAnonymous, wantsReply }) {
  const mistakes = {};
  if (!message) mistakes.message = 'messageMissing';
  else if (message.length < SHORTEST_MESSAGE) mistakes.message = 'messageShort';
  if (!isAnonymous && !name) mistakes.name = 'nameMissing';
  const isEmailNeeded = !isAnonymous || wantsReply;
  if (isEmailNeeded && !email) mistakes.email = 'emailMissing';
  else if (isEmailNeeded && !EMAIL_SHAPE.test(email)) mistakes.email = 'emailWrong';
  return mistakes;
}

/** The request as the prayer team reads it. */
function prayerText({ name, email, message, isAnonymous, wantsReply }, language) {
  const isEmailShared = email && (!isAnonymous || wantsReply);
  const signature = [
    isAnonymous
      ? sentence(language, 'prayerAnonymous')
      : sentence(language, 'prayerFrom', { name }),
    isEmailShared && sentence(language, 'prayerEmail', { email }),
    wantsReply && sentence(language, 'prayerReply'),
  ].filter(Boolean);
  return `${message}\n\n${signature.join('\n')}`;
}

/** Link that opens the visitor's mail app with a message ready to send. */
function mailLink(subject, body = '') {
  const lines = encodeURIComponent(body.replace(/\n/g, '\r\n'));
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${lines}`;
}

function readRequest(form) {
  const { name, email, message, isAnonymous, wantsReply } = form.elements;
  return {
    name: name.value.trim(),
    email: email.value.trim(),
    message: message.value.trim(),
    isAnonymous: isAnonymous.checked,
    wantsReply: wantsReply.checked,
  };
}

/** Writes each mistake under its field, or clears it. */
function showMistakes(form, mistakes, language) {
  for (const field of ['message', 'name', 'email']) {
    const note = document.getElementById(`${field}-error`);
    note.hidden = !mistakes[field];
    note.textContent = mistakes[field] ? sentence(language, mistakes[field]) : '';
    form.elements[field].setAttribute('aria-invalid', String(Boolean(mistakes[field])));
  }
}

/** Copies `text` and returns the sentence that tells how it went. */
async function copyText(text, language) {
  try {
    await navigator.clipboard.writeText(text);
    return sentence(language, 'copied');
  } catch {
    // The browser refused the clipboard: say it and give the address.
    return sentence(language, 'copyFailed', { email: SITE.email });
  }
}

/**
 * Makes the form work.
 * @param {() => string} getLanguage
 * @param {() => void} onEntrusted - Called when a request has been written
 * @returns {{ translate: () => void }}
 */
function setUpPrayer(getLanguage, onEntrusted) {
  const form = document.getElementById('prayer-form');
  const done = document.getElementById('prayer-done');
  const copyResult = document.getElementById('copy-result');
  let isChecked = false;

  const refresh = () => {
    const request = readRequest(form);
    document.getElementById('name-field').hidden = request.isAnonymous;
    document.getElementById('email-field').hidden = request.isAnonymous && !request.wantsReply;
    // Mistakes already shown disappear as soon as they are fixed.
    if (isChecked) showMistakes(form, findMistakes(request), getLanguage());
  };

  const translate = () => {
    refresh();
    copyResult.textContent = '';
    const text = prayerText(readRequest(form), getLanguage());
    document.getElementById('open-mail').href = mailLink(
      sentence(getLanguage(), 'prayerSubject'),
      text,
    );
  };

  /** The lamp goes up the mountain, then the mail app opens. */
  const entrust = async () => {
    const start = middleOf(document.getElementById('send-prayer').getBoundingClientRect());
    form.hidden = true;
    done.hidden = false;
    onEntrusted();
    document.getElementById('prayer-done-title').focus({ preventScroll: true });
    done.scrollIntoView({ block: 'nearest' });
    await flyLamp(start, done.querySelector('.lamp:last-child'));
    window.location.href = document.getElementById('open-mail').href;
  };

  form.addEventListener('input', refresh);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    isChecked = true;
    translate();
    const [firstMistake] = Object.keys(findMistakes(readRequest(form)));
    if (firstMistake) {
      form.elements[firstMistake].focus();
      return;
    }
    entrust();
  });

  document.getElementById('copy-prayer').addEventListener('click', async () => {
    const language = getLanguage();
    copyResult.textContent = await copyText(prayerText(readRequest(form), language), language);
  });

  document.getElementById('another-prayer').addEventListener('click', () => {
    form.reset();
    isChecked = false;
    showMistakes(form, {}, getLanguage());
    form.hidden = false;
    done.hidden = true;
    refresh();
  });

  refresh();
  return { translate };
}
