const I18N = {
  hy: {
    title: "Հայկ Նազարեթյան — Լուսանկարիչ | 10+ տարվա փորձ",
    brand: "Հայկ Նազարեթյան",
    nav_archive: "Աշխատանքներ",
    nav_contact: "Կապ",
    exp: "10+ տարվա փորձ",
    lead: "Լուսանկարչական արխիվ՝ կազմակերպված տարեթվերի և բաժինների սկզբունքով։",
    cta: "Դիտել գործերը",
    contact_note: "Կոնտակտային տվյալները կավելացվեն շուտով։",
    all_years: "Բոլոր տարիները",
    all_cats: "Բոլորը",
    cats: { weddings: "Հարսանիքներ", sports: "Սպորտ", portraits: "Դիմանկարներ", nature: "Բնություն" }
  },
  en: {
    title: "Hayk Nazaretyan — Photographer | 10+ Years Experience",
    brand: "Hayk Nazaretyan",
    nav_archive: "Works",
    nav_contact: "Contact",
    exp: "10+ Years Experience",
    lead: "Photography archive organized by year and category.",
    cta: "View Works",
    contact_note: "Contact details coming soon.",
    all_years: "All Years",
    all_cats: "All",
    cats: { weddings: "Weddings", sports: "Sports", portraits: "Portraits", nature: "Nature" }
  },
  ru: {
    title: "Айк Назаретян — Фотограф | Опыт более 10 лет",
    brand: "Айк Назаретян",
    nav_archive: "Работы",
    nav_contact: "Контакты",
    exp: "Опыт более 10 лет",
    lead: "Фотоархив, организованный по годам и направлениям.",
    cta: "Смотреть работы",
    contact_note: "Контакты будут добавлены позже.",
    all_years: "Все годы",
    all_cats: "Все",
    cats: { weddings: "Свадьбы", sports: "Спорт", portraits: "Портреты", nature: "Природа" }
  }
};

let state = { lang: "hy", year: "all", category: "all", items: [] };

function applyLang(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.title = dict.title;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll(".lang-switch button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  renderFilters();
  renderGallery();
}

function renderFilters() {
  const dict = I18N[state.lang];
  const years = [...new Set(state.items.map(i => i.year))].sort((a, b) => b.localeCompare(a));
  const yearSelect = document.getElementById("yearFilter");
  yearSelect.innerHTML = `<option value="all">${dict.all_years}</option>` +
    years.map(y => `<option value="${y}" ${y === state.year ? "selected" : ""}>${y}</option>`).join("");

  const cats = [...new Set(state.items.map(i => i.category))];
  const chips = document.getElementById("categoryChips");
  const allBtn = `<button type="button" data-cat="all" class="${state.category === "all" ? "active" : ""}">${dict.all_cats}</button>`;
  const catBtns = cats.map(c => `<button type="button" data-cat="${c}" class="${c === state.category ? "active" : ""}">${dict.cats[c] || c}</button>`).join("");
  chips.innerHTML = allBtn + catBtns;

  chips.querySelectorAll("button").forEach(btn => {
    btn.onclick = () => { state.category = btn.dataset.cat; renderFilters(); renderGallery(); };
  });
}

function renderGallery() {
  const dict = I18N[state.lang];
  const filtered = state.items.filter(i =>
    (state.year === "all" || i.year === state.year) &&
    (state.category === "all" || i.category === state.category)
  );
  const gallery = document.getElementById("gallery");
  gallery.innerHTML = filtered.map(item => `
    <article class="card" data-src="${item.src}" data-meta="${item.year} · ${dict.cats[item.category] || item.category}">
      <img src="${item.src}" alt="Hayk Nazaretyan ${dict.cats[item.category] || item.category} ${item.year}" loading="lazy" decoding="async" />
      <div class="card-meta"><span>${item.year}</span><span>${dict.cats[item.category] || item.category}</span></div>
    </article>
  `).join("");

  const dialog = document.getElementById("lightbox");
  gallery.querySelectorAll(".card").forEach(card => {
    card.onclick = () => {
      document.getElementById("lightboxImg").src = card.dataset.src;
      document.getElementById("lightboxMeta").textContent = card.dataset.meta;
      dialog.showModal();
    };
  });
}

document.querySelectorAll(".lang-switch button").forEach(b => b.onclick = () => applyLang(b.dataset.lang));
document.getElementById("yearFilter").onchange = e => { state.year = e.target.value; renderGallery(); };
document.getElementById("closeLightbox").onclick = () => document.getElementById("lightbox").close();

fetch("manifest.json")
  .then(r => r.json())
  .then(data => { state.items = data.items || []; applyLang("hy"); })
  .catch(() => applyLang("hy"));
