import { cleanPlainText } from "./cleaner.js";

const rawInput = document.getElementById("raw-input");
const cleanOutput = document.getElementById("clean-output");
const copyBtn = document.getElementById("copy-btn");
const clearBtn = document.getElementById("clear-btn");
const statusMsg = document.getElementById("status-msg");

const optInvisible = document.getElementById("opt-invisible");
const optNbsp = document.getElementById("opt-nbsp");
const optCollapseSpaces = document.getElementById("opt-collapse-spaces");
const optCollapseLines = document.getElementById("opt-collapse-lines");

let statusTimer = null;

function setStatus(message, durationMs = 2500) {
  if (!statusMsg) return;
  statusMsg.textContent = message;
  if (statusTimer) {
    clearTimeout(statusTimer);
    statusTimer = null;
  }
  if (message && durationMs > 0) {
    statusTimer = setTimeout(() => {
      statusMsg.textContent = "";
    }, durationMs);
  }
}

function getCurrentOptions() {
  return {
    removeInvisible: Boolean(optInvisible?.checked),
    normalizeSpaces: Boolean(optNbsp?.checked),
    collapseHorizontalSpace: Boolean(optCollapseSpaces?.checked),
    collapseBlankLines: Boolean(optCollapseLines?.checked),
    trimResult: false,
  };
}

function updateCleanedText() {
  if (!rawInput || !cleanOutput) return;
  const cleaned = cleanPlainText(rawInput.value, getCurrentOptions());
  cleanOutput.value = cleaned;
}

function handlePaste(event) {
  const clipboardData = event.clipboardData || window.clipboardData;
  const plainText = clipboardData?.getData("text/plain");

  // Si el portapapeles expone text/plain, insertamos solo ese texto plano
  if (typeof plainText === "string" && rawInput) {
    event.preventDefault();
    const start = rawInput.selectionStart ?? rawInput.value.length;
    const end = rawInput.selectionEnd ?? rawInput.value.length;
    const before = rawInput.value.slice(0, start);
    const after = rawInput.value.slice(end);

    rawInput.value = `${before}${plainText}${after}`;
    const cursorPos = start + plainText.length;
    rawInput.setSelectionRange(cursorPos, cursorPos);

    updateCleanedText();
    setStatus("Texto pegado como texto plano y limpiado.");
  }
}

async function copyCleanedText() {
  if (!cleanOutput || !cleanOutput.value) {
    setStatus("No hay texto limpio para copiar.");
    return;
  }

  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(cleanOutput.value);
      setStatus("Resultado copiado al portapapeles.");
      return;
    }
  } catch {
    // Fallback controlado si el navegador bloquea clipboard.writeText
  }

  cleanOutput.focus();
  cleanOutput.select();
  try {
    const ok = document.execCommand("copy");
    setStatus(
      ok
        ? "Resultado copiado al portapapeles."
        : "Texto seleccionado: usa Copiar manualmente."
    );
  } catch {
    setStatus("Texto seleccionado: usa Copiar manualmente.");
  }
}

function clearAll() {
  if (rawInput) rawInput.value = "";
  if (cleanOutput) cleanOutput.value = "";
  setStatus("Campos limpiados.");
  rawInput?.focus();
}

rawInput?.addEventListener("paste", handlePaste);
rawInput?.addEventListener("input", updateCleanedText);

for (const checkbox of [optInvisible, optNbsp, optCollapseSpaces, optCollapseLines]) {
  checkbox?.addEventListener("change", updateCleanedText);
}

copyBtn?.addEventListener("click", copyCleanedText);
clearBtn?.addEventListener("click", clearAll);

updateCleanedText();