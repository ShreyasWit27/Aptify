const EDITABLE_INPUT_TYPES = new Set([
  "text",
  "search",
  "email",
  "password",
  "number",
  "tel",
  "url",
]);

/**
 * Determine whether an event target belongs to a live, editable form control
 * that must continue allowing typing, cursor navigation, and normal text selection.
 */
export const isEditableElement = (target) => {
  if (!target || typeof Element === "undefined" || !(target instanceof Element)) {
    return false;
  }

  if (target.closest(".no-copy")) {
    return false;
  }

  const editable = target.closest(
    "input, textarea, select, [contenteditable='true'], [contenteditable='']"
  );
  if (!editable) return false;

  if (editable.disabled || editable.readOnly) return false;

  if (editable.tagName === "INPUT") {
    const type = (editable.getAttribute("type") || "text").toLowerCase();
    return EDITABLE_INPUT_TYPES.has(type);
  }

  return true;
};

const clearDisallowedSelection = () => {
  const selection = typeof window !== "undefined" ? window.getSelection?.() : null;
  if (!selection || selection.rangeCount === 0) return;

  const anchorEl =
    selection.anchorNode instanceof Element
      ? selection.anchorNode
      : selection.anchorNode?.parentElement;

  if (!isEditableElement(anchorEl)) {
    selection.removeAllRanges();
  }
};

export const blockProtectedEvent = (event) => {
  if (isEditableElement(event.target)) return;
  event.preventDefault();
  if (event.clipboardData?.setData) {
    try {
      event.clipboardData.setData("text/plain", "");
    } catch {
      // Clipboard write may be disallowed depending on browser event phase
    }
  }
  clearDisallowedSelection();
};

/**
 * Reusable React event props for protected question/answer containers.
 */
export const preventCopyProps = {
  onCopy: blockProtectedEvent,
  onCut: blockProtectedEvent,
  onContextMenu: blockProtectedEvent,
  onDragStart: blockProtectedEvent,
};

/**
 * Install app-wide copy, text-selection, context-menu, and Ctrl+C / Ctrl+X guards
 * while preserving normal interaction inside form inputs, textareas, and search boxes.
 */
export const installCopyProtection = () => {
  if (typeof document === "undefined") return () => {};

  const handleContextMenu = (event) => {
    if (!isEditableElement(event.target)) {
      event.preventDefault();
    }
  };

  const handleClipboard = (event) => {
    const activeEditable = isEditableElement(document.activeElement);
    if (isEditableElement(event.target) && activeEditable) {
      return;
    }
    blockProtectedEvent(event);
  };

  const handleSelectStart = (event) => {
    if (!isEditableElement(event.target)) {
      event.preventDefault();
    }
  };

  const handleDragStart = (event) => {
    if (!isEditableElement(event.target)) {
      event.preventDefault();
    }
  };

  const isTargetAllowingEdit = (target) => {
    if (isEditableElement(target)) return true;
    if (target === document || target === document.body || target === document.documentElement) {
      return isEditableElement(document.activeElement);
    }
    return false;
  };

  const handleKeyDown = (event) => {
    if (!(event.ctrlKey || event.metaKey) || event.altKey) return;

    const key = (event.key || "").toLowerCase();
    if (key !== "c" && key !== "x" && key !== "a") return;

    if (!isTargetAllowingEdit(event.target)) {
      event.preventDefault();
      event.stopPropagation();
      clearDisallowedSelection();
    }
  };

  document.addEventListener("contextmenu", handleContextMenu, true);
  document.addEventListener("copy", handleClipboard, true);
  document.addEventListener("cut", handleClipboard, true);
  document.addEventListener("selectstart", handleSelectStart, true);
  document.addEventListener("dragstart", handleDragStart, true);
  document.addEventListener("keydown", handleKeyDown, true);

  return () => {
    document.removeEventListener("contextmenu", handleContextMenu, true);
    document.removeEventListener("copy", handleClipboard, true);
    document.removeEventListener("cut", handleClipboard, true);
    document.removeEventListener("selectstart", handleSelectStart, true);
    document.removeEventListener("dragstart", handleDragStart, true);
    document.removeEventListener("keydown", handleKeyDown, true);
  };
};
