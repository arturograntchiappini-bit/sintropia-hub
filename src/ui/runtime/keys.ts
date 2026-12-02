/**
 * Tasto registrato nei dati per il tasto premuto, o null se non è una risposta del test.
 * Con `aliases` (es. Stroop in inglese) valgono solo i tasti della mappa, tradotti nel codice canonico:
 * così i dati restano gli stessi in ogni lingua.
 */
export function canonicalResponseKey(
  pressed: string,
  responseKeys: readonly string[],
  aliases?: Readonly<Record<string, string>>,
): string | null {
  const key = aliases ? aliases[pressed] : pressed;
  return key !== undefined && responseKeys.includes(key) ? key : null;
}
