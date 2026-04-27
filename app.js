const seedPortals = [
  {
    name: '鱼跃呼吸机远程管理',
    url: 'https://breath-web-cn.yuwell.com/breathcare-management-web/login?redirect=/workplace/overview',
    account: 'ruijinerlu',
    password: 'ruijinerlu2026',
  },
  {
    name: '瑞思迈呼吸机远程管理（AirView）',
    url: 'https://www.airviewresmed.cn/#/login',
    account: 'D-LHWT',
    password: '1234qwer',
  },
  {
    name: '赛呼康呼吸机远程管理',
    url: 'https://admin.ventilator.safekang.com/',
    account: 'rj-13918310887',
    password: '123456',
  },
  {
    name: '睡眠中心血氧监测远程管理',
    url: 'https://ringadmin.megahealth.cn/',
    account: 'SHJYYL',
    password: '123456',
  },
];

const keys = {
  users: 'sleep-center-users',
  session: 'sleep-center-session',
};

const state = {
  users: JSON.parse(localStorage.getItem(keys.users) || '[]'),
  currentUser: localStorage.getItem(keys.session) || null,
};

const authSection = document.querySelector('#authSection');
const dashboardSection = document.querySelector('#dashboardSection');
const portalGrid = document.querySelector('#portalGrid');
const logoutBtn = document.querySelector('#logoutBtn');

const loginForm = document.querySelector('#loginForm');
const registerForm = document.querySelector('#registerForm');

const tabs = document.querySelectorAll('.tab');

function saveUsers() {
  localStorage.setItem(keys.users, JSON.stringify(state.users));
}

function setSession(username) {
  if (username) {
    localStorage.setItem(keys.session, username);
  } else {
    localStorage.removeItem(keys.session);
  }
  state.currentUser = username;
  render();
}

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return String(h);
}

function masked(text) {
  return '•'.repeat(Math.max(text.length, 6));
}

function renderPortals() {
  portalGrid.innerHTML = '';
  const tpl = document.querySelector('#portalCardTemplate');

  seedPortals.forEach((item) => {
    const node = tpl.content.cloneNode(true);
    const card = node.querySelector('.portal-card');
    const pwdText = card.querySelector('.portal-password');
    const toggleBtn = card.querySelector('.togglePwd');
    const copyBtn = card.querySelector('.copyPwd');

    card.querySelector('.portal-name').textContent = item.name;

    const urlEl = card.querySelector('.portal-url');
    urlEl.href = item.url;
    urlEl.textContent = item.url;

    const goBtn = card.querySelector('.go-btn');
    goBtn.href = item.url;
    goBtn.textContent = '进入平台';

    card.querySelector('.portal-account').textContent = item.account;
    pwdText.textContent = masked(item.password);

    let showPwd = false;
    toggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showPwd = !showPwd;
      pwdText.textContent = showPwd ? item.password : masked(item.password);
      toggleBtn.textContent = showPwd ? '隐藏' : '显示';
    });

    copyBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      try {
        await navigator.clipboard.writeText(item.password);
        copyBtn.textContent = '已复制';
        setTimeout(() => {
          copyBtn.textContent = '复制';
        }, 1200);
      } catch {
        alert('复制失败，请手动复制。');
      }
    });

    portalGrid.appendChild(node);
  });
}

function render() {
  if (state.currentUser) {
    authSection.classList.add('hidden');
    dashboardSection.classList.remove('hidden');
    logoutBtn.classList.remove('hidden');
    renderPortals();
  } else {
    authSection.classList.remove('hidden');
    dashboardSection.classList.add('hidden');
    logoutBtn.classList.add('hidden');
  }
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');

    const target = tab.dataset.tab;
    loginForm.classList.toggle('active', target === 'login');
    registerForm.classList.toggle('active', target === 'register');
  });
});

registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.querySelector('#registerUsername').value.trim();
  const password = document.querySelector('#registerPassword').value;
  const confirm = document.querySelector('#registerPasswordConfirm').value;

  if (password !== confirm) {
    alert('两次输入的密码不一致。');
    return;
  }

  const exists = state.users.find((u) => u.username === username);
  if (exists) {
    alert('用户名已存在，请更换。');
    return;
  }

  state.users.push({ username, passwordHash: hash(password) });
  saveUsers();
  alert('账号申请成功，请返回登录。');
  registerForm.reset();
});

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.querySelector('#loginUsername').value.trim();
  const password = document.querySelector('#loginPassword').value;

  const user = state.users.find((u) => u.username === username);
  if (!user || user.passwordHash !== hash(password)) {
    alert('用户名或密码错误。');
    return;
  }

  setSession(username);
});

logoutBtn.addEventListener('click', () => setSession(null));

if (state.users.length === 0) {
  state.users.push({ username: 'admin', passwordHash: hash('Admin@2026') });
  saveUsers();
}

render();
