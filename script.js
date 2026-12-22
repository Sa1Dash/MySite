const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.card');

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');

    const filter = chip.dataset.filter;
    cards.forEach((card) => {
      const match = filter === 'all' || card.dataset.cat === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

async function copyText(text, btn) {
  if (!btn) return;
  const prev = btn.textContent;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      document.execCommand('copy');
      document.body.removeChild(helper);
    }
    btn.textContent = 'Скопировано';
  } catch {
    btn.textContent = 'Не удалось скопировать';
  }
  setTimeout(() => {
    btn.textContent = prev;
  }, 1500);
}

const copyBtn = document.getElementById('copy-link');
if (copyBtn) {
  copyBtn.addEventListener('click', () => copyText(window.location.href, copyBtn));
}

const copyRefBtn = document.getElementById('copy-ref');
const refInput = document.getElementById('ref-input');
if (copyRefBtn && refInput) {
  copyRefBtn.addEventListener('click', () => copyText(refInput.value.trim(), copyRefBtn));
}
