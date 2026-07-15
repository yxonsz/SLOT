/* ============================================
   FEATURE: 몰입형 우편함 팝업 (흔들림 → 터짐 → 카드 공개)
   ============================================ */

function openMailboxPopup() {
  const popup = document.getElementById('mailbox-immersive-popup');
  popup.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  resetMailboxPopup();
}

function closeMailboxPopup() {
  const popup = document.getElementById('mailbox-immersive-popup');
  popup.classList.add('hidden');
  document.body.style.overflow = '';
  if (timerRef) clearTimeout(timerRef);
}

function resetMailboxPopup() {
  mailboxStage = "idle";
  const mailboxSvg = document.getElementById('mailbox-interactive-svg');
  mailboxSvg.className.baseVal = "mailbox-shake";
  mailboxSvg.style.display = 'block';

  document.getElementById('mailbox-hint-text').classList.remove('hidden');
  document.getElementById('mailbox-hint-text').innerText = "우편함을 탭해서 쏟아지는 마음을 확인해보세요";
  document.getElementById('mailbox-revealed-grid').classList.add('hidden');
  document.getElementById('mailbox-flying-envelopes').innerHTML = '';
  document.getElementById('mailbox-received-cards-field').innerHTML = '';
}

// 봉투 터짐 애니메이션 트리거
function triggerMailboxBurst() {
  if (mailboxStage !== "idle") return;
  mailboxStage = "bursting";

  const mailboxSvg = document.getElementById('mailbox-interactive-svg');
  mailboxSvg.className.baseVal = ""; // 흔들림 애니메이션 루프 해제

  const hintText = document.getElementById('mailbox-hint-text');
  hintText.innerText = "다정한 이웃들의 편지가 오고 있어요...";

  const envelopeContainer = document.getElementById('mailbox-flying-envelopes');
  envelopeContainer.innerHTML = '';

  // 터지는 봉투 SVG 애니메이션
  INCOMING_LETTERS.forEach((l, i) => {
    const offset = BURST_OFFSETS[i];
    const meta = PERSONA_META[l.persona];
    const svgElement = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svgElement.setAttribute("class", "plain-env");
    svgElement.setAttribute("style", `--dx: ${offset.dx}px; --dy: ${offset.dy}px; --rot: ${offset.rot}deg; --i: ${i};`);
    svgElement.setAttribute("width", "72");
    svgElement.setAttribute("height", "50");
    svgElement.setAttribute("viewBox", "0 0 72 50");

    svgElement.innerHTML = `
      <rect x="1" y="1" width="70" height="48" rx="5" fill="${meta.bg}" stroke="rgba(44,33,21,0.12)" />
      <path d="M4 6 L36 30 L68 6" fill="none" stroke="rgba(44,33,21,0.18)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    `;
    envelopeContainer.appendChild(svgElement);
  });

  // 3.2초 후 터짐 종료, 실제 인터랙티브 카드로 전환
  timerRef = setTimeout(() => {
    mailboxStage = "revealed";
    mailboxSvg.style.display = 'none';
    hintText.classList.add('hidden');
    document.getElementById('mailbox-revealed-grid').classList.remove('hidden');
    renderRevealedMailboxGrid();
  }, 3200);
}

// 우편함 팝업 내 터진 편지 카드 그리드 렌더링
function renderRevealedMailboxGrid() {
  const field = document.getElementById('mailbox-received-cards-field');
  field.innerHTML = '';

  INCOMING_LETTERS.forEach((l, i) => {
    const meta = PERSONA_META[l.persona];
    const cardBtn = document.createElement('button');
    cardBtn.className = "env-card";
    cardBtn.setAttribute("style", `--i: ${i}; --tilt: ${l.tilt}deg;`);
    cardBtn.onclick = () => openLetterModal(l);

    cardBtn.innerHTML = `
      <div class="env-back-plate" style="background: ${meta.bg}">
        <div class="env-triangle"></div>
      </div>

      <div class="env-paper-peek">
        <div class="airmail-stripe-mini"></div>
        <div class="peek-content">
          <span class="env-badge" style="color: ${meta.ink}; background: ${meta.bg}">
            <i data-lucide="${meta.iconName}" class="w-2.4 h-2.4"></i> ${meta.label}
          </span>
          <span class="env-nickname" style="color: ${meta.ink}">${l.nickname}</span>
          <div class="peek-lines">
            <span class="peek-line"></span>
            <span class="peek-line"></span>
          </div>
        </div>
      </div>

      <div class="env-pocket" style="background: ${meta.bg}">
        <svg viewBox="0 0 140 90" width="100%" height="100%" preserveAspectRatio="none" style="position: absolute; top: 0; left: 0">
          <path d="M0,0 L70,45 L140,0" fill="none" stroke="rgba(0,0,0,0.06)" stroke-width="1.5"/>
          <path d="M0,90 L70,45 L140,90" fill="none" stroke="rgba(0,0,0,0.04)" stroke-width="1.2"/>
        </svg>
      </div>
    `;
    field.appendChild(cardBtn);
  });
  lucide.createIcons();
}
