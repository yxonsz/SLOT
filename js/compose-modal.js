/* ============================================
   FEATURE: 선주민 편지 작성 (AI 필터 + 번역 시뮬레이션)
   ============================================ */

function openComposeModal() {
  const modal = document.getElementById('compose-modal');
  modal.classList.remove('hidden');
  document.getElementById('compose-form-state').classList.remove('hidden');
  document.getElementById('compose-success-state').classList.add('hidden');
  document.getElementById('compose-textarea').value = '';
  document.getElementById('compose-error-box').classList.add('hidden');
  document.getElementById('ai-stepper-box').classList.add('hidden');
  document.body.style.overflow = 'hidden';
}

function closeComposeModal() {
  const modal = document.getElementById('compose-modal');
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// 안전 단어 필터링 & 번역 프로세스 시뮬레이션
function submitNewLetter() {
  const text = document.getElementById('compose-textarea').value.trim();
  if (!text) return;

  const errorBox = document.getElementById('compose-error-box');
  const stepperBox = document.getElementById('ai-stepper-box');
  const stepperMsg = document.getElementById('ai-stepper-msg');
  const sendBtn = document.getElementById('send-letter-btn');

  errorBox.classList.add('hidden');
  stepperBox.classList.remove('hidden');
  sendBtn.disabled = true;

  const hasToxicWord = TOXIC_KEYWORDS.some(word => text.toLowerCase().includes(word));

  // 1단계: 유해성 검사 시뮬레이션
  stepperMsg.innerHTML = `<i data-lucide="refresh-cw" class="animate-spin text-[#1E3A5C] w-4 h-4 inline mr-1"></i> 1단계: AI 우체부가 편지에 악의적인 내용이나 혐오 표현이 없는지 검사하는 중...`;
  lucide.createIcons();

  setTimeout(() => {
    if (hasToxicWord) {
      stepperBox.classList.add('hidden');
      errorBox.classList.remove('hidden');
      sendBtn.disabled = false;
    } else {
      // 2단계: 번역 시뮬레이션
      stepperMsg.innerHTML = `<i data-lucide="refresh-cw" class="animate-spin text-[#E2572E] w-4 h-4 inline mr-1"></i> 2단계: 안전성 검사 통과! 이주민이 읽을 수 있는 언어로 자연스럽게 번역하는 중...`;
      stepperBox.className = "mt-4 p-4 rounded-xl bg-[#FFFBF3] border border-[#E4D9C2] flex items-center gap-3 animate-pulse";
      lucide.createIcons();

      setTimeout(() => {
        // 성공 상태 전환
        document.getElementById('compose-form-state').classList.add('hidden');
        document.getElementById('compose-success-state').classList.remove('hidden');
        sendBtn.disabled = false;

        // 시뮬레이션된 편지를 보관함(빨랫줄) 목록에 동적으로 추가
        const newLetter = {
          id: "a" + (ARCHIVE_LETTERS.length + 1),
          nickname: "망원동 따뜻한이웃",
          persona: ["empathetic", "practical", "shared"][Math.floor(Math.random() * 3)],
          text: text
        };
        ARCHIVE_LETTERS.unshift(newLetter);
        renderClothesline();

        setTimeout(() => {
          closeComposeModal();
        }, 1800);
      }, 1500);
    }
  }, 1500);
}
