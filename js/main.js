// ========== 0. 필요한 요소 가져오기 ==========
const root = document.documentElement; // <html> 태그
const header = document.querySelector('.header');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('a[href^="#"]');
const themeToggle = document.querySelector('.theme-toggle');
const scrollTopBtn = document.querySelector('.scroll-top');
const revealSections = document.querySelectorAll('.reveal');
const form = document.querySelector('.contact-form');
const successMessage = document.querySelector('.success-message');
const projectList = document.querySelector('.project-list');

// 기준값 (바꾸면 README에도 적기!)
const SCROLL_TOP_POINT = 300; // 이만큼 내려가면 맨 위로 버튼 등장
const NAV_CHANGE_POINT = 60;  // 이만큼 내려가면 헤더 배경 등장
const REVEAL_THRESHOLD = 0.2; // 구역이 20% 보이면 나타남
const GITHUB_USER = 'Yooch2';

// ========== 1. 햄버거 메뉴 ==========
hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('active');
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

// ========== 2. 부드러운 스크롤 ==========
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault(); // 순간이동하는 기본 동작 막기
    const targetId = link.getAttribute('href'); // 예: '#about'
    const target = document.querySelector(targetId);
    target.scrollIntoView({ behavior: 'smooth' });
    navMenu.classList.remove('active'); // 모바일 메뉴 닫기
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', '메뉴 열기');
  });
});
