/* ============================================
   FEATURE: 이주민 / 선주민 뷰 전환
   ============================================ */

function setRole(role) {
  currentRole = role;
  const immigrantBtn = document.getElementById('sim-immigrant-btn');
  const nativeBtn = document.getElementById('sim-native-btn');
  const immigrantView = document.getElementById('immigrant-view');
  const nativeView = document.getElementById('native-view');
  const profileChip = document.getElementById('profile-chip');

  const activeClass = "text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all bg-[#1E3A5C] text-white shadow-sm";
  const inactiveClass = "text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all text-[#6B5C48] hover:bg-black/5";

  if (role === 'immigrant') {
    immigrantBtn.className = activeClass;
    nativeBtn.className = inactiveClass;
    immigrantView.classList.remove('hidden');
    nativeView.classList.add('hidden');
    profileChip.textContent = "망원동 · 망고스틴 (이주민)";
  } else {
    nativeBtn.className = activeClass;
    immigrantBtn.className = inactiveClass;
    nativeView.classList.remove('hidden');
    immigrantView.classList.add('hidden');
    profileChip.textContent = "망원동 · 이웃주민 (선주민)";
  }

  // 뷰 전환 시 열려있던 모든 팝업/모달 닫기
  closeMailboxPopup();
  closeComposeModal();
  closeLetterModal();
}
