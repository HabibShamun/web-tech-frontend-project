const FL = {
  esc(text) {
    return String(text).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  },

  icon(name, cls = "") {
    return `<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  },

  recipe(id) {
    const found = RECIPES.find(r => r.id === id);
    return found && { ...RECIPE_DEFAULTS, ...found };
  },

  post(id) {
    const found = POSTS.find(p => p.id === id);
    return found && { ...POST_DEFAULTS, ...found };
  },

  avatar(author) {
    const file = author.toLowerCase().replace(/ /g, "-");
    return author === "Andreas Paula"
      ? `<span class="avatar avatar-initials" aria-hidden="true">AP</span>`
      : `<img class="avatar" src="img/people/${file}.webp" alt="" width="50" height="50">`;
  },

  photo(image, top = 0.24, cls = "") {
    return `<div class="photo ${cls}"><img src="img/food/${image}-sm.webp" alt="" loading="lazy" style="top:${-top * 100}%"></div>`;
  },

  logo() {
    return `<a class="logo" href="index.html">Foodieland<span>.</span></a>`;
  },

  social(cls = "") {
    return `<ul class="social list-unstyled ${cls}">
      ${["facebook", "twitter", "instagram"].map(n => `<li><a href="${SITE.social[n]}" target="_blank" rel="noopener" aria-label="${SITE.name} on ${n[0].toUpperCase() + n.slice(1)}">${FL.icon(n)}</a></li>`).join("")}
    </ul>`;
  },

  navbar() {
    const here = document.body.dataset.nav;
    const links = [["Home", "index.html"], ["Recipes", "recipes.html"], ["Blog", "blog.html"], ["Contact", "contact.html"]];
    return `<nav class="navbar navbar-expand-lg" aria-label="Main">
      <div class="container">
        ${FL.logo()}
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Menu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav mx-auto">
            ${links.map(([label, url]) => `<li class="nav-item"><a class="nav-link${here === label ? " active" : ""}"${here === label ? ' aria-current="page"' : ""} href="${url}">${label}</a></li>`).join("")}
          </ul>
          ${FL.social()}
        </div>
      </div>
    </nav>`;
  },

  footer() {
    return `<div class="container">
      <div class="footer-top">
        <div>${FL.logo()}<p>${SITE.tagline}</p></div>
        <ul class="footer-links list-unstyled">
          <li><a href="recipes.html">Recipes</a></li><li><a href="blog.html">Blog</a></li><li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-bottom">
        <p>© ${new Date().getFullYear()} ${SITE.name}. Design by <a href="https://www.flowbase.co/" target="_blank" rel="noopener">Flowbase</a></p>
        ${FL.social()}
      </div>
    </div>`;
  },

  subscribe() {
    return `<section class="section container" aria-labelledby="subscribeTitle">
      <div class="subscribe">
        <img class="subscribe-toss" src="img/ui/salad-toss.webp" alt="" loading="lazy">
        <img class="subscribe-rucola" src="img/ui/rucola.webp" alt="" loading="lazy">
        <img class="subscribe-plate" src="img/ui/salad-plate.webp" alt="" loading="lazy">
        <div class="subscribe-body">
          <h2 id="subscribeTitle">Deliciousness to your inbox</h2>
          <p>${LOREM_SHORT}</p>
          <form class="needs-check" novalidate data-success="Thank you! You are on the list.">
            <div class="pill-form">
              <label class="visually-hidden" for="subscribeEmail">Email address</label>
              <input class="form-control" id="subscribeEmail" name="email" type="email" pattern="[^@\\s]+@[^@\\s]+\\.[^@\\s]+" placeholder="Your email address..." autocomplete="email" required>
              <button class="btn btn-primary" type="submit">Subscribe</button>
              <div class="invalid-feedback">Please enter a valid email address.</div>
            </div>
          </form>
        </div>
      </div>
    </section>`;
  },

  ad() {
    return `<aside class="ad" aria-label="Foodieland">
      <p class="ad-title">Don’t forget to eat healthy food</p>
      <img src="img/ui/ad-plate.webp" alt="" loading="lazy">
      <p class="ad-url">www.foodieland.com</p>
    </aside>`;
  },

  meta(r) {
    return `<ul class="meta list-unstyled"><li>${FL.icon("timer")}${FL.esc(r.time)}</li><li>${FL.icon("fork")}${FL.esc(r.type)}</li></ul>`;
  },

  heart(r) {
    const on = Favorites.has(r.id);
    return `<button class="heart" type="button" data-favorite="${r.id}" aria-pressed="${on}" aria-label="Save ${FL.esc(r.title)} to favorites">${FL.icon("heart")}</button>`;
  },

  recipeCard(r, size = "large") {
    return `<article class="recipe-card recipe-card-${size}">
      <div class="recipe-card-media">${FL.photo(r.image, r.top)}${FL.heart(r)}</div>
      <h3><a class="stretched-link" href="recipe.html?id=${r.id}">${FL.esc(r.title)}</a></h3>
      ${FL.meta(r)}
    </article>`;
  },

  miniRecipe(r) {
    return `<li class="mini">
      ${FL.photo(r.image, r.thumbTop)}
      <div><h3><a class="stretched-link" href="recipe.html?id=${r.id}">${FL.esc(r.title)}</a></h3><p>By ${FL.esc(r.author)}</p></div>
    </li>`;
  },

  sidebar(title, ids) {
    return `<h2 class="sidebar-title">${title}</h2>
      <ul class="list-unstyled mini-list">${ids.map(id => FL.miniRecipe(FL.recipe(id))).join("")}</ul>
      ${FL.ad()}`;
  },

  recommended(title, skip) {
    const cards = RECOMMENDED.filter(id => id !== skip).slice(0, 4);
    return `<section class="section container">
      <h2 class="h2-small text-center">${title}</h2>
      <div class="row row-cards row-cols-1 row-cols-sm-2 row-cols-lg-4">${cards.map(id => `<div class="col">${FL.recipeCard(FL.recipe(id), "small")}</div>`).join("")}</div>
    </section>`;
  },

  slide(r) {
    return `<article class="slide" aria-roledescription="slide" aria-label="${FL.esc(r.title)}">
      <div class="slide-text">
        <p class="hot"><img src="img/ui/hot.webp" alt="" width="24" height="24">Hot Recipes</p>
        <h2 class="display">${FL.esc(r.title)}</h2>
        <p class="slide-excerpt">${FL.esc(r.excerpt)}</p>
        <ul class="chips list-unstyled"><li>${FL.icon("timer")}${FL.esc(r.time)}</li><li>${FL.icon("fork")}${FL.esc(r.type)}</li></ul>
        <div class="slide-foot">
          <div class="byline">${FL.avatar(r.author)}<div><strong>${FL.esc(r.author)}</strong><span>${FL.esc(r.date)}</span></div></div>
          <a class="btn btn-primary" href="recipe.html?id=${r.id}">View Recipe ${FL.icon("play")}</a>
        </div>
      </div>
      <img class="slide-photo" src="img/food/${r.image}.webp" alt="">
      <div class="badge-ring" aria-hidden="true"><img src="img/ui/badge.svg" alt=""><img src="img/ui/thumb.webp" alt=""></div>
    </article>`;
  },

  category(c) {
    return `<a class="category" style="--tint:${c.color};--strength:${c.strength}" href="recipes.html?category=${encodeURIComponent(c.name)}">
      <span class="category-icon"><img src="img/ui/${c.icon}.webp" alt=""><img src="img/ui/${c.icon}.webp" alt=""></span>${FL.esc(c.name)}
    </a>`;
  },

  instagram(p) {
    return `<a class="ig" href="${SITE.social.instagram}" target="_blank" rel="noopener">
      <span class="ig-top"><span class="ig-logo">Foodieland<i>.</i></span><span><b>Foodieland. ${FL.icon("ig-verified")}</b>Tokyo, Japan</span>${FL.icon("ig-more")}</span>
      <span class="ig-photo"><img src="img/food/${p.image}-sm.webp" alt="" loading="lazy"><span>1/3</span></span>
      <span class="ig-bottom">
        <span class="ig-actions">${FL.icon("ig-like")}${FL.icon("ig-comment")}${FL.icon("ig-send")}<span class="ig-dots"><i></i><i></i><i></i></span>${FL.icon("ig-save")}</span>
        <span class="ig-likes"><img src="img/people/ig-liker.webp" alt="">Liked by <b>craig_love</b> and <b>44,686 others</b></span>
        <span class="ig-text"><b>Foodieland.</b> ${FL.esc(p.text)}</span>
        <span class="ig-date">September 19</span>
      </span>
    </a>`;
  },

  listItem(item) {
    return `<article class="post-row">
      ${FL.photo(item.image, 0.1)}
      <div>
        <h2><a class="stretched-link" href="${item.url}">${FL.esc(item.title)}</a>${item.label ? `<span class="tag">${item.label}</span>` : ""}</h2>
        <p>${FL.esc(item.excerpt)}</p>
        <div class="byline byline-row">${FL.avatar(item.author)}<strong>${FL.esc(item.author)}</strong><span>${FL.esc(item.date)}</span></div>
      </div>
    </article>`;
  }
};

const Favorites = {
  read() {
    try { return JSON.parse(localStorage.getItem("foodieland-favorites")) || []; } catch { return []; }
  },
  has(id) { return Favorites.read().includes(id); },
  toggle(id) {
    const list = Favorites.read();
    const next = list.includes(id) ? list.filter(x => x !== id) : [...list, id];
    try { localStorage.setItem("foodieland-favorites", JSON.stringify(next)); } catch {}
    return next.includes(id);
  }
};
