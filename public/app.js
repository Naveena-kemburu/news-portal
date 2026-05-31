let app;

function router() {
  if (!app) app = document.getElementById('app');
  const path = window.location.pathname;
  const params = new URLSearchParams(window.location.search);
  
  if (path === '/articles' || path === '/') {
    renderArticlesPage();
  } else if (path.startsWith('/article/')) {
    const id = parseInt(path.split('/')[2]);
    renderArticleDetail(id);
  } else if (path === '/search') {
    const query = params.get('q') || '';
    renderSearchPage(query);
  } else {
    renderArticlesPage();
  }
}

function renderArticlesPage() {
  const cards = articles.map(a => `<div class="article-card" data-testid="article-card-${a.id}"><img src="${a.image}" alt="${a.title}" loading="lazy" width="400" height="200"><div class="article-card-content"><h2 data-testid="article-title-${a.id}">${a.title}</h2><p data-testid="article-excerpt-${a.id}">${a.excerpt}</p><a href="/article/${a.id}" data-testid="article-link-${a.id}">Read more</a></div></div>`).join('');
  
  app.innerHTML = `<div class="header"><div class="container"><h1>News Portal</h1></div></div><div class="container"><div class="search-bar"><input type="text" data-testid="search-input" placeholder="Search articles..." id="searchInput"><button data-testid="search-button" id="searchBtn">Search</button></div><div class="articles-grid" data-testid="articles-list">${cards}</div></div>`;
  
  document.getElementById('searchBtn').onclick = handleSearch;
  document.getElementById('searchInput').onkeypress = e => e.key === 'Enter' && handleSearch();
  
  document.querySelectorAll('a').forEach(link => {
    link.onclick = e => {
      e.preventDefault();
      history.pushState({}, '', link.href);
      router();
    };
  });
}

function renderArticleDetail(id) {
  const article = articles.find(a => a.id === id);
  
  if (!article) {
    app.innerHTML = '<div class="container"><h1>Article not found</h1></div>';
    return;
  }
  
  app.innerHTML = `<div class="header"><div class="container"><h1>News Portal</h1></div></div><div class="container"><a href="/articles" class="back-link" data-testid="back-to-articles">← Back to Articles</a><div class="article-detail"><img src="${article.image}" alt="${article.title}" data-testid="article-featured-image" width="800" height="400"><h1 data-testid="article-title">${article.title}</h1><div class="article-meta"><span data-testid="article-author">By ${article.author}</span><span data-testid="article-date">${article.date}</span></div><div class="article-content" data-testid="article-content">${article.content}</div></div></div>`;
  
  document.querySelectorAll('a').forEach(link => {
    link.onclick = e => {
      e.preventDefault();
      history.pushState({}, '', link.href);
      router();
    };
  });
}

function renderSearchPage(query) {
  const q = query.toLowerCase();
  const results = articles.filter(a => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || a.content.toLowerCase().includes(q));
  
  const cards = results.map(a => `<div class="article-card" data-testid="article-card-${a.id}"><img src="${a.image}" alt="${a.title}" loading="lazy" width="400" height="200"><div class="article-card-content"><h2 data-testid="article-title-${a.id}">${a.title}</h2><p data-testid="article-excerpt-${a.id}">${a.excerpt}</p><a href="/article/${a.id}" data-testid="article-link-${a.id}">Read more</a></div></div>`).join('');
  
  app.innerHTML = `<div class="header"><div class="container"><h1>News Portal</h1></div></div><div class="container"><a href="/articles" class="back-link">← Back to Articles</a><div class="search-results-header"><h2>Search Results</h2><div class="results-info"><p data-testid="search-query-display">Showing results for: "${query}"</p><p data-testid="results-count">${results.length} results found</p></div></div><div class="articles-grid" data-testid="search-results-list">${cards}</div></div>`;
  
  document.querySelectorAll('a').forEach(link => {
    link.onclick = e => {
      e.preventDefault();
      history.pushState({}, '', link.href);
      router();
    };
  });
}

function handleSearch() {
  const query = document.getElementById('searchInput').value;
  if (query.trim()) {
    history.pushState({}, '', `/search?q=${encodeURIComponent(query)}`);
    router();
  }
}

addEventListener('popstate', router);
addEventListener('DOMContentLoaded', router);
