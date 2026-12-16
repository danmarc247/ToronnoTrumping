/** Shared icon and hit target for every modal header. */
export function modalClose(label = 'Close', action = 'close-modal') {
  return `<button type="button" class="modal-close" data-action="${action}" aria-label="${label}" title="${label}">
  <svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26" pointer-events="none">
    <path d="M3 3L23 23M23 3L3 23" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
  </svg>
</button>`;
}

export const closeButton = modalClose();
export const leaveButton = modalClose('Leave');
