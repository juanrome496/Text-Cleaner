const DEFAULT_OPTIONS = Object.freeze({
    removeInvisible: true,
    normalizeSpaces: true,
    collapseHorizontalSpace: false,
    collapseBlankLines: false,
    trimResult: false,
  });
  
  // Caracteres invisibles, de formato Unicode y controles BiDi habituales en texto copiado/manipulado
  const INVISIBLE_AND_BIDI_REGEX =
    /[\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFE00-\uFE0F\uFEFF\uFFF9-\uFFFB]/gu;
  
  // Caracteres de control ASCII (0x00-0x1F y 0x7F), excluyendo TAB (\u0009) y LF (\u000A)
  const DISALLOWED_CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B-\u001F\u007F]/gu;
  
  // Espacios Unicode no estándar (NBSP, en/em space, narrow NBSP, etc.)
  const SPECIAL_WHITESPACE_REGEX = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/gu;
  
  export function cleanPlainText(input, userOptions = {}) {
    if (typeof input !== "string" || input.length === 0) {
      return "";
    }
  
    const options = { ...DEFAULT_OPTIONS, ...userOptions };
  
    // 1. Normalizar finales de línea a LF (\n)
    let text = input.replace(/\r\n?|\u2028|\u2029/g, "\n");
  
    // 2. Eliminar caracteres de control no permitidos
    text = text.replace(DISALLOWED_CONTROL_CHARS_REGEX, "");
  
    // 3. Eliminar caracteres invisibles y marcas direccionales BiDi
    if (options.removeInvisible) {
      text = text.replace(INVISIBLE_AND_BIDI_REGEX, "");
    }
  
    // 4. Convertir espacios especiales en espacio estándar
    if (options.normalizeSpaces) {
      text = text.replace(SPECIAL_WHITESPACE_REGEX, " ");
    }
  
    // 5. Opcional: colapsar espacios/tabs consecutivos por línea
    if (options.collapseHorizontalSpace) {
      text = text
        .split("\n")
        .map((line) => line.replace(/[ \t]{2,}/g, " "))
        .join("\n");
    }
  
    // 6. Opcional: colapsar múltiples líneas en blanco en una sola línea vacía
    if (options.collapseBlankLines) {
      text = text.replace(/\n{3,}/g, "\n\n");
    }
  
    // 7. Opcional: recortar bordes
    if (options.trimResult) {
      text = text.trim();
    }
  
    return text;
  }