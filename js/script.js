document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderProfile();
  renderShortcuts();
  renderSkills();
  renderAchievements();
  loadGitHubData();
});

// 1. إدارة الوضع الليلي والنهاري
function initTheme() {
  const saved = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  const btn = document.getElementById("themeToggle");
  if (btn) {
    updateThemeBtn(btn, saved);
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      updateThemeBtn(btn, next);
    });
  }
}

function updateThemeBtn(btn, theme) {
  btn.textContent = theme === "dark" ? "☀️ الوضع النهاري" : "🌙 الوضع الليلي";
}

// 2. تعبئة البيانات الأساسية
function renderProfile() {
  setText("brandName", SITE_CONFIG.englishName);
  setText("heroName", SITE_CONFIG.fullName);
  setText("heroRole", SITE_CONFIG.roleTitle);
  setText("heroUni", SITE_CONFIG.university);
  setText("heroBio", SITE_CONFIG.bio);
  setText("footerYear", new Date().getFullYear());
  setText("footerName", SITE_CONFIG.fullName);

  const ghBtn = document.getElementById("heroGithubBtn");
  if (ghBtn && SITE_CONFIG.githubUsername !== "YOUR_GITHUB_USERNAME") {
    ghBtn.href = `https://github.com/${SITE_CONFIG.githubUsername}`;
  }
}

// 3. عرض الاختصارات السريعة للزوار
function renderShortcuts() {
  const container = document.getElementById("shortcutsGrid");
  if (!container) return;

  container.innerHTML = SITE_CONFIG.shortcuts.map(item => `
    <a href="${item.url}" class="shortcut-card" ${item.url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>
      <div class="shortcut-info">
        <h3>${item.title}</h3>
        <p>${item.subtitle}</p>
      </div>
      <span class="shortcut-badge ltr">${item.badge}</span>
    </a>
  `).join("");
}

// 4. عرض المهارات ولغات البرمجة
function renderSkills() {
  const container = document.getElementById("skillsGrid");
  if (!container) return;

  container.innerHTML = SITE_CONFIG.skills.map(group => `
    <div class="card">
      <h3 class="card-title">${group.category}</h3>
      ${group.items.map(skill => `
        <div class="skill-item">
          <div class="skill-head">
            <span class="skill-name ltr">${skill.name}</span>
            <span class="skill-tag ltr">${skill.tag}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${skill.level}%"></div>
          </div>
        </div>
      `).join("")}
    </div>
  `).join("");
}

// 5. عرض الإنجازات والتقدم
function renderAchievements() {
  const container = document.getElementById("achievementsList");
  if (!container) return;

  container.innerHTML = SITE_CONFIG.achievements.map(item => `
    <div class="timeline-item">
      <div>
        <div class="timeline-year ltr">${item.year}</div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
      <span class="status-tag">${item.status}</span>
    </div>
  `).join("");
}

// 6. جلب المستودعات والإحصائيات من GitHub API تلقائياً
let allRepos = [];

async function loadGitHubData() {
  const username = SITE_CONFIG.githubUsername;
  const statsContainer = document.getElementById("statsGrid");
  const ghEmbeds = document.getElementById("ghCardsRow");

  if (!username || username === "YOUR_GITHUB_USERNAME") {
    allRepos = SITE_CONFIG.fallbackRepos;
    renderStats({
      public_repos: allRepos.length,
      followers: "—",
      stars: allRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
      languages: "7+"
    });
    setupRepoFilters(allRepos);
    renderRepos(allRepos);
    return;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=30`)
    ]);

    if (!userRes.ok || !reposRes.ok) throw new Error("GitHub API Error");

    const userData = await userRes.json();
    const reposData = await reposRes.json();

    allRepos = reposData.filter(r => !r.fork);
    const totalStars = allRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
    const uniqueLangs = new Set(allRepos.map(r => r.language).filter(Boolean));

    renderStats({
      public_repos: userData.public_repos ?? allRepos.length,
      followers: userData.followers ?? 0,
      stars: totalStars,
      languages: uniqueLangs.size || "7+"
    });

    if (ghEmbeds) {
      ghEmbeds.innerHTML = `
        <div class="gh-card-frame">
          <img src="https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=tokyonight&hide_border=true&bg_color=00000000" alt="GitHub Stats" loading="lazy">
        </div>
        <div class="gh-card-frame">
          <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=tokyonight&hide_border=true&bg_color=00000000" alt="Top Languages" loading="lazy">
        </div>
      `;
    }

    setupRepoFilters(allRepos);
    renderRepos(allRepos.slice(0, SITE_CONFIG.maxReposToShow));
  } catch (err) {
    allRepos = SITE_CONFIG.fallbackRepos;
    renderStats({
      public_repos: allRepos.length,
      followers: "—",
      stars: allRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
      languages: "7+"
    });
    setupRepoFilters(allRepos);
    renderRepos(allRepos);
  }
}

function renderStats(stats) {
  const container = document.getElementById("statsGrid");
  if (!container) return;

  const cards = [
    { label: "المستودعات البرمجية", value: stats.public_repos },
    { label: "لغات البرمجة وقواعد البيانات", value: stats.languages },
    { label: "إجمالي النجوم (Stars)", value: stats.stars },
    { label: "المتابعون على GitHub", value: stats.followers }
  ];

  container.innerHTML = cards.map(c => `
    <div class="stat-box">
      <div class="stat-value ltr">${c.value}</div>
      <div class="stat-label">${c.label}</div>
    </div>
  `).join("");
}

function setupRepoFilters(repos) {
  const filterBar = document.getElementById("reposFilter");
  if (!filterBar) return;

  const langs = ["الكل", ...new Set(repos.map(r => r.language).filter(Boolean))];
  filterBar.innerHTML = langs.map((lang, idx) => `
    <button class="filter-btn ${idx === 0 ? "active" : ""}" data-lang="${lang}">${lang}</button>
  `).join("");

  filterBar.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      filterBar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const selected = btn.getAttribute("data-lang");
      const filtered = selected === "الكل"
        ? allRepos.slice(0, SITE_CONFIG.maxReposToShow)
        : allRepos.filter(r => r.language === selected);
      renderRepos(filtered);
    });
  });
}

function renderRepos(repos) {
  const container = document.getElementById("reposGrid");
  if (!container) return;

  container.innerHTML = repos.map(repo => `
    <a href="${repo.html_url}" target="_blank" rel="noopener" class="repo-card">
      <div>
        <div class="repo-top">
          <span class="repo-name ltr">${repo.name}</span>
          ${repo.language ? `<span class="repo-lang ltr">${repo.language}</span>` : ""}
        </div>
        <p class="repo-desc">${repo.description || "مشروع برمجي مفتوح المصدر."}</p>
      </div>
      <div class="repo-meta ltr">
        <span>★ ${repo.stargazers_count || 0}</span>
        <span>⑂ ${repo.forks_count || 0}</span>
        <span>↗ GitHub</span>
      </div>
    </a>
  `).join("");
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}
