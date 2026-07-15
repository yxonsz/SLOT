/* ============================================
   STATE — 여러 기능이 함께 참조하는 전역 상태
   ============================================ */

let currentRole = "immigrant"; // 'immigrant' | 'native'
let mailboxStage = "idle";     // 'idle' | 'bursting' | 'revealed'
let timerRef = null;
