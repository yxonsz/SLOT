/* ============================================
   FEATURE: 빨랫줄 보관함 렌더링
   ============================================ */

function renderClothesline() {
  const container = document.getElementById('clothesline-container');
  const countSpan = document.getElementById('archive-count');
  countSpan.textContent = ARCHIVE_LETTERS.length;
  container.innerHTML = '';

  // 보관 편지를 2개씩 묶어서 행(row) 구성
  const chunkSize = 2;
  const chunkedArchive = [];
  for (let i = 0; i < ARCHIVE_LETTERS.length; i += chunkSize) {
    chunkedArchive.push(ARCHIVE_LETTERS.slice(i, i + chunkSize));
  }

  chunkedArchive.forEach((rowLetters) => {
    const rowDiv = document.createElement('div');
    rowDiv.className = "clothesline-row-container";

    // 이중 처짐 곡선 SVG 구조
    rowDiv.innerHTML = `
      <svg class="rope-svg-row" viewBox="0 0 900 120" preserveAspectRatio="none">
        <defs>
          <linearGradient id="ropeGrad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stop-color="#8E714B" />
            <stop offset="0.5" stop-color="#D2B386" />
            <stop offset="1" stop-color="#8E714B" />
          </linearGradient>
        </defs>
        <path d="M 30,35 Q 240,110 450,35 Q 660,110 870,35" fill="none" stroke="url(#ropeGrad)" stroke-width="3.2" stroke-linecap="round" />
      </svg>
      <div class="rope-tape rope-tape-left"></div>
      <div class="rope-tape rope-tape-center"></div>
      <div class="rope-tape rope-tape-right"></div>
    `;

    // 항목 위치를 곡선의 처짐 지점(26.67%, 73.33%)에 정확히 매핑
    rowLetters.forEach((letter, index) => {
      const xPos = index === 0 ? "26.67%" : "73.33%";
      const ropeY = "72.5px";
      const meta = PERSONA_META[letter.persona];
      const tilt = index === 0 ? -3 : 3;

      const hangGroup = document.createElement('div');
      hangGroup.className = "hang-group";
      hangGroup.style.left = xPos;
      hangGroup.style.top = ropeY;
      hangGroup.style.transform = `translate(-50%, 0) rotate(${tilt}deg)`;

      hangGroup.innerHTML = `
        <!-- 나무 집게: 로프 위 z-index:25 고정 -->
        <div class="clothespin-wrapper">
          <svg width="22" height="38" viewBox="0 0 20 34" class="clothespin">
            <rect x="1" y="1" width="18" height="32" rx="4" fill="#E5C394" stroke="#B8925E" stroke-width="1.2" />
            <line x1="10" y1="10" x2="10" y2="32" stroke="#AC8551" stroke-width="1.2" />
            <circle cx="10" cy="11" r="2.2" fill="#7D7D7D" stroke="#5C5C5C" stroke-width="0.8" />
            <rect x="1.5" y="6" width="17" height="4" rx="1.5" fill="#9C9C9C" />
            <path d="M 1.5,16 L 18.5,16" stroke="#9C9C9C" stroke-width="1.5" />
          </svg>
        </div>

        <!-- 봉투: 호버 시에만 살짝 흔들리며 위로 이동 -->
        <button class="hang-envelope-card" onclick='openLetterModal(${JSON.stringify(letter).replace(/'/g, "\\'")})' aria-label="${letter.nickname}의 편지 열기">
          <div class="env-back-plate" style="background: ${meta.bg};">
            <div class="env-triangle"></div>
          </div>

          <div class="env-paper-peek">
            <div class="airmail-stripe-mini"></div>
            <div class="peek-content">
              <span class="env-badge" style="color: ${meta.ink}; background: ${meta.bg};">
                <i data-lucide="${meta.iconName}" class="w-2 h-2 flex-shrink-0"></i> ${meta.label}
              </span>
              <span class="env-nickname" style="color: ${meta.ink};">${letter.nickname}</span>
              <div class="peek-lines">
                <span class="peek-line"></span>
                <span class="peek-line"></span>
              </div>
            </div>
          </div>

          <div class="env-pocket" style="background: ${meta.bg};">
            <svg viewBox="0 0 140 90" width="100%" height="100%" preserveAspectRatio="none" style="position: absolute; top: 0; left: 0;">
              <path d="M0,0 L70,45 L140,0" fill="none" stroke="rgba(0,0,0,0.06)" stroke-width="1.5"/>
              <path d="M0,90 L70,45 L140,90" fill="none" stroke="rgba(0,0,0,0.04)" stroke-width="1.2"/>
            </svg>
          </div>
        </button>
      `;
      rowDiv.appendChild(hangGroup);
    });

    container.appendChild(rowDiv);
  });

  // 동적으로 렌더링된 노드에 대한 아이콘 재바인딩
  lucide.createIcons();
}
