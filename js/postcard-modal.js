/* ============================================
   FEATURE: 엽서 상세 보기 모달
   ============================================ */

function openLetterModal(letter) {
  const modal = document.getElementById('postcard-detail-modal');
  const fromNick = document.getElementById('postcard-from-nickname');
  const badgeText = document.getElementById('postcard-persona-text');
  const badgeBox = document.getElementById('postcard-persona-badge');
  const letterTxt = document.getElementById('postcard-content-text');

  const meta = PERSONA_META[letter.persona];

  fromNick.textContent = letter.nickname;
  badgeText.innerHTML = `<i data-lucide="${meta.iconName}" class="w-3.5 h-3.5 inline-block mr-1"></i> ${meta.label}`;
  badgeBox.style.background = meta.bg;
  badgeBox.style.color = meta.ink;
  letterTxt.textContent = letter.text;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  lucide.createIcons();
}

function closeLetterModal() {
  const modal = document.getElementById('postcard-detail-modal');
  modal.classList.add('hidden');
  if (mailboxStage !== 'revealed') {
    document.body.style.overflow = '';
  }
}
