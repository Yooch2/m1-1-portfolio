// ========== 0. 필요한 요소 가져오기 ==========
const root = document.documentElement; // <html> 태그
const header = document.querySelector('.header');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const themeToggle = document.querySelector('.theme-toggle');
const scrollTopBtn = document.querySelector('.scroll-top');
const revealSections = document.querySelectorAll('.reveal');
const form = document.querySelector('.contact-form');
const successMessage = document.querySelector('.success-message');
const projectList = document.querySelector('.project-list');
const heroIntro = document.querySelector('.hero-intro');
const filterBar = document.querySelector('.filter-bar');

// 기준값 (바꾸면 README에도 적기!)
const SCROLL_TOP_POINT = 300; // 이만큼 내려가면 맨 위로 버튼 등장
const NAV_CHANGE_POINT = 60;  // 이만큼 내려가면 헤더 배경 등장
const REVEAL_THRESHOLD = 0.2; // 구역이 20% 보이면 나타남
const GITHUB_USER = 'Yooch2';
// Formspree 주소를 넣으면 폼이 실제로 전송된다. 비워 두면 전송 없이 성공 문구만 보여 준다.
// 발급: formspree.io 가입 → 새 폼 만들기 → 받은 주소를 그대로 붙여넣기
const FORM_ENDPOINT = 'https://formspree.io/f/xljnndyz';

// ========== 1. 햄버거 메뉴 ==========
const setMenu = (isOpen) => {
  navMenu.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
};
const closeMenu = () => setMenu(false);

hamburger.addEventListener('click', () => {
  setMenu(!navMenu.classList.contains('active'));
});

// ========== 2. 부드러운 스크롤 (이벤트 위임) ==========
// 링크마다 리스너를 달지 않고 document에 하나만 건다.
// 앵커 링크가 늘어도 이 코드는 그대로 두면 된다.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return; // 앵커 링크가 아니면 아무것도 하지 않는다

  event.preventDefault(); // 순간이동하는 기본 동작 막기
  const targetId = link.getAttribute('href'); // 예: '#about'
  const target = document.querySelector(targetId);
  if (!target) return;

  target.scrollIntoView({ behavior: 'smooth' });
  closeMenu(); // 모바일 메뉴 닫기
});

// ========== 3. 스크롤에 따라 바뀌는 것들 ==========
window.addEventListener('scroll', () => {
  const y = window.scrollY; // 지금 얼마나 내려왔는지(px)
  scrollTopBtn.classList.toggle('show', y > SCROLL_TOP_POINT);
  header.classList.toggle('scrolled', y > NAV_CHANGE_POINT);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========== 4. 다크 모드 ==========
// 저장된 선택이 있으면 그것을 쓰고, 없으면 운영체제 설정을 따른다.
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
const savedTheme = localStorage.getItem('theme');
let theme = savedTheme || (prefersDark.matches ? 'dark' : 'light'); // 상태

const renderTheme = () => {
  root.dataset.theme = theme; // <html data-theme="dark">
  themeToggle.textContent = theme === 'dark' ? '라이트 모드' : '다크 모드';
};

renderTheme(); // 처음 열었을 때 저장된 테마로 그리기

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark'; // (1) 상태 바꾸기
  localStorage.setItem('theme', theme);        // (2) 저장하기
  renderTheme();                               // (3) 화면 다시 그리기
});

// 직접 고른 적이 없는 사람만 운영체제 설정 변화를 따라간다.
// 한 번이라도 토글했다면 그 선택이 우선이다.
prefersDark.addEventListener('change', (event) => {
  if (localStorage.getItem('theme')) return;
  theme = event.matches ? 'dark' : 'light';
  renderTheme();
});

// ========== 5. Hero 타이핑 효과 ==========
// 원문은 HTML에 그대로 두고 JS가 지웠다가 다시 채운다.
// JS가 실행되지 않으면 문장이 처음부터 보이므로 내용이 사라지지 않는다.
const TYPING_SPEED = 45; // 한 글자당 밀리초

const startTyping = () => {
  const text = heroIntro.textContent;
  // 움직임을 줄여 달라고 설정한 사람에게는 효과 없이 바로 보여 준다
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  heroIntro.textContent = '';
  heroIntro.classList.add('typing');
  // 타이핑이 끝나기 전까지는 낭독기가 중간 상태를 읽지 않게 가려 둔다
  heroIntro.setAttribute('aria-hidden', 'true');

  let i = 0;
  const tick = () => {
    heroIntro.textContent = text.slice(0, i); // 상태(i) → 화면
    i += 1;
    if (i <= text.length) {
      setTimeout(tick, TYPING_SPEED);
    } else {
      heroIntro.classList.remove('typing');
      heroIntro.removeAttribute('aria-hidden'); // 다 찍히면 낭독기에 돌려준다
    }
  };
  tick();
};

startTyping();

// ========== 6. 스크롤 애니메이션 ==========
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target); // 한 번 나타나면 감시 끝
    }
  });
}, { threshold: REVEAL_THRESHOLD });

revealSections.forEach((section) => observer.observe(section));

// ========== 7. 폼 유효성 검사 ==========
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 칸마다 검사 규칙: 문제가 있으면 에러 문구, 없으면 빈 문자열
const rules = {
  name: (value) => (value.trim() === '' ? '이름을 입력해 주세요.' : ''),
  email: (value) => {
    if (value.trim() === '') return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(value)) return '이메일 형식이 맞지 않습니다. 예) hello@example.com';
    return '';
  },
  message: (value) => (value.trim() === '' ? '메시지를 입력해 주세요.' : ''),
};

const checkField = (input) => {
  const errorText = rules[input.name](input.value); // 상태 계산
  const group = input.closest('.form-group');
  group.querySelector('.error-message').textContent = errorText; // 화면 업데이트
  group.classList.toggle('invalid', errorText !== '');
  input.setAttribute('aria-invalid', errorText !== '' ? 'true' : 'false'); // 낭독기에 알림
  return errorText === ''; // 통과하면 true
};

// 입력할 때마다 그 칸만 다시 검사
form.addEventListener('input', (event) => {
  checkField(event.target);
  successMessage.textContent = '';
});

const submitButton = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (event) => {
  event.preventDefault(); // 새로고침 막기
  const { name, email, message } = form.elements;
  const results = [name, email, message].map(checkField);
  if (!results.every((ok) => ok)) return; // 하나라도 실패면 멈춤

  // 주소를 적어 두지 않았으면 전송하지 않고 성공 문구만 보여 준다
  if (!FORM_ENDPOINT) {
    successMessage.textContent = `${name.value}님, 메시지가 잘 전송되었습니다!`;
    form.reset();
    return;
  }

  // 보내는 동안 버튼을 잠가 같은 내용이 두 번 가지 않게 한다
  submitButton.disabled = true;
  submitButton.textContent = '보내는 중...';
  successMessage.textContent = '';

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: name.value,
        email: email.value,
        message: message.value,
      }),
    });
    if (!response.ok) throw new Error(`전송 실패: ${response.status}`);

    successMessage.classList.remove('failed');
    successMessage.textContent = `${name.value}님, 메시지가 잘 전송되었습니다!`;
    form.reset();
  } catch (error) {
    console.error(error);
    successMessage.classList.add('failed');
    successMessage.textContent = '메시지를 보내지 못했습니다. 잠시 후 다시 시도해 주세요.';
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = '보내기';
  }
});

// ========== 8. GitHub 프로젝트 불러오기 ==========
// 상태 전환 경로는 이 한 갈래뿐이다.
//   loading ─┬─ 응답 OK · 저장소 1개 이상 ─→ success
//            ├─ 응답 OK · 저장소 0개      ─→ empty
//            └─ 네트워크 실패 또는 !ok    ─→ error ─(다시 시도)─→ loading
// 상태를 바꾸는 길은 setProjectState() 하나이고, 그 함수가 곧바로 화면을 다시 그린다.
let projectState = { status: 'loading', repos: [], language: 'all' }; // 상태

const setProjectState = (newState) => {
  projectState = { ...projectState, ...newState }; // 상태 바꾸고
  renderProjects();                                // 화면 다시 그리기
};

const createCard = ({ name, description, language, html_url, stargazers_count }) => `
  <article class="card">
    <h3>${name}</h3>
    <p>${description ?? '아직 설명이 없습니다.'}</p>
    <div class="card-meta">
      <span class="card-lang">${language ?? '기타'}</span>
      <span class="card-stars">&#9733; ${stargazers_count}</span>
    </div>
    <a href="${html_url}" target="_blank" rel="noopener">GitHub에서 보기 &rarr;</a>
  </article>
`;

// 불러온 저장소에서 언어 목록을 뽑아 버튼을 만든다.
// 저장소가 바뀌면 버튼도 따라 바뀌므로 언어를 코드에 적어 두지 않는다.
const renderFilters = () => {
  const { status, repos, language } = projectState;
  if (status !== 'success') {
    filterBar.innerHTML = '';
    return;
  }
  const languages = [...new Set(repos.map((repo) => repo.language ?? '기타'))].sort();
  filterBar.innerHTML = ['all', ...languages]
    .map((lang) => `
      <button type="button" class="filter-btn${lang === language ? ' active' : ''}"
              data-lang="${lang}" aria-pressed="${lang === language}">
        ${lang === 'all' ? '전체' : lang}
      </button>`)
    .join('');
};

// 지금 필터에 맞는 저장소만 고른다
const getVisibleRepos = () => {
  const { repos, language } = projectState;
  if (language === 'all') return repos;
  return repos.filter((repo) => (repo.language ?? '기타') === language);
};

const renderProjects = () => {
  const { status } = projectState;
  const repos = getVisibleRepos();
  renderFilters();
  if (status === 'loading') {
    projectList.innerHTML = `
      <div class="status">
        <div class="spinner"></div>
        <p>프로젝트를 불러오는 중입니다...</p>
      </div>`;
  } else if (status === 'error') {
    projectList.innerHTML = `
      <div class="status">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button type="button" class="btn retry-btn">다시 시도</button>
      </div>`;
  } else if (status === 'empty') {
    projectList.innerHTML = `<p class="status">표시할 프로젝트가 없습니다.</p>`;
  } else {
    projectList.innerHTML = repos.map(createCard).join('');
  }
};

const fetchProjects = async () => {
  setProjectState({ status: 'loading' }); // ① 먼저 로딩 화면
  try {
    // ② 요청 → ③ 상태 코드 확인 → ④ JSON 변환 → ⑤ 거르기 → ⑥ success 또는 empty
    //    ③에서 던진 에러와 네트워크 실패가 모두 아래 catch로 모인다
    const url = `https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=100`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`요청 실패: ${response.status}`);
    const data = await response.json();
    // 포크한 저장소와 보관 처리한 저장소는 뺀다
    const repos = data.filter((repo) => !repo.fork && !repo.archived);
    setProjectState({ status: repos.length === 0 ? 'empty' : 'success', repos });
  } catch (error) {
    console.error(error);
    setProjectState({ status: 'error' });
  }
};

// 다시 시도 버튼은 나중에 생기므로, 부모에 이벤트를 걸어 둔다
projectList.addEventListener('click', (event) => {
  if (event.target.classList.contains('retry-btn')) {
    fetchProjects();
  }
});

// 필터 버튼도 나중에 생기므로 부모에 위임한다.
// 클릭 → language 상태 변경 → 목록 다시 그리기 (네 번째 상태 흐름)
filterBar.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;
  setProjectState({ language: button.dataset.lang });
});

fetchProjects();
