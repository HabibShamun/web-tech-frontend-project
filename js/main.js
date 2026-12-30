(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const params = () => new URLSearchParams(location.search);

  document.body.insertAdjacentHTML("afterbegin", ICON_SPRITE);

  $$("[data-block]").forEach(el => { el.innerHTML = FL[el.dataset.block](); });

  function toast(message) {
    let box = $("#toast");
    if (!box) {
      document.body.insertAdjacentHTML("beforeend", `<div class="toast-container position-fixed bottom-0 start-50 translate-middle-x p-3"><div id="toast" class="toast text-bg-dark border-0" role="status"><div class="toast-body text-center"></div></div></div>`);
      box = $("#toast");
    }
    $(".toast-body", box).textContent = message;
    bootstrap.Toast.getOrCreateInstance(box, { delay: 3000 }).show();
  }

  async function copyLink(message) {
    try {
      await navigator.clipboard.writeText(location.href);
      toast(message);
    } catch {
      toast("Copy the link from the address bar to share this page.");
    }
  }

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-favorite]");
    if (!button) return;
    const id = button.dataset.favorite;
    const on = Favorites.toggle(id);
    $$(`[data-favorite="${id}"]`).forEach(b => b.setAttribute("aria-pressed", on));
    document.dispatchEvent(new CustomEvent("favorites:change"));
  });

  document.addEventListener("submit", async event => {
    const form = event.target;
    if (!form.matches(".needs-check")) return;
    event.preventDefault();
    $(".form-note", form)?.remove();
    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      $(":invalid", form).focus();
      return;
    }
    const button = $("[type=submit]", form);
    let ok = true;
    if (SITE.formEndpoint) {
      button.disabled = true;
      try {
        const reply = await fetch(SITE.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        ok = reply.ok;
      } catch { ok = false; }
      button.disabled = false;
    }
    form.insertAdjacentHTML("beforeend", `<p class="form-note ${ok ? "" : "form-note-error"}" role="status"></p>`);
    $(".form-note", form).textContent = ok ? form.dataset.success : "Sorry, that did not go through. Please try again.";
    if (ok) {
      form.reset();
      form.classList.remove("was-validated");
    }
  });

  function liveLinks(container, render) {
    container.addEventListener("click", event => {
      const link = event.target.closest("a[data-live]");
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
      try { history.pushState(null, "", link.href); } catch { return; }
      event.preventDefault();
      render();
      if (link.dataset.live === "scroll") $("#list").scrollIntoView();
    });
    addEventListener("popstate", render);
  }

  const pages = {
    home() {
      $("#categories").innerHTML = CATEGORIES.map(c => `<div class="col">${FL.category(c)}</div>`).join("");
      $("#homeRecipes").innerHTML = HOME_RECIPES.map(id => `<div class="col">${id === "AD" ? FL.ad() : FL.recipeCard(FL.recipe(id))}</div>`).join("");
      $("#homeMore").innerHTML = HOME_MORE.map(id => `<div class="col">${FL.recipeCard(FL.recipe(id), "small")}</div>`).join("");
      $("#instagram").innerHTML = INSTAGRAM_POSTS.map(p => `<div class="col">${FL.instagram(p)}</div>`).join("");
      $("#instagramLink").href = SITE.social.instagram;
      slider($("#featured"));
    },

    recipes() {
      const names = ["All", ...CATEGORIES.map(c => c.name), "Favorites"];
      const render = () => {
        const wanted = params().get("category");
        const current = names.includes(wanted) ? wanted : "All";
        const list = RECIPES.map(r => FL.recipe(r.id)).filter(r =>
          current === "All" || (current === "Favorites" ? Favorites.has(r.id) : r.categories.includes(current)));
        $("#filters").innerHTML = names.map(n => `<li><a data-live class="filter${n === current ? " active" : ""}"${n === current ? ' aria-current="true"' : ""} href="recipes.html${n === "All" ? "" : "?category=" + n}">${n}</a></li>`).join("");
        $("#count").textContent = `${list.length} ${list.length === 1 ? "recipe" : "recipes"}`;
        $("#recipeGrid").innerHTML = list.length
          ? list.map(r => `<div class="col">${FL.recipeCard(r)}</div>`).join("")
          : `<p class="empty">${current === "Favorites" ? "No favorites yet. Tap the heart on a recipe to save it here." : "No recipes here yet."}</p>`;
      };
      render();
      liveLinks($("#filters"), render);
      document.addEventListener("favorites:change", () => {
        if (params().get("category") === "Favorites") render();
      });
    },

    recipe() {
      const r = FL.recipe(params().get("id") || "japanese-fried-rice");
      if (!r) return notFound("recipe", "recipes.html", "See all recipes");
      const heading = r.heading || r.title;
      document.title = `${heading} | ${SITE.name}`;
      $("#title").textContent = heading;
      $("#recipeMeta").innerHTML = `
        <li class="byline">${FL.avatar(r.author)}<div><strong>${FL.esc(r.author)}</strong><span>${FL.esc(r.date)}</span></div></li>
        <li>${FL.icon("timer")}<div><small>Prep time</small>${FL.esc(r.prep)}</div></li>
        <li>${FL.icon("timer")}<div><small>Cook time</small>${FL.esc(r.cook)}</div></li>
        <li>${FL.icon("fork")}${FL.esc(r.type)}</li>`;
      $("#recipePhoto").src = `img/food/${r.image}.webp`;
      $("#recipePhoto").alt = r.title;
      $("#nutrition").innerHTML = r.nutrition.map(([k, v]) => `<div><dt>${FL.esc(k)}</dt><dd>${FL.esc(v)}</dd></div>`).join("");
      $("#nutritionNote").textContent = r.nutritionNote;
      $("#intro").textContent = r.intro;

      let n = 0;
      const check = (label, cls = "") => {
        const id = `check${n++}`;
        return `<div class="check ${cls}"><input class="form-check-input" type="checkbox" id="${id}"><label for="${id}">${label}</label></div>`;
      };
      const paragraphs = list => (list || []).map(t => `<p>${FL.esc(t)}</p>`).join("");
      $("#ingredients").innerHTML = r.ingredients.map(group => `<h3>${FL.esc(group.title)}</h3>${group.items.map(i => check(FL.esc(i))).join("")}`).join("");
      $("#directions").innerHTML = r.directions.map((step, i) => `<li>
        ${check(`${i + 1}. ${FL.esc(step.title)}`, "check-step")}
        <div class="step-body">${paragraphs(step.text)}${step.image ? `<img src="img/food/${step.image}.webp" alt="" loading="lazy">` : ""}${paragraphs(step.after)}</div>
      </li>`).join("");
      rememberChecks(r.id);

      $("#sidebar").innerHTML = FL.sidebar("Other Recipe", OTHER_RECIPES.filter(id => id !== r.id).slice(0, 3));
      $("#recommended").innerHTML = FL.recommended("You may like these recipe too", r.id);

      $("#print").addEventListener("click", () => print());
      $("#share").addEventListener("click", () => {
        if (navigator.share) navigator.share({ title: heading, url: location.href }).catch(() => {});
        else copyLink("Link copied.");
      });
      video(r);
    },

    blog() {
      const PER_PAGE = 6;
      const asItem = (p, url, label) => ({ ...p, url, label });
      const render = () => {
        const query = (params().get("q") || "").trim();
        const all = [
          ...POSTS.map(p => asItem(FL.post(p.id), `post.html?id=${p.id}`)),
          ...(query ? RECIPES.map(r => asItem(FL.recipe(r.id), `recipe.html?id=${r.id}`, "Recipe")) : [])
        ];
        const words = query.toLowerCase().split(/\s+/).filter(Boolean);
        const found = all.filter(item => {
          const text = `${item.title} ${item.author} ${item.type || ""} ${(item.categories || []).join(" ")}`.toLowerCase();
          return words.every(w => text.includes(w));
        });
        const total = Math.max(1, Math.ceil(found.length / PER_PAGE));
        const page = Math.min(total, Math.max(1, parseInt(params().get("page"), 10) || 1));
        $("#search").value = query;
        $("#searchNote").hidden = !query;
        $("#searchNote span").textContent = `${found.length} ${found.length === 1 ? "result" : "results"} for “${query}”`;
        $("#posts").innerHTML = found.length
          ? found.slice((page - 1) * PER_PAGE, page * PER_PAGE).map(FL.listItem).join("")
          : `<p class="empty">Nothing matched. Try a shorter word, such as “chicken”.</p>`;
        $("#pages").innerHTML = total > 1 ? pagination(page, total, query) : "";
      };
      render();
      liveLinks($("#pages"), render);
      liveLinks($("#searchNote"), render);
      $("#searchForm").addEventListener("submit", event => {
        const q = $("#search").value.trim();
        try { history.pushState(null, "", q ? `blog.html?q=${encodeURIComponent(q)}` : "blog.html"); } catch { return; }
        event.preventDefault();
        render();
      });
      $("#sidebar").innerHTML = FL.sidebar("Tasty Recipes", TASTY_RECIPES);
    },

    post() {
      const p = FL.post(params().get("id") || "professional-chef");
      if (!p) return notFound("article", "blog.html", "See all articles");
      document.title = `${p.title} | ${SITE.name}`;
      $("#title").textContent = p.title;
      $("#postMeta").innerHTML = `${FL.avatar(p.author)}<strong>${FL.esc(p.author)}</strong><span>${FL.esc(p.date)}</span>`;
      $("#intro").textContent = p.intro;
      $("#postPhoto").src = `img/food/${p.image}.webp`;
      $("#postBody").innerHTML = p.body.map(b => b.quote
        ? `<blockquote>“${FL.esc(b.quote)}”</blockquote>`
        : `<section><h2>${FL.esc(b.heading)}</h2>${b.image ? `<img src="img/food/${b.image}.webp" alt="" loading="lazy">` : ""}<p>${FL.esc(b.text)}</p></section>`).join("");
      const url = encodeURIComponent(location.href);
      $("#shareFacebook").href = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
      $("#shareTwitter").href = `https://twitter.com/intent/tweet?url=${url}&text=${encodeURIComponent(p.title)}`;
      $("#shareInstagram").addEventListener("click", () => copyLink("Link copied. Paste it into Instagram."));
      $("#recommended").innerHTML = FL.recommended("Check out the delicious recipe");
    },

    contact() {
      $("#recommended").innerHTML = FL.recommended("Check out the delicious recipe");
    }
  };

  function notFound(what, url, label) {
    $("main").innerHTML = `<div class="container text-center section"><h1 class="display">We could not find that ${what}</h1><p class="my-4">It may have been moved or renamed.</p><a class="btn btn-primary" href="${url}">${label}</a></div>`;
  }

  function pagination(page, total, query) {
    const url = n => `blog.html?${new URLSearchParams({ ...(query && { q: query }), page: n })}`;
    const start = Math.max(1, Math.min(page - 2, total - 4));
    const end = Math.min(total, start + 4);
    let html = "";
    if (page > 1) html += `<li><a data-live="scroll" class="prev" href="${url(page - 1)}" aria-label="Previous page">${FL.icon("chevron")}</a></li>`;
    for (let n = start; n <= end; n++) {
      html += `<li><a data-live="scroll" href="${url(n)}" aria-label="Page ${n}"${n === page ? ' class="active" aria-current="page"' : ""}>${n}</a></li>`;
    }
    if (end < total) html += `<li><span>...</span></li>`;
    if (page < total) html += `<li><a data-live="scroll" href="${url(page + 1)}" aria-label="Next page">${FL.icon("chevron")}</a></li>`;
    return html;
  }

  function rememberChecks(id) {
    const key = `foodieland-checks-${id}`;
    const boxes = $$(".check input");
    try { (JSON.parse(localStorage.getItem(key)) || []).forEach(i => { if (boxes[i]) boxes[i].checked = true; }); } catch {}
    boxes.forEach(box => box.addEventListener("change", () => {
      try { localStorage.setItem(key, JSON.stringify(boxes.flatMap((b, i) => (b.checked ? [i] : [])))); } catch {}
    }));
  }

  function video(r) {
    const modal = $("#videoModal");
    const body = $(".modal-body", modal);
    modal.addEventListener("show.bs.modal", () => {
      if (!r.video) body.innerHTML = `<p class="empty">The video for this recipe is coming soon.</p>`;
      else if (/\.(mp4|webm)$/i.test(r.video)) body.innerHTML = `<video class="w-100" src="${FL.esc(r.video)}" controls autoplay></video>`;
      else body.innerHTML = `<div class="ratio ratio-16x9"><iframe src="${FL.esc(r.video)}" title="${FL.esc(r.title)}" allow="autoplay; fullscreen" allowfullscreen></iframe></div>`;
    });
    modal.addEventListener("hidden.bs.modal", () => { body.innerHTML = ""; });
  }

  function slider(root) {
    const track = $(".slides", root);
    track.innerHTML = FEATURED_SLIDES.map(id => FL.slide(FL.recipe(id))).join("");
    const slides = $$(".slide", track);
    const dots = $(".slider-dots", root);
    dots.innerHTML = slides.map((s, i) => `<button type="button" aria-label="Show slide ${i + 1}"></button>`).join("");
    let current = -1;

    const target = i => slides[i].offsetLeft - (track.clientWidth - slides[i].offsetWidth) / 2;
    const mark = i => {
      if (i === current) return;
      current = i;
      slides.forEach((s, n) => {
        s.classList.toggle("is-before", n < i);
        s.classList.toggle("is-after", n > i);
        s.inert = n !== i;
      });
      $$("button", dots).forEach((d, n) => d.setAttribute("aria-current", n === i));
    };
    const go = (i, behavior) => {
      const next = (i + slides.length) % slides.length;
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left: target(next), behavior: behavior || (calm ? "instant" : "smooth") });
    };
    const nearest = () => slides.reduce((best, s, i) => Math.abs(target(i) - track.scrollLeft) < Math.abs(target(best) - track.scrollLeft) ? i : best, 0);

    track.addEventListener("scroll", () => mark(nearest()), { passive: true });
    $(".slider-prev", root).addEventListener("click", () => go(current - 1));
    $(".slider-next", root).addEventListener("click", () => go(current + 1));
    $$("button", dots).forEach((d, i) => d.addEventListener("click", () => go(i)));
    root.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft") { event.preventDefault(); go(current - 1); }
      if (event.key === "ArrowRight") { event.preventDefault(); go(current + 1); }
    });
    new ResizeObserver(() => go(current, "instant")).observe(track);

    const middle = Math.floor(slides.length / 2);
    mark(middle);
    go(middle, "instant");
  }

  pages[document.body.dataset.page]?.();
})();
