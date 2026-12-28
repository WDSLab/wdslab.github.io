(() => {
  // 교수님 이력 세 묶음: HTML 은 늘 펼쳐 둔(open) 채로 두고, 좁은 화면(860px 이하)에서는 CSS 가 내용을 숨긴다 (members.css `.pi-cv-part:not([data-user-open])`).
  // 스크립트가 open 을 바꾸지 않으니 열 때·새로 고침 때 화면이 밀리지 않는다. 제목을 누르면 data-user-open 만 켜고 끈다 (넓은 화면은 제목을 못 누름 — CSS pointer-events)
  document.querySelectorAll('.pi-cv-part > summary').forEach((summary) => summary.addEventListener('click', (event) => {
    event.preventDefault();
    summary.parentElement.toggleAttribute('data-user-open');
  }));
})();

// 학생 전체 실적 창: 내용은 빌드 때 그려 둠(_includes/member-dialog.html). × 나 바깥 어두운 곳을 누르면 닫힘
(() => {
  document.querySelectorAll('.member-all').forEach((button) => button.addEventListener('click', () => {
    const dialog = document.getElementById(button.dataset.dialog);
    dialog.showModal();
    dialog.querySelector('.member-dialog-body').scrollTop = 0;
  }));
  document.querySelectorAll('.member-dialog').forEach((dialog) => dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
  }));
})();
