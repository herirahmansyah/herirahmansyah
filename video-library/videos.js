/* ==========================================================================
   BANG HERI · VIDEO COLLECTION — videos.js
   Data video + logika galeri, pencarian, filter, URL ?v=, dan pemutar.
   ========================================================================== */

(function (global) {
  'use strict';

  const ASSET_BASE = '../';
  const SITE_TITLE = 'BANG HERI · VIDEO COLLECTION';
  const ALL_CATEGORIES = 'Semua';

  const VIDEOS = Object.freeze([
    {
      id: 'rekrut-kandidat-hemat-waktu',
      title: 'Rekrut Pintar — Rekrut Cerdas Tanpa Ribet',
      category: 'Rekrutmen',
      description: 'Rekrut Pintar membantu memberi skor kandidat dengan AI, menyortir pelamar yang paling relevan, dan menghemat waktu proses rekrutmen.',
      video: 'rekrut_pintar_rekrut_hemat_waktu.mp4',
      thumbnail: 'rekrut_pintar_rekrut_hemat_waktu.png'
    },
    {
      id: 'rekrut-kandidat-pintar',
      title: 'Rekrut Kandidat dengan Lebih Pintar',
      category: 'Rekrutmen',
      description: 'Perkenalan pendekatan rekrutmen yang lebih efisien.',
      video: 'rekrut_kandidat_pintar.mp4',
      thumbnail: 'ats-30-hari.png'
    },
    {
      id: 'rekrut-kandidat-tanpa-ribet',
      title: 'Rekrut Kandidat Tanpa Ribet',
      category: 'Rekrutmen',
      description: 'Cara menyederhanakan proses pencarian dan seleksi kandidat.',
      video: 'rekrut_kandidat_tanpa_ribet.mp4',
      thumbnail: 'hemat-3-jam-sehari.png'
    },
    {
      id: 'bang-heri-ai-agency',
      title: 'Bang Heri AI Agency',
      category: 'AI Agency',
      description: 'Perkenalan layanan dan solusi AI dari Bang Heri AI Agency.',
      video: 'bang_heri_ai_agency.mp4',
      thumbnail: null // fallback: frame awal video
    },
    {
      id: 'asisten-ai',
      title: 'Asisten AI untuk Kebutuhan Bisnis',
      category: 'AI',
      description: 'Pengenalan pemanfaatan asisten AI untuk membantu aktivitas bisnis.',
      video: 'iklan-asisten-AI.mp4',
      thumbnail: 'chatbot-24jam.png'
    },
    {
      id: 'ajak-umkm',
      title: 'Ajak UMKM Berkembang',
      category: 'UMKM',
      description: 'Konten ajakan dan pengenalan solusi untuk pelaku UMKM.',
      video: 'ajak-umkm.mp4',
      thumbnail: 'ajak-umkm.png'
    },
    {
      id: 'chatbot-umkm',
      title: 'Chatbot untuk UMKM',
      category: 'UMKM',
      description: 'Pengenalan chatbot sebagai solusi komunikasi dan layanan UMKM.',
      video: 'umkm_chatbot.mp4',
      thumbnail: 'umkm_chatbot.png'
    },
    {
      id: 'aroma-kasturi',
      title: 'Aroma Kasturi',
      category: 'Produk',
      description: 'Video promosi produk Aroma Kasturi.',
      video: 'aroma_kasturi.mp4',
      thumbnail: 'aroma_senang.jpg'
    },
    {
      id: 'bubuk-cabai',
      title: 'Bubuk Cabai',
      category: 'Produk',
      description: 'Video promosi produk bubuk cabai.',
      video: 'bubuk-cabai.mp4',
      thumbnail: 'bubuk-cabai-ai.png'
    },
    {
      id: 'temerodok-sakra',
      title: 'Temerodok — Jajanan Khas Sakra',
      category: 'Produk',
      description: 'Video promosi jajanan khas Sakra.',
      video: 'temerodok_jajanan_khas_sakra.mp4',
      thumbnail: 'temerodok_jajanan_khas_sakra.jpeg'
    },
    {
      id: 'cardigan',
      title: 'Cardigan — Al Mubarak Jaya Fashion',
      category: 'Produk',
      description: 'Video promosi cardigan hitam bermotif pita dari Al Mubarak Jaya Fashion.',
      video: 'Cardigan.mp4',
      thumbnail: 'cardigan.jpeg'
    },
    {
      id: 'tote-bag-kupu',
      title: 'Tote Bag Kupu',
      category: 'Produk',
      description: 'Video promosi tas Tote Bag Kupu dari Almubarak Jaya Fashion.',
      video: 'Tote-Bag-Kupu.mp4',
      thumbnail: 'totebag.jpeg'
    },
    {
      id: 'opak-opak',
      title: 'Opak-Opak Sripik Singkong',
      category: 'Produk',
      description: 'Video promosi Opak-Opak Sripik Singkong dari Jeger Buana Lombok yang tersedia di Bang Heri Store.',
      video: 'opak-opak.mp4',
      thumbnail: 'opak-opak-sripik-singkong.jpg'
    },
    {
      id: 'terasi-enak-khas-lombok',
      title: 'Terasi Enak Khas Lombok',
      category: 'Produk',
      description: 'Video promosi Terasi Enak Khas Lombok yang tersedia di Bang Heri Store.',
      video: 'terasi-enak-khas-lombok.mp4',
      thumbnail: 'terasi-enak-khas-lombok.jpeg'
    },
    {
      id: 'rekrut-pintar-bangheri',
      title: 'Rekrut Pintar — Versi Alternatif',
      category: 'Rekrutmen',
      description: 'Alternatif pendekatan rekrutmen menggunakan AI untuk memberi skor kandidat dan menyortir pelamar.',
      video: 'rekrutpintar_bangheri.mp4',
      thumbnail: 'rekrutpintar_bangheri.png'
    }
  ]);

  const ICONS = Object.freeze({
    play: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93"/><path d="M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07"/></svg>'
  });

  /* ---------- Helper murni (dapat diuji tanpa DOM) ---------- */

  function assetUrl(file) {
    return ASSET_BASE + encodeURI(file);
  }

  function normalizeText(value) {
    return String(value == null ? '' : value)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getCategories(videos) {
    const seen = [];
    (videos || VIDEOS).forEach((video) => {
      if (!seen.includes(video.category)) seen.push(video.category);
    });
    return seen;
  }

  function findVideoById(videos, id) {
    if (typeof id !== 'string') return null;
    return (videos || VIDEOS).find((video) => video.id === id) || null;
  }

  function filterVideos(videos, options) {
    const opts = options || {};
    const category = opts.category || ALL_CATEGORIES;
    const tokens = normalizeText(opts.query).split(' ').filter(Boolean);
    return (videos || VIDEOS).filter((video) => {
      if (category !== ALL_CATEGORIES && video.category !== category) return false;
      if (tokens.length === 0) return true;
      const title = normalizeText(video.title);
      return tokens.every((token) => title.includes(token));
    });
  }

  function parseVideoId(search) {
    const params = new URLSearchParams(search || '');
    const raw = params.get('v');
    if (raw == null) return null;
    const id = raw.trim();
    return id.length > 0 ? id : null;
  }

  function buildVideoUrl(baseHref, id) {
    const url = new URL(baseHref);
    url.searchParams.set('v', id);
    url.hash = '';
    return url.toString();
  }

  function buildGalleryUrl(baseHref) {
    const url = new URL(baseHref);
    url.searchParams.delete('v');
    url.hash = '';
    return url.toString();
  }

  function watchHref(id) {
    return '?v=' + encodeURIComponent(id);
  }

  /* ---------- Aplikasi (hanya di browser) ---------- */

  function init() {
    const els = {
      headerCount: document.getElementById('header-count'),
      statVideos: document.getElementById('stat-videos'),
      statCategories: document.getElementById('stat-categories'),
      filters: document.getElementById('category-filters'),
      searchInput: document.getElementById('search-input'),
      searchClear: document.getElementById('search-clear'),
      grid: document.getElementById('video-grid'),
      emptyState: document.getElementById('empty-state'),
      emptyText: document.getElementById('empty-text'),
      resetFilters: document.getElementById('reset-filters'),
      resultSummary: document.getElementById('result-summary'),
      notice: document.getElementById('url-notice'),
      noticeText: document.getElementById('url-notice-text'),
      noticeClear: document.getElementById('notice-clear'),
      dialog: document.getElementById('player-dialog'),
      playerTitle: document.getElementById('player-title'),
      playerCategory: document.getElementById('player-category'),
      playerDesc: document.getElementById('player-desc'),
      playerVideo: document.getElementById('player-video'),
      playerClose: document.getElementById('player-close'),
      copyLink: document.getElementById('copy-link'),
      copyLinkLabel: document.getElementById('copy-link-label'),
      copyStatus: document.getElementById('copy-status'),
      toast: document.getElementById('toast'),
      year: document.getElementById('year')
    };

    if (!els.grid || !els.dialog || !els.searchInput || !els.filters) return;

    const state = {
      query: '',
      category: ALL_CATEGORIES,
      currentId: null,
      trigger: null,
      skipCloseHistory: false,
      copyResetTimer: null,
      toastTimer: null
    };

    const categories = getCategories(VIDEOS);

    /* ----- Render ----- */

    function updateCounts() {
      if (els.headerCount) els.headerCount.textContent = VIDEOS.length + ' video';
      if (els.statVideos) els.statVideos.textContent = String(VIDEOS.length);
      if (els.statCategories) els.statCategories.textContent = String(categories.length);
      if (els.year) els.year.textContent = String(new Date().getFullYear());
    }

    function renderFilters() {
      const fragment = document.createDocumentFragment();
      [ALL_CATEGORIES].concat(categories).forEach((category) => {
        const count = category === ALL_CATEGORIES
          ? VIDEOS.length
          : VIDEOS.filter((video) => video.category === category).length;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'filter-btn';
        button.dataset.category = category;
        button.setAttribute('aria-pressed', category === state.category ? 'true' : 'false');
        button.setAttribute('aria-label', category + ', ' + count + ' video');

        const label = document.createElement('span');
        label.textContent = category;
        const badge = document.createElement('span');
        badge.className = 'filter-count';
        badge.setAttribute('aria-hidden', 'true');
        badge.textContent = String(count);

        button.append(label, badge);
        fragment.appendChild(button);
      });
      els.filters.replaceChildren(fragment);
    }

    function createCard(video, index) {
      const card = document.createElement('article');
      card.className = 'video-card';
      card.dataset.videoId = video.id;
      card.dataset.category = video.category;

      const media = document.createElement('div');
      media.className = 'card-media';

      if (video.thumbnail) {
        const img = document.createElement('img');
        img.src = assetUrl(video.thumbnail);
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.draggable = false;
        media.appendChild(img);
      } else {
        const fallback = document.createElement('video');
        fallback.className = 'card-fallback';
        fallback.src = assetUrl(video.video) + '#t=0.1';
        fallback.preload = 'metadata';
        fallback.muted = true;
        fallback.playsInline = true;
        fallback.tabIndex = -1;
        fallback.controls = false;
        fallback.setAttribute('muted', '');
        fallback.setAttribute('playsinline', '');
        fallback.setAttribute('aria-hidden', 'true');
        fallback.addEventListener('loadedmetadata', () => {
          try {
            const target = Math.min(0.2, (fallback.duration || 1) / 2);
            if (Number.isFinite(target) && target > 0) fallback.currentTime = target;
          } catch (_) {
            /* abaikan: beberapa browser membatasi seek sebelum cukup data */
          }
        }, { once: true });
        media.appendChild(fallback);
      }

      const pill = document.createElement('span');
      pill.className = 'pill';
      pill.dataset.category = video.category;
      pill.textContent = video.category;

      const number = document.createElement('span');
      number.className = 'card-index';
      number.setAttribute('aria-hidden', 'true');
      number.textContent = String(index + 1).padStart(2, '0');

      const play = document.createElement('span');
      play.className = 'play-chip';
      play.setAttribute('aria-hidden', 'true');
      play.innerHTML = ICONS.play;

      media.append(pill, number, play);

      const body = document.createElement('div');
      body.className = 'card-body';

      const heading = document.createElement('h3');
      heading.className = 'card-title';
      const link = document.createElement('a');
      link.className = 'card-link';
      link.href = watchHref(video.id);
      link.dataset.videoId = video.id;
      link.textContent = video.title;
      heading.appendChild(link);

      const desc = document.createElement('p');
      desc.className = 'card-desc';
      desc.textContent = video.description;

      const footer = document.createElement('div');
      footer.className = 'card-footer';

      const cta = document.createElement('span');
      cta.className = 'card-cta';
      cta.setAttribute('aria-hidden', 'true');
      cta.innerHTML = 'Tonton video' + ICONS.arrow;

      const copyButton = document.createElement('button');
      copyButton.type = 'button';
      copyButton.className = 'icon-btn card-copy';
      copyButton.dataset.copyId = video.id;
      copyButton.setAttribute('aria-label', 'Salin tautan video: ' + video.title);
      copyButton.title = 'Salin tautan';
      copyButton.innerHTML = ICONS.link;

      footer.append(cta, copyButton);
      body.append(heading, desc, footer);
      card.append(media, body);
      return card;
    }

    function renderCards() {
      const filtered = filterVideos(VIDEOS, { query: state.query, category: state.category });
      const fragment = document.createDocumentFragment();

      filtered.forEach((video) => {
        fragment.appendChild(createCard(video, VIDEOS.indexOf(video)));
      });

      els.grid.replaceChildren(fragment);
      els.grid.hidden = filtered.length === 0;
      if (els.emptyState) els.emptyState.hidden = filtered.length !== 0;
      if (els.resultSummary) {
        els.resultSummary.textContent = 'Menampilkan ' + filtered.length + ' dari ' + VIDEOS.length + ' video';
      }

      if (filtered.length === 0 && els.emptyText) {
        const query = state.query.trim();
        if (query) {
          const shown = query.length > 60 ? query.slice(0, 60) + '…' : query;
          els.emptyText.textContent = 'Tidak ada video yang cocok dengan pencarian "' + shown + '"' +
            (state.category !== ALL_CATEGORIES ? ' di kategori ' + state.category : '') + '.';
        } else {
          els.emptyText.textContent = 'Belum ada video pada kategori ' + state.category + '.';
        }
      }
    }

    /* ----- Pencarian & filter ----- */

    function syncSearchClear() {
      if (els.searchClear) els.searchClear.hidden = els.searchInput.value.length === 0;
    }

    function resetFilters(options) {
      const opts = options || {};
      state.query = '';
      state.category = ALL_CATEGORIES;
      els.searchInput.value = '';
      syncSearchClear();
      els.filters.querySelectorAll('button[data-category]').forEach((button) => {
        button.setAttribute('aria-pressed', button.dataset.category === ALL_CATEGORIES ? 'true' : 'false');
      });
      renderCards();
      if (opts.focus !== false) els.searchInput.focus();
    }

    /* ----- Pemutar & URL ----- */

    function safeHistory(method, data, url) {
      try {
        history[method](data, '', url);
      } catch (_) {
        /* URL tidak dapat diperbarui pada konteks ini (mis. file://) */
      }
    }

    function showInvalidNotice(id) {
      if (!els.notice || !els.noticeText) return;
      const shown = id.length > 80 ? id.slice(0, 80) + '…' : id;
      els.noticeText.textContent = 'Video dengan ID "' + shown + '" tidak ditemukan. Periksa kembali tautan atau pilih video dari galeri di bawah.';
      els.notice.hidden = false;
    }

    function clearInvalidNotice() {
      if (!els.notice) return;
      els.notice.hidden = true;
      if (els.noticeText) els.noticeText.textContent = '';
    }

    function resetCopyUi() {
      if (state.copyResetTimer) {
        clearTimeout(state.copyResetTimer);
        state.copyResetTimer = null;
      }
      if (els.copyLinkLabel) els.copyLinkLabel.textContent = 'Salin tautan';
      if (els.copyStatus) {
        els.copyStatus.textContent = '';
        delete els.copyStatus.dataset.state;
      }
    }

    function populatePlayer(video) {
      if (els.playerTitle) els.playerTitle.textContent = video.title;
      if (els.playerCategory) {
        els.playerCategory.textContent = video.category;
        els.playerCategory.dataset.category = video.category;
      }
      if (els.playerDesc) els.playerDesc.textContent = video.description;

      const videoEl = els.playerVideo;
      if (videoEl) {
        videoEl.pause();
        if (video.thumbnail) {
          videoEl.poster = assetUrl(video.thumbnail);
        } else {
          videoEl.removeAttribute('poster');
        }
        videoEl.src = assetUrl(video.video);
        videoEl.load();
      }

      resetCopyUi();
      document.title = video.title + ' — ' + SITE_TITLE;
    }

    function openVideo(video, options) {
      const opts = options || {};
      const historyMode = opts.historyMode || 'none';
      if (!video) return;

      clearInvalidNotice();
      state.currentId = video.id;
      if (opts.trigger instanceof HTMLElement) state.trigger = opts.trigger;
      populatePlayer(video);

      if (!els.dialog.open) {
        state.skipCloseHistory = false;
        if (typeof els.dialog.showModal === 'function') {
          els.dialog.showModal();
        } else {
          els.dialog.setAttribute('open', '');
        }
        document.documentElement.classList.add('modal-open');
        if (els.playerClose) els.playerClose.focus({ preventScroll: true });
      }

      if (historyMode === 'push') {
        safeHistory('pushState', { videoId: video.id }, buildVideoUrl(location.href, video.id));
      } else if (historyMode === 'replace') {
        safeHistory('replaceState', { videoId: video.id }, buildVideoUrl(location.href, video.id));
      }
    }

    function handleDialogClosed() {
      // Event "close" native bersifat asinkron: abaikan jika dialog sudah dibuka lagi.
      if (els.dialog.open) return;

      state.currentId = null;
      document.documentElement.classList.remove('modal-open');

      const videoEl = els.playerVideo;
      if (videoEl) {
        videoEl.pause();
        videoEl.removeAttribute('poster');
        videoEl.removeAttribute('src');
        videoEl.load();
      }

      resetCopyUi();
      document.title = SITE_TITLE;

      if (!state.skipCloseHistory) {
        safeHistory('replaceState', null, buildGalleryUrl(location.href));
      }
      state.skipCloseHistory = false;

      if (state.trigger && document.contains(state.trigger)) {
        const trigger = state.trigger;
        state.trigger = null;
        trigger.focus({ preventScroll: true });
      } else {
        state.trigger = null;
      }
    }

    function closePlayer() {
      if (!els.dialog.open) return;
      if (typeof els.dialog.close === 'function') {
        els.dialog.close();
      } else {
        els.dialog.removeAttribute('open');
        handleDialogClosed();
      }
    }

    function syncFromLocation() {
      const id = parseVideoId(location.search);
      if (!id) {
        clearInvalidNotice();
        return;
      }
      const video = findVideoById(VIDEOS, id);
      if (video) {
        clearInvalidNotice();
        openVideo(video, { historyMode: 'none' });
      } else {
        showInvalidNotice(id);
      }
    }

    /* ----- Salin tautan ----- */

    function showToast(message, ok) {
      if (!els.toast) return;
      els.toast.textContent = message;
      els.toast.dataset.state = ok ? 'success' : 'error';
      els.toast.classList.add('is-visible');
      if (state.toastTimer) clearTimeout(state.toastTimer);
      state.toastTimer = setTimeout(() => {
        els.toast.classList.remove('is-visible');
      }, 2600);
    }

    async function copyText(text) {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch (_) {
        /* lanjut ke fallback */
      }

      try {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '0';
        area.style.left = '-9999px';
        area.style.opacity = '0';
        const host = (els.dialog && els.dialog.open) ? els.dialog : document.body;
        host.appendChild(area);
        area.focus({ preventScroll: true });
        area.select();
        area.setSelectionRange(0, text.length);
        const ok = document.execCommand('copy');
        area.remove();
        return ok;
      } catch (_) {
        return false;
      }
    }

    async function copyVideoLink(video, source) {
      const url = buildVideoUrl(location.href, video.id);
      const ok = await copyText(url);

      if (source === 'dialog') {
        if (els.copyStatus) {
          els.copyStatus.textContent = ok
            ? 'Tautan berhasil disalin ke clipboard.'
            : 'Gagal menyalin otomatis. Salin manual: ' + url;
          els.copyStatus.dataset.state = ok ? 'success' : 'error';
        }
        if (els.copyLinkLabel) els.copyLinkLabel.textContent = ok ? 'Tersalin!' : 'Salin tautan';
        if (state.copyResetTimer) clearTimeout(state.copyResetTimer);
        if (ok) {
          state.copyResetTimer = setTimeout(() => {
            if (els.copyLinkLabel) els.copyLinkLabel.textContent = 'Salin tautan';
            if (els.copyStatus) {
              els.copyStatus.textContent = '';
              delete els.copyStatus.dataset.state;
            }
            state.copyResetTimer = null;
          }, 2400);
        }
      } else {
        showToast(
          ok ? 'Tautan disalin: ' + video.title : 'Gagal menyalin tautan. Coba lagi.',
          ok
        );
      }
    }

    /* ----- Event ----- */

    function bindEvents() {
      els.searchInput.addEventListener('input', () => {
        state.query = els.searchInput.value;
        syncSearchClear();
        renderCards();
      });

      if (els.searchClear) {
        els.searchClear.addEventListener('click', () => {
          els.searchInput.value = '';
          state.query = '';
          syncSearchClear();
          renderCards();
          els.searchInput.focus();
        });
      }

      els.filters.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-category]');
        if (!button) return;
        state.category = button.dataset.category;
        els.filters.querySelectorAll('button[data-category]').forEach((item) => {
          item.setAttribute('aria-pressed', item === button ? 'true' : 'false');
        });
        renderCards();
      });

      if (els.resetFilters) {
        els.resetFilters.addEventListener('click', () => resetFilters());
      }

      els.grid.addEventListener('click', (event) => {
        const copyButton = event.target.closest('button[data-copy-id]');
        if (copyButton) {
          const video = findVideoById(VIDEOS, copyButton.dataset.copyId);
          if (video) copyVideoLink(video, 'card');
          return;
        }

        const link = event.target.closest('a[data-video-id]');
        if (!link) return;
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
          return;
        }
        const video = findVideoById(VIDEOS, link.dataset.videoId);
        if (!video) return;
        event.preventDefault();
        openVideo(video, { historyMode: 'push', trigger: link });
      });

      if (els.noticeClear) {
        els.noticeClear.addEventListener('click', () => {
          clearInvalidNotice();
          safeHistory('replaceState', null, buildGalleryUrl(location.href));
          resetFilters();
        });
      }

      if (els.playerClose) {
        els.playerClose.addEventListener('click', closePlayer);
      }

      if (els.copyLink) {
        els.copyLink.addEventListener('click', () => {
          const video = findVideoById(VIDEOS, state.currentId);
          if (video) copyVideoLink(video, 'dialog');
        });
      }

      els.dialog.addEventListener('click', (event) => {
        if (event.target === els.dialog) closePlayer();
      });

      els.dialog.addEventListener('close', handleDialogClosed);

      window.addEventListener('popstate', () => {
        const id = parseVideoId(location.search);
        const video = id ? findVideoById(VIDEOS, id) : null;

        if (video) {
          openVideo(video, { historyMode: 'none' });
          return;
        }

        if (els.dialog.open) {
          state.skipCloseHistory = true;
          closePlayer();
        }

        if (id) {
          showInvalidNotice(id);
        } else {
          clearInvalidNotice();
        }
      });
    }

    /* ----- Mulai ----- */

    updateCounts();
    renderFilters();
    renderCards();
    syncSearchClear();
    bindEvents();
    syncFromLocation();
  }

  /* ---------- Ekspos untuk pengujian & pemakaian ulang ---------- */

  const api = Object.freeze({
    ASSET_BASE: ASSET_BASE,
    SITE_TITLE: SITE_TITLE,
    VIDEOS: VIDEOS,
    assetUrl: assetUrl,
    buildGalleryUrl: buildGalleryUrl,
    buildVideoUrl: buildVideoUrl,
    filterVideos: filterVideos,
    findVideoById: findVideoById,
    getCategories: getCategories,
    normalizeText: normalizeText,
    parseVideoId: parseVideoId,
    watchHref: watchHref
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (global) {
    global.VideoLibrary = api;
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
