import { PostItem, UserProfile } from '../types/facebook';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function downloadStandaloneFacebookHtml(currentUser: UserProfile, posts: PostItem[]): void {
  const initialPostsJson = JSON.stringify(
    posts.map((p) => ({
      id: p.id,
      authorName: p.authorName,
      authorInitials: p.authorInitials,
      authorBg: p.authorBg,
      timestamp: p.timestamp,
      audience: p.audience,
      content: p.content,
      backgroundStyle: p.backgroundStyle || '',
      likes: Object.values(p.reactions).reduce((a, b) => a + (b || 0), 0),
      liked: Boolean(p.myReaction),
      comments: p.comments.map((c) => ({
        authorName: c.authorName,
        authorInitials: c.authorInitials,
        authorBg: c.authorBg,
        text: c.text,
        timestamp: c.timestamp,
      })),
      shares: p.shares,
    }))
  );

  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mybook — Standalone HTML</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #faf7f8;
      --surface: #ffffff;
      --surface-alt: #f4ecef;
      --text: #1c1619;
      --muted: #6e5e66;
      --border: #efe6ea;
      --blue: #a8245b;
      --shadow: 0 2px 12px rgba(28, 22, 25, 0.04);
    }
    html.dark {
      --bg: #141114;
      --surface: #1d191d;
      --surface-alt: #2b2329;
      --text: #f5eff2;
      --muted: #b3a4ac;
      --border: #30282e;
      --blue: #f4a6c8;
      --shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.45;
    }
    header {
      position: sticky; top: 0; z-index: 50;
      height: 56px;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 16px;
      box-shadow: var(--shadow);
    }
    .brand { display: flex; align-items: center; gap: 10px; }
    .fb-logo {
      width: 40px; height: 40px; border-radius: 50%;
      background: linear-gradient(135deg, #b8326a, #831843); color: #fff;
      display: flex; align-items: center; justify-content: center;
      font-family: 'Playfair Display', Georgia, serif; font-style: italic;
      font-weight: 700; font-size: 23px;
    }
    .search-box {
      height: 40px; width: 220px; border-radius: 999px;
      border: none; background: var(--surface-alt); color: var(--text);
      padding: 0 16px; font-size: 14px; outline: none;
    }
    .nav-tabs { display: flex; gap: 8px; }
    .nav-tab {
      height: 44px; padding: 0 22px; border: none; background: transparent;
      color: var(--muted); font-weight: 600; font-size: 14px; cursor: pointer;
      border-bottom: 3px solid transparent;
    }
    .nav-tab.active { color: var(--blue); border-bottom-color: var(--blue); }
    .btn-ghost {
      height: 36px; padding: 0 14px; border-radius: 999px; border: none;
      background: var(--surface-alt); color: var(--text); font-weight: 600;
      font-size: 13px; cursor: pointer;
    }
    .layout {
      max-width: 1280px; margin: 20px auto; padding: 0 16px;
      display: grid; grid-template-columns: 260px minmax(0, 640px) 260px;
      gap: 24px; justify-content: center;
    }
    @media (max-width: 1080px) { .layout { grid-template-columns: minmax(0, 640px); } .sidebar { display: none; } }
    .card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 12px; box-shadow: var(--shadow); margin-bottom: 16px;
    }
    .sidebar-item {
      display: flex; align-items: center; gap: 12px; padding: 10px 12px;
      border-radius: 10px; font-size: 15px; font-weight: 600; cursor: pointer;
    }
    .sidebar-item:hover { background: var(--surface-alt); }
    .avatar {
      width: 40px; height: 40px; border-radius: 50%; color: #fff;
      display: inline-flex; align-items: center; justify-content: center;
      font-weight: 700; font-size: 14px; flex-shrink: 0;
    }
    .stories { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 16px; }
    .story {
      height: 175px; border-radius: 12px; padding: 12px; color: #fff;
      display: flex; flex-direction: column; justify-content: space-between;
      font-weight: 600; font-size: 13px;
    }
    .composer { padding: 14px 16px; }
    .composer-row { display: flex; gap: 10px; align-items: center; }
    .composer input {
      flex: 1; height: 42px; border-radius: 999px; border: none;
      background: var(--surface-alt); color: var(--text); padding: 0 16px; font-size: 15px;
    }
    .composer-btn {
      height: 40px; padding: 0 18px; border-radius: 8px; border: none;
      background: #a8245b; color: #fff; font-weight: 600; cursor: pointer;
    }
    .post-head { display: flex; align-items: center; gap: 10px; padding: 14px 16px 8px; }
    .post-meta { font-size: 12px; color: var(--muted); }
    .post-body { padding: 6px 16px 14px; font-size: 15px; white-space: pre-line; }
    .post-banner {
      padding: 42px 24px; text-align: center; color: #fff; font-size: 20px; font-weight: 700;
    }
    .post-stats {
      padding: 8px 16px; display: flex; justify-content: space-between;
      font-size: 13px; color: var(--muted); border-top: 1px solid var(--border);
    }
    .post-actions {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px;
      padding: 4px 8px; border-top: 1px solid var(--border);
    }
    .action-btn {
      height: 38px; border: none; border-radius: 8px; background: transparent;
      color: var(--muted); font-weight: 600; font-size: 14px; cursor: pointer;
    }
    .action-btn:hover { background: var(--surface-alt); }
    .action-btn.liked { color: var(--blue); }
    .comments { padding: 10px 16px 14px; border-top: 1px solid var(--border); }
    .comment-bubble {
      background: var(--surface-alt); border-radius: 14px; padding: 8px 12px;
      margin-bottom: 8px; font-size: 14px;
    }
    .comment-form { display: flex; gap: 8px; margin-top: 8px; }
    .comment-form input {
      flex: 1; height: 36px; border-radius: 999px; border: none;
      background: var(--surface-alt); color: var(--text); padding: 0 14px; font-size: 13px;
    }
  </style>
</head>
<body>
  <header>
    <div class="brand">
      <div class="fb-logo">m</div>
      <strong style="font-family:'Playfair Display',Georgia,serif;font-size:21px;color:var(--blue);margin-right:4px;">Mybook</strong>
      <input id="searchInput" class="search-box" type="text" placeholder="Search Mybook" />
    </div>
    <nav class="nav-tabs">
      <button class="nav-tab active" type="button">Home</button>
      <button class="nav-tab" type="button">Friends</button>
      <button class="nav-tab" type="button">Watch</button>
      <button class="nav-tab" type="button">Marketplace</button>
    </nav>
    <button id="themeToggle" class="btn-ghost" type="button">Dark Mode</button>
  </header>

  <main class="layout">
    <aside class="sidebar">
      <div class="sidebar-item">
        <span class="avatar" style="background:${escapeHtml(currentUser.avatarBg)}">${escapeHtml(currentUser.initials)}</span>
        <span>${escapeHtml(currentUser.name)}</span>
      </div>
      <div class="sidebar-item">Friends</div>
      <div class="sidebar-item">Groups</div>
      <div class="sidebar-item">Marketplace</div>
      <div class="sidebar-item">Watch</div>
      <div class="sidebar-item">Saved</div>
    </aside>

    <section>
      <div class="card" style="padding:14px 18px;display:flex;align-items:center;gap:12px;background:linear-gradient(90deg,var(--surface),var(--surface-alt),var(--surface));">
        <span class="avatar" style="background:${escapeHtml(currentUser.avatarBg)}">${escapeHtml(currentUser.initials)}</span>
        <div>
          <div style="font-size:12px;color:var(--muted);">${escapeHtml(currentUser.name)} · Note</div>
          <div style="font-family:'Playfair Display',Georgia,serif;font-size:20px;font-weight:700;font-style:italic;color:var(--blue);">Hey Everyone 💖</div>
          <div style="display:inline-block;margin-top:5px;padding:4px 10px;border-radius:8px;background:rgba(168,36,91,0.10);border-left:3px solid var(--blue);font-family:'Playfair Display',Georgia,serif;font-size:14px;font-weight:700;font-style:italic;color:var(--blue);">✨ A little mystry a lot of personality 💫</div>
        </div>
      </div>

      <div class="stories">
        <div class="story" style="background:linear-gradient(150deg,#a8245b,#6b1339)">
          <span class="avatar" style="background:#0ea5e9">AM</span>
          <span>Ayesha Malik</span>
        </div>
        <div class="story" style="background:linear-gradient(150deg,#0f766e,#115e59)">
          <span class="avatar" style="background:#10b981">ZR</span>
          <span>Zain Raza</span>
        </div>
        <div class="story" style="background:linear-gradient(150deg,#4338ca,#312e81)">
          <span class="avatar" style="background:#6366f1">SS</span>
          <span>Sana Siddiqui</span>
        </div>
        <div class="story" style="background:linear-gradient(150deg,#9a3412,#7c2d12)">
          <span class="avatar" style="background:#14b8a6">OQ</span>
          <span>Omar Qureshi</span>
        </div>
      </div>

      <form id="postForm" class="card composer">
        <div class="composer-row">
          <span class="avatar" style="background:${escapeHtml(currentUser.avatarBg)}">${escapeHtml(currentUser.initials)}</span>
          <input id="postInput" type="text" placeholder="What's on your mind, ${escapeHtml(currentUser.name.split(' ')[0])}?" />
          <button class="composer-btn" type="submit">Post</button>
        </div>
      </form>

      <div id="feed"></div>
    </section>

    <aside class="sidebar">
      <h3 style="font-size:14px;color:var(--muted);margin-bottom:8px;padding:0 10px;">Contacts</h3>
      <div class="sidebar-item"><span class="avatar" style="background:#0ea5e9">AM</span><span>Ayesha Malik</span></div>
      <div class="sidebar-item"><span class="avatar" style="background:#10b981">ZR</span><span>Zain Raza</span></div>
      <div class="sidebar-item"><span class="avatar" style="background:#6366f1">SS</span><span>Sana Siddiqui</span></div>
      <div class="sidebar-item"><span class="avatar" style="background:#14b8a6">OQ</span><span>Omar Qureshi</span></div>
    </aside>
  </main>

  <script>
    const CURRENT_USER = ${JSON.stringify({
      name: currentUser.name,
      initials: currentUser.initials,
      bg: currentUser.avatarBg,
    })};
    let posts = ${initialPostsJson};
    let query = '';

    const feedEl = document.getElementById('feed');
    const postForm = document.getElementById('postForm');
    const postInput = document.getElementById('postInput');
    const searchInput = document.getElementById('searchInput');
    const themeToggle = document.getElementById('themeToggle');

    themeToggle.addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      themeToggle.textContent = document.documentElement.classList.contains('dark') ? 'Light Mode' : 'Dark Mode';
    });

    searchInput.addEventListener('input', (e) => {
      query = e.target.value.toLowerCase();
      renderFeed();
    });

    postForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = postInput.value.trim();
      if (!text) return;
      posts.unshift({
        id: 'p-' + Date.now(),
        authorName: CURRENT_USER.name,
        authorInitials: CURRENT_USER.initials,
        authorBg: CURRENT_USER.bg,
        timestamp: 'Just now',
        audience: 'Public',
        content: text,
        backgroundStyle: '',
        likes: 0,
        liked: false,
        comments: [],
        shares: 0
      });
      postInput.value = '';
      renderFeed();
    });

    function fmtCount(n) {
      if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
      if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
      return String(n);
    }

    function esc(s) {
      return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }

    function renderFeed() {
      const visible = posts.filter(p => !query || p.content.toLowerCase().includes(query) || p.authorName.toLowerCase().includes(query));
      feedEl.innerHTML = visible.map(p => \`
        <article class="card">
          <div class="post-head">
            <span class="avatar" style="background:\${esc(p.authorBg)}">\${esc(p.authorInitials)}</span>
            <div>
              <div style="font-weight:700;font-size:15px;">\${esc(p.authorName)}</div>
              <div class="post-meta">\${esc(p.timestamp)} · \${esc(p.audience)}</div>
            </div>
          </div>
          \${p.backgroundStyle
            ? \`<div class="post-banner" style="background:\${esc(p.backgroundStyle)}">\${esc(p.content)}</div>\`
            : \`<div class="post-body">\${esc(p.content)}</div>\`
          }
          <div class="post-stats">
            <span>\${fmtCount(p.likes)} reactions</span>
            <span>\${fmtCount(p.comments.length)} comments · \${fmtCount(p.shares)} shares</span>
          </div>
          <div class="post-actions">
            <button type="button" class="action-btn \${p.liked ? 'liked' : ''}" onclick="toggleLike('\${p.id}')">\${p.liked ? '👍 Liked' : 'Like'}</button>
            <button type="button" class="action-btn" onclick="focusComment('\${p.id}')">Comment</button>
            <button type="button" class="action-btn" onclick="sharePost('\${p.id}')">Share</button>
          </div>
          <div class="comments">
            <div style="max-height:300px;overflow-y:auto;">
              \${p.comments.map(c => \`<div class="comment-bubble"><strong>\${esc(c.authorName)}</strong>: \${esc(c.text)}</div>\`).join('')}
            </div>
            <button type="button" onclick="loadMoreComments('\${p.id}')" style="background:none;border:none;color:var(--blue);font-weight:600;font-size:12px;cursor:pointer;margin:4px 0;">Load more comments</button>
            <form class="comment-form" onsubmit="addComment(event, '\${p.id}')">
              <input id="c-\${p.id}" type="text" placeholder="Write a comment..." />
              <button type="submit" class="btn-ghost">Send</button>
            </form>
          </div>
        </article>
      \`).join('');
    }

    window.loadMoreComments = function(id) {
      const replies = [
        { authorName: 'Ayesha Malik', text: 'Love this post! So inspiring.' },
        { authorName: 'Zain Raza', text: '100% agreed, looks amazing!' },
        { authorName: 'Sana Siddiqui', text: 'Obsessed with this theme!' }
      ];
      posts = posts.map(p => p.id === id ? {
        ...p,
        comments: [...p.comments, ...replies.map(r => ({ authorName: r.authorName, text: r.text, timestamp: 'Just now' }))]
      } : p);
      renderFeed();
    };

    window.toggleLike = function(id) {
      posts = posts.map(p => p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p);
      renderFeed();
    };
    window.sharePost = function(id) {
      posts = posts.map(p => p.id === id ? { ...p, shares: p.shares + 1 } : p);
      renderFeed();
    };
    window.focusComment = function(id) {
      const el = document.getElementById('c-' + id);
      if (el) el.focus();
    };
    window.addComment = function(e, id) {
      e.preventDefault();
      const input = document.getElementById('c-' + id);
      const val = input ? input.value.trim() : '';
      if (!val) return;
      posts = posts.map(p => p.id === id ? {
        ...p,
        comments: [...p.comments, { authorName: CURRENT_USER.name, text: val, timestamp: 'Just now' }]
      } : p);
      renderFeed();
    };

    renderFeed();
  </script>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'mybook-duplicate.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
