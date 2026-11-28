// 모바일 메뉴 열기/닫기
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', false);
  })
);

// 상담 신청 폼
// 지금은 서버가 없어서 화면에 안내 문구만 보여줍니다.
// 실제로 접수하려면 구글폼·네이버폼 링크로 연결하거나 Formspree 같은 서비스를 붙이세요.
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = e.target.name.value.trim();
  e.target.querySelector('.form__msg').textContent =
    `${name}님, 신청이 접수되었습니다. 곧 연락드리겠습니다!`;
  e.target.reset();
});
