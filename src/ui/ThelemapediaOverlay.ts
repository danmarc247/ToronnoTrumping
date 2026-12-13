import {
  THELEMAPEDIA_CATEGORIES,
  THELEMAPEDIA_ENTRIES,
  THELEMAPEDIA_MAIN_URL,
  filterThelemapediaEntries,
  getThelemapediaEntryById,
  getThelemapediaEntryByUrl,
  isSafeThelemapediaUrl,
  sanitizeThelemapediaUrl,
  type ThelemapediaEntry
} from '../data/thelemapediaIndex';

export const THELEMAPEDIA_STYLE_ELEMENT_ID = 'thelemapedia-overlay-styles';

export const THELEMAPEDIA_ACTIONS = {
  close: 'thelemapedia-close',
  backdrop: 'thelemapedia-backdrop',
  home: 'thelemapedia-home',
  select: 'thelemapedia-select',
  search: 'thelemapedia-search',
  toggleCard: 'thelemapedia-toggle-card'
} as const;

export interface ThelemapediaOverlayRenderOptions {
  referenceCollapsed?: boolean;
}

export interface ThelemapediaOverlayState {
  activeUrl: string;
  activeEntryId: string;
  searchQuery: string;
  referenceCollapsed: boolean;
}

export interface ThelemapediaOverlayMountOptions {
  initialUrl?: string;
  initialEntryId?: string;
  initialSearchQuery?: string;
  referenceCollapsed?: boolean;
  onClose?: () => void;
  onNavigate?: (entry: ThelemapediaEntry, url: string) => void;
}

export interface ThelemapediaOverlayHandle {
  getState: () => ThelemapediaOverlayState;
  update: (partial: Partial<ThelemapediaOverlayState>) => void;
  close: () => void;
  destroy: () => void;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolveActiveSelection(
  activeUrl: string,
  activeEntryId: string
): { entry: ThelemapediaEntry; safeUrl: string } {
  const byId = activeEntryId ? getThelemapediaEntryById(activeEntryId) : undefined;
  const trimmedUrl = typeof activeUrl === 'string' ? activeUrl.trim() : '';
  const urlIsValid = isSafeThelemapediaUrl(trimmedUrl);
  const byUrl = urlIsValid ? getThelemapediaEntryByUrl(trimmedUrl) : undefined;

  const entry = byId ?? byUrl ?? THELEMAPEDIA_ENTRIES[0];
  const safeUrl = sanitizeThelemapediaUrl(urlIsValid ? trimmedUrl : entry.url);
  return { entry, safeUrl };
}

export function renderThelemapediaSidebarList(
  activeEntryId: string,
  searchQuery: string
): string {
  const filtered = filterThelemapediaEntries(searchQuery);
  if (filtered.length === 0) {
    return `<div class="thelemapedia-empty">No topics match "${escapeHtml(searchQuery.trim())}".</div>`;
  }

  const sections: string[] = [];
  for (const category of THELEMAPEDIA_CATEGORIES) {
    const items = filtered.filter((entry) => entry.category === category);
    if (items.length === 0) {
      continue;
    }

    const buttons = items
      .map((entry) => {
        const isActive = entry.id === activeEntryId;
        return `<button type="button" class="thelemapedia-topic-btn${isActive ? ' is-active' : ''}" data-action="${THELEMAPEDIA_ACTIONS.select}" data-entry-id="${escapeHtml(entry.id)}" data-url="${escapeHtml(entry.url)}" aria-current="${isActive ? 'page' : 'false'}">
          <span class="thelemapedia-topic-title">${escapeHtml(entry.title)}</span>
        </button>`;
      })
      .join('');

    sections.push(`<div class="thelemapedia-category-group">
      <div class="thelemapedia-category-label">${escapeHtml(category)}</div>
      <div class="thelemapedia-category-items">${buttons}</div>
    </div>`);
  }

  return sections.join('');
}

export function renderThelemapediaOverlay(
  activeUrl: string,
  activeEntryId: string,
  searchQuery: string,
  options?: ThelemapediaOverlayRenderOptions
): string {
  const { entry, safeUrl } = resolveActiveSelection(activeUrl, activeEntryId);
  const filteredCount = filterThelemapediaEntries(searchQuery).length;
  const totalCount = THELEMAPEDIA_ENTRIES.length;
  const referenceCollapsed = options?.referenceCollapsed ?? false;
  const escapedUrl = escapeHtml(safeUrl);
  const escapedQuery = escapeHtml(searchQuery);
  const sidebarHtml = renderThelemapediaSidebarList(entry.id, searchQuery);

  return `<div class="thelemapedia-backdrop pointer-auto" data-action="${THELEMAPEDIA_ACTIONS.backdrop}">
  <section class="thelemapedia-modal" role="dialog" aria-modal="true" aria-label="Thelemapedia Reference Reader" data-thelemapedia-modal>
    <header class="thelemapedia-topbar">
      <div class="thelemapedia-brand">
        <span class="thelemapedia-crest" aria-hidden="true">93</span>
        <h2 class="thelemapedia-title">Thelemapedia</h2>
      </div>
      <div class="thelemapedia-url-pill" title="${escapedUrl}" data-thelemapedia-url-pill>${escapedUrl}</div>
      <div class="thelemapedia-actions">
        <button type="button" class="thelemapedia-btn" data-action="${THELEMAPEDIA_ACTIONS.home}" data-url="${escapeHtml(THELEMAPEDIA_MAIN_URL)}">Home (Main Page)</button>
        <a class="thelemapedia-btn thelemapedia-btn-primary" href="${escapedUrl}" target="_blank" rel="noopener noreferrer" data-thelemapedia-external>Open in Browser &#8599;</a>
        <button type="button" class="thelemapedia-btn thelemapedia-btn-close" data-action="${THELEMAPEDIA_ACTIONS.close}" aria-label="Close Thelemapedia" title="Close">&#10005;</button>
      </div>
    </header>
    <div class="thelemapedia-body">
      <aside class="thelemapedia-sidebar" aria-label="Thelemapedia Topic Index">
        <div class="thelemapedia-search-box">
          <input
            type="search"
            class="thelemapedia-search-input"
            data-action="${THELEMAPEDIA_ACTIONS.search}"
            value="${escapedQuery}"
            placeholder="Filter topics..."
            aria-label="Filter Thelemapedia topics"
            autocomplete="off"
            spellcheck="false"
          />
          <div class="thelemapedia-count" data-thelemapedia-count>${filteredCount} of ${totalCount} topics</div>
        </div>
        <nav class="thelemapedia-topic-list" data-thelemapedia-list>${sidebarHtml}</nav>
      </aside>
      <div class="thelemapedia-main">
        <div class="thelemapedia-frame-wrap">
          <iframe
            class="thelemapedia-iframe"
            src="${escapedUrl}"
            title="Thelemapedia"
            referrerpolicy="no-referrer"
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
            data-thelemapedia-iframe
          ></iframe>
        </div>
        <div class="thelemapedia-ref-card${referenceCollapsed ? ' is-collapsed' : ''}" data-thelemapedia-ref-card>
          <div class="thelemapedia-ref-header">
            <div class="thelemapedia-ref-heading">
              <span class="thelemapedia-ref-badge" data-thelemapedia-ref-category>${escapeHtml(entry.category)}</span>
              <strong class="thelemapedia-ref-title" data-thelemapedia-ref-title>${escapeHtml(entry.title)}</strong>
            </div>
            <button
              type="button"
              class="thelemapedia-ref-toggle"
              data-action="${THELEMAPEDIA_ACTIONS.toggleCard}"
              aria-expanded="${referenceCollapsed ? 'false' : 'true'}"
            >${referenceCollapsed ? 'Show summary' : 'Hide summary'}</button>
          </div>
          <div class="thelemapedia-ref-body">
            <div class="thelemapedia-fallback-banner">
              If your browser or Electron blocks embedded frames from thelemapedia.org, select
              <a href="${escapedUrl}" target="_blank" rel="noopener noreferrer" data-thelemapedia-fallback-link>Open in Browser &#8599;</a>
              above, or read the reference note below.
            </div>
            <p class="thelemapedia-ref-summary" data-thelemapedia-ref-summary>${escapeHtml(entry.summary)}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>`;
}

export function getThelemapediaOverlayStyles(): string {
  return `.thelemapedia-backdrop {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
  background: radial-gradient(
    ellipse 72% 62% at 50% 45%,
    rgba(20, 12, 30, 0.84) 0%,
    rgba(6, 4, 12, 0.94) 100%
  );
  pointer-events: auto;
}

.thelemapedia-modal {
  width: min(72vw, 1080px);
  height: min(74vh, 760px);
  max-width: calc(100vw - 2rem);
  max-height: calc(100vh - 2rem);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 14px;
  border: 1px solid var(--border-gold, rgba(214, 168, 86, 0.48));
  background: var(
    --bg-velvet,
    linear-gradient(155deg, rgba(22, 15, 34, 0.96) 0%, rgba(14, 10, 22, 0.95) 56%, rgba(9, 6, 15, 0.98) 100%)
  );
  color: var(--text-main, #f2e8d9);
  box-shadow:
    0 24px 64px rgba(0, 0, 0, 0.72),
    inset 0 0 0 1px rgba(232, 189, 104, 0.16);
  font-family: var(--font-sans, 'Josefin Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif);
}

.thelemapedia-topbar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.72rem 1rem;
  border-bottom: 1px solid rgba(214, 168, 86, 0.28);
  background: rgba(11, 8, 18, 0.88);
  flex: 0 0 auto;
}

.thelemapedia-brand {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex: 0 0 auto;
}

.thelemapedia-crest {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2rem;
  height: 1.65rem;
  padding: 0 0.35rem;
  border-radius: 6px;
  border: 1px solid rgba(232, 189, 104, 0.48);
  background: rgba(232, 189, 104, 0.12);
  color: var(--gold, #e8bd68);
  font-family: var(--font-display, Georgia, serif);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
}

.thelemapedia-title {
  margin: 0;
  font-family: var(--font-display, Georgia, serif);
  font-size: 1.05rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gold, #e8bd68);
  white-space: nowrap;
}

.thelemapedia-url-pill {
  flex: 1 1 auto;
  min-width: 0;
  padding: 0.36rem 0.7rem;
  border-radius: 999px;
  border: 1px solid rgba(214, 168, 86, 0.24);
  background: rgba(20, 15, 30, 0.9);
  color: var(--text-muted, #cfc4b3);
  font-size: 0.78rem;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  user-select: text;
  -moz-user-select: text;
}

.thelemapedia-actions {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex: 0 0 auto;
}

.thelemapedia-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  padding: 0.4rem 0.72rem;
  border-radius: 8px;
  border: 1px solid rgba(214, 168, 86, 0.36);
  background: rgba(26, 19, 38, 0.92);
  color: var(--text-main, #f2e8d9);
  font-family: inherit;
  font-size: 0.78rem;
  line-height: 1.15;
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
}

.thelemapedia-btn:hover,
.thelemapedia-btn:focus-visible {
  background: rgba(44, 32, 62, 0.96);
  border-color: var(--gold, #e8bd68);
  outline: none;
}

.thelemapedia-btn-primary {
  border-color: rgba(232, 189, 104, 0.62);
  background: rgba(232, 189, 104, 0.16);
  color: var(--gold, #e8bd68);
}

.thelemapedia-btn-primary:hover,
.thelemapedia-btn-primary:focus-visible {
  background: rgba(232, 189, 104, 0.28);
  color: #fff6df;
}

.thelemapedia-btn-close {
  min-width: 2rem;
  padding: 0.4rem 0.52rem;
  border-color: rgba(186, 46, 62, 0.55);
  color: #f4b7be;
}

.thelemapedia-btn-close:hover,
.thelemapedia-btn-close:focus-visible {
  background: rgba(186, 46, 62, 0.26);
  border-color: var(--crimson, #d94352);
  color: #ffffff;
}

.thelemapedia-body {
  display: flex;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}

.thelemapedia-sidebar {
  width: 244px;
  flex: 0 0 244px;
  display: flex;
  flex-direction: column;
  min-height: 0;
  border-right: 1px solid rgba(214, 168, 86, 0.22);
  background: rgba(12, 9, 20, 0.84);
}

.thelemapedia-search-box {
  padding: 0.72rem 0.75rem 0.55rem;
  border-bottom: 1px solid rgba(214, 168, 86, 0.16);
  flex: 0 0 auto;
}

.thelemapedia-search-input {
  width: 100%;
  padding: 0.44rem 0.62rem;
  border-radius: 8px;
  border: 1px solid rgba(214, 168, 86, 0.32);
  background: rgba(20, 15, 30, 0.94);
  color: var(--text-main, #f2e8d9);
  font-family: inherit;
  font-size: 0.82rem;
  user-select: text;
  -moz-user-select: text;
}

.thelemapedia-search-input::placeholder {
  color: rgba(207, 196, 179, 0.62);
}

.thelemapedia-search-input:focus {
  border-color: var(--gold, #e8bd68);
  outline: none;
}

.thelemapedia-count {
  margin-top: 0.4rem;
  font-size: 0.7rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text-muted, #cfc4b3);
  opacity: 0.78;
}

.thelemapedia-topic-list {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 0.55rem 0.55rem 0.9rem;
  scrollbar-width: thin;
  scrollbar-color: rgba(201, 163, 93, 0.55) rgba(14, 11, 20, 0.9);
}

.thelemapedia-category-group + .thelemapedia-category-group {
  margin-top: 0.82rem;
}

.thelemapedia-category-label {
  padding: 0 0.4rem 0.3rem;
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gold-soft, #c9a35d);
}

.thelemapedia-category-items {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.thelemapedia-topic-btn {
  width: 100%;
  display: flex;
  align-items: center;
  text-align: left;
  padding: 0.42rem 0.55rem;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-main, #f2e8d9);
  font-family: inherit;
  font-size: 0.82rem;
  line-height: 1.25;
  cursor: pointer;
  transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
}

.thelemapedia-topic-btn:hover,
.thelemapedia-topic-btn:focus-visible {
  background: rgba(232, 189, 104, 0.12);
  border-color: rgba(232, 189, 104, 0.28);
  outline: none;
}

.thelemapedia-topic-btn.is-active {
  background: rgba(232, 189, 104, 0.2);
  border-color: rgba(232, 189, 104, 0.56);
  color: #fff6df;
}

.thelemapedia-empty {
  padding: 1rem 0.5rem;
  font-size: 0.82rem;
  color: var(--text-muted, #cfc4b3);
  text-align: center;
}

.thelemapedia-main {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: rgba(15, 11, 24, 0.94);
}

.thelemapedia-frame-wrap {
  flex: 1 1 75%;
  min-height: 0;
  position: relative;
  background: #f6f3ec;
}

.thelemapedia-iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  background: #f6f3ec;
}

.thelemapedia-ref-card {
  flex: 0 0 auto;
  border-top: 1px solid rgba(214, 168, 86, 0.34);
  background: rgba(14, 10, 22, 0.96);
  padding: 0.68rem 1rem 0.82rem;
}

.thelemapedia-ref-card.is-collapsed .thelemapedia-ref-body {
  display: none;
}

.thelemapedia-ref-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.thelemapedia-ref-heading {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  min-width: 0;
}

.thelemapedia-ref-badge {
  flex: 0 0 auto;
  padding: 0.16rem 0.48rem;
  border-radius: 999px;
  border: 1px solid rgba(232, 189, 104, 0.42);
  background: rgba(232, 189, 104, 0.12);
  color: var(--gold, #e8bd68);
  font-size: 0.68rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.thelemapedia-ref-title {
  font-family: var(--font-serif, Georgia, serif);
  font-size: 1.04rem;
  font-weight: 600;
  color: var(--text-main, #f2e8d9);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.thelemapedia-ref-toggle {
  flex: 0 0 auto;
  padding: 0.24rem 0.56rem;
  border-radius: 6px;
  border: 1px solid rgba(214, 168, 86, 0.32);
  background: rgba(26, 19, 38, 0.88);
  color: var(--gold-soft, #c9a35d);
  font-family: inherit;
  font-size: 0.72rem;
  cursor: pointer;
}

.thelemapedia-ref-toggle:hover,
.thelemapedia-ref-toggle:focus-visible {
  border-color: var(--gold, #e8bd68);
  color: var(--gold, #e8bd68);
  outline: none;
}

.thelemapedia-ref-body {
  margin-top: 0.52rem;
  display: flex;
  flex-direction: column;
  gap: 0.48rem;
}

.thelemapedia-fallback-banner {
  padding: 0.42rem 0.65rem;
  border-radius: 7px;
  border: 1px solid rgba(214, 168, 86, 0.24);
  background: rgba(28, 20, 42, 0.85);
  color: var(--text-muted, #cfc4b3);
  font-size: 0.76rem;
  line-height: 1.38;
}

.thelemapedia-fallback-banner a {
  color: var(--gold, #e8bd68);
  text-decoration: underline;
}

.thelemapedia-ref-summary {
  margin: 0;
  font-family: var(--font-serif, Georgia, serif);
  font-size: 0.96rem;
  line-height: 1.45;
  color: var(--text-main, #f2e8d9);
  user-select: text;
  -moz-user-select: text;
}

@media (max-width: 900px) {
  .thelemapedia-modal {
    width: 92vw;
    height: 84vh;
  }

  .thelemapedia-sidebar {
    width: 204px;
    flex-basis: 204px;
  }
}

@media (max-width: 680px) {
  .thelemapedia-backdrop {
    padding: 0.6rem;
  }

  .thelemapedia-modal {
    width: 96vw;
    height: 90vh;
  }

  .thelemapedia-url-pill {
    display: none;
  }

  .thelemapedia-body {
    flex-direction: column;
  }

  .thelemapedia-sidebar {
    width: 100%;
    flex: 0 0 180px;
    border-right: none;
    border-bottom: 1px solid rgba(214, 168, 86, 0.22);
  }
}`;
}

export function ensureThelemapediaOverlayStyles(): void {
  if (typeof document === 'undefined') {
    return;
  }
  if (document.getElementById(THELEMAPEDIA_STYLE_ELEMENT_ID)) {
    return;
  }
  const styleEl = document.createElement('style');
  styleEl.id = THELEMAPEDIA_STYLE_ELEMENT_ID;
  styleEl.textContent = getThelemapediaOverlayStyles();
  document.head.appendChild(styleEl);
}

export function mountThelemapediaOverlay(
  root: HTMLElement,
  options: ThelemapediaOverlayMountOptions = {}
): ThelemapediaOverlayHandle {
  ensureThelemapediaOverlayStyles();

  const initialSelection = resolveActiveSelection(
    options.initialUrl ?? '',
    options.initialEntryId ?? 'main-page'
  );

  const state: ThelemapediaOverlayState = {
    activeUrl: initialSelection.safeUrl,
    activeEntryId: initialSelection.entry.id,
    searchQuery: options.initialSearchQuery ?? '',
    referenceCollapsed: options.referenceCollapsed ?? false
  };

  let destroyed = false;

  const fullRender = (): void => {
    if (destroyed) {
      return;
    }
    root.innerHTML = renderThelemapediaOverlay(
      state.activeUrl,
      state.activeEntryId,
      state.searchQuery,
      { referenceCollapsed: state.referenceCollapsed }
    );
  };

  const syncSidebarOnly = (): void => {
    const listEl = root.querySelector<HTMLElement>('[data-thelemapedia-list]');
    const countEl = root.querySelector<HTMLElement>('[data-thelemapedia-count]');
    if (!listEl) {
      fullRender();
      return;
    }
    listEl.innerHTML = renderThelemapediaSidebarList(state.activeEntryId, state.searchQuery);
    if (countEl) {
      const matching = filterThelemapediaEntries(state.searchQuery).length;
      countEl.textContent = `${matching} of ${THELEMAPEDIA_ENTRIES.length} topics`;
    }
  };

  const syncActiveArticleOnly = (): void => {
    const { entry, safeUrl } = resolveActiveSelection(state.activeUrl, state.activeEntryId);
    state.activeUrl = safeUrl;
    state.activeEntryId = entry.id;

    const iframeEl = root.querySelector<HTMLIFrameElement>('[data-thelemapedia-iframe]');
    const pillEl = root.querySelector<HTMLElement>('[data-thelemapedia-url-pill]');
    const extLinkEl = root.querySelector<HTMLAnchorElement>('[data-thelemapedia-external]');
    const fallbackLinkEl = root.querySelector<HTMLAnchorElement>('[data-thelemapedia-fallback-link]');
    const catEl = root.querySelector<HTMLElement>('[data-thelemapedia-ref-category]');
    const titleEl = root.querySelector<HTMLElement>('[data-thelemapedia-ref-title]');
    const summaryEl = root.querySelector<HTMLElement>('[data-thelemapedia-ref-summary]');

    if (!iframeEl) {
      fullRender();
      return;
    }

    if (iframeEl.src !== safeUrl) {
      iframeEl.src = safeUrl;
    }
    if (pillEl) {
      pillEl.textContent = safeUrl;
      pillEl.title = safeUrl;
    }
    if (extLinkEl) {
      extLinkEl.href = safeUrl;
    }
    if (fallbackLinkEl) {
      fallbackLinkEl.href = safeUrl;
    }
    if (catEl) {
      catEl.textContent = entry.category;
    }
    if (titleEl) {
      titleEl.textContent = entry.title;
    }
    if (summaryEl) {
      summaryEl.textContent = entry.summary;
    }
    syncSidebarOnly();
  };

  const syncRefCardVisibility = (): void => {
    const cardEl = root.querySelector<HTMLElement>('[data-thelemapedia-ref-card]');
    const toggleBtn = root.querySelector<HTMLButtonElement>(
      `[data-action="${THELEMAPEDIA_ACTIONS.toggleCard}"]`
    );
    if (!cardEl || !toggleBtn) {
      fullRender();
      return;
    }
    cardEl.classList.toggle('is-collapsed', state.referenceCollapsed);
    toggleBtn.setAttribute('aria-expanded', state.referenceCollapsed ? 'false' : 'true');
    toggleBtn.textContent = state.referenceCollapsed ? 'Show summary' : 'Hide summary';
  };

  const close = (): void => {
    if (destroyed) {
      return;
    }
    destroy();
    options.onClose?.();
  };

  const handleClick = (event: MouseEvent): void => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    if (target.getAttribute('data-action') === THELEMAPEDIA_ACTIONS.backdrop) {
      close();
      return;
    }

    const actionEl = target.closest<HTMLElement>('[data-action]');
    if (!actionEl) {
      return;
    }

    const action = actionEl.getAttribute('data-action');
    if (action === THELEMAPEDIA_ACTIONS.close) {
      event.preventDefault();
      close();
      return;
    }

    if (action === THELEMAPEDIA_ACTIONS.home) {
      event.preventDefault();
      const homeEntry = THELEMAPEDIA_ENTRIES[0];
      state.activeEntryId = homeEntry.id;
      state.activeUrl = THELEMAPEDIA_MAIN_URL;
      syncActiveArticleOnly();
      options.onNavigate?.(homeEntry, state.activeUrl);
      return;
    }

    if (action === THELEMAPEDIA_ACTIONS.select) {
      event.preventDefault();
      const entryId = actionEl.getAttribute('data-entry-id') ?? '';
      const rawUrl = actionEl.getAttribute('data-url') ?? '';
      const resolved = resolveActiveSelection(rawUrl, entryId);
      state.activeEntryId = resolved.entry.id;
      state.activeUrl = resolved.safeUrl;
      syncActiveArticleOnly();
      options.onNavigate?.(resolved.entry, state.activeUrl);
      return;
    }

    if (action === THELEMAPEDIA_ACTIONS.toggleCard) {
      event.preventDefault();
      state.referenceCollapsed = !state.referenceCollapsed;
      syncRefCardVisibility();
    }
  };

  const handleInput = (event: Event): void => {
    const target = event.target;
    if (
      target instanceof HTMLInputElement &&
      target.getAttribute('data-action') === THELEMAPEDIA_ACTIONS.search
    ) {
      state.searchQuery = target.value;
      syncSidebarOnly();
    }
  };

  const handleKeyDown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
    }
  };

  const destroy = (): void => {
    if (destroyed) {
      return;
    }
    destroyed = true;
    root.removeEventListener('click', handleClick);
    root.removeEventListener('input', handleInput);
    window.removeEventListener('keydown', handleKeyDown);
    root.innerHTML = '';
  };

  const update = (partial: Partial<ThelemapediaOverlayState>): void => {
    if (destroyed) {
      return;
    }
    const articleChanged =
      partial.activeUrl !== undefined || partial.activeEntryId !== undefined;
    const searchChanged = partial.searchQuery !== undefined;
    const cardChanged = partial.referenceCollapsed !== undefined;

    if (partial.activeUrl !== undefined && partial.activeEntryId !== undefined) {
      const resolved = resolveActiveSelection(partial.activeUrl, partial.activeEntryId);
      state.activeUrl = resolved.safeUrl;
      state.activeEntryId = resolved.entry.id;
    } else if (partial.activeEntryId !== undefined) {
      const matched = getThelemapediaEntryById(partial.activeEntryId) ?? THELEMAPEDIA_ENTRIES[0];
      state.activeEntryId = matched.id;
      state.activeUrl = matched.url;
    } else if (partial.activeUrl !== undefined) {
      const safe = sanitizeThelemapediaUrl(partial.activeUrl);
      const matched = getThelemapediaEntryByUrl(safe);
      state.activeUrl = safe;
      if (matched) {
        state.activeEntryId = matched.id;
      }
    }
    if (partial.searchQuery !== undefined) {
      state.searchQuery = partial.searchQuery;
      const inputEl = root.querySelector<HTMLInputElement>(
        `[data-action="${THELEMAPEDIA_ACTIONS.search}"]`
      );
      if (inputEl && inputEl.value !== state.searchQuery) {
        inputEl.value = state.searchQuery;
      }
    }
    if (partial.referenceCollapsed !== undefined) {
      state.referenceCollapsed = partial.referenceCollapsed;
    }

    if (articleChanged) {
      syncActiveArticleOnly();
    } else if (searchChanged) {
      syncSidebarOnly();
    }
    if (cardChanged) {
      syncRefCardVisibility();
    }
  };

  fullRender();
  root.addEventListener('click', handleClick);
  root.addEventListener('input', handleInput);
  window.addEventListener('keydown', handleKeyDown);

  return {
    getState: () => ({ ...state }),
    update,
    close,
    destroy
  };
}
