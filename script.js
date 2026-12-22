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

const copyBtn = document.getElementById('copy-link');
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    const prev = copyBtn.textContent;
    copyBtn.textContent = 'Скопировано';
    setTimeout(() => { copyBtn.textContent = prev; }, 1500);
  } catch {
    copyBtn.textContent = 'Не удалось скопировать';
  }
});

const copyRefBtn = document.getElementById('copy-ref');
const refInput = document.getElementById('ref-input');

if (copyRefBtn && refInput) {
  copyRefBtn.addEventListener('click', async () => {
    const text = refInput.value.trim();
    const prev = copyRefBtn.textContent;
    try {
      await navigator.clipboard.writeText(text);
      copyRefBtn.textContent = 'Скопировано';
      setTimeout(() => {
        copyRefBtn.textContent = prev;
      }, 1500);
    } catch {
      refInput.select();
      document.execCommand('copy');
      copyRefBtn.textContent = 'Скопировано';
      setTimeout(() => {
        copyRefBtn.textContent = prev;
      }, 1500);
    }
  });
}
