/* ==========================================================================
   TEIL 11: ROUTER UND START
   ========================================================================== */
function route() {
  const [path, qs] = (location.hash || '#/').slice(1).split('?');
  const seg = path.split('/').filter(Boolean);
  const q = new URLSearchParams(qs || '');
  const s0 = seg[0], s1 = seg[1];
  if (s0 === 'thema') return view(() => themaPage(s1));
  if (s0 === 'ueben') return view(() => ueben(s1));
  if (s0 === 'spiel') return view(() => spielPage(s1));
  if (s0 === 'vokabeln') return view(() => s1 === 'ueben' ? vokUeben(q) : vokabelnPage());
  if (s0 === 'konjugieren') return view(() => s1 === 'ueben' ? konjUeben() : konjugierenPage());
  if (s0 === 'eltern') return view(() => s1 === 'abfrage' ? elternAbfrage(q) : s1 === 'aussprache' ? ausspracheSeite() : elternPage());
  if (s0 === 'vorlesen') return view(vorlesenPage);
  if (s0 === 'avatar') return view(avatarPage);
  if (s0 === 'datenschutz') return view(datenschutzPage);
  view(home);
}
/* Nach einem Seitenwechsel: Überschrift fokussieren, Seitentitel ansagen, aktuelle Seite in der Navigation markieren (Tastatur- und Bildschirmleser-Nutzung) */
/* Italienische Wörter in Fettdruck/Kursiv ohne lang-Angabe nachträglich auszeichnen (Bildschirmleser wählen so die italienische Stimme) */
function markiereItalienisch(wurzel) {
  wurzel.querySelectorAll('b, strong, i, em').forEach(el => {
    if (el.closest('[lang]') && el.closest('[lang]') !== document.documentElement) return;
    const t = el.textContent.trim();
    if (t && t.length < 120 && !/\b(Verb|Verben|Endungen|Artikel|Mehrzahl|im|am|beim|nach|wird|werden|Regel|Beispiel|Endung|Form|Formen|immer|nur|auch|wie|was|wer)\b/.test(t) && sieheItalienisch(t)) el.setAttribute('lang', 'it');
  });
}
function nachRoute(erst) {
  const seg = (location.hash || '#/').slice(1).split('?')[0].split('/').filter(Boolean)[0] || '';
  document.querySelectorAll('nav.barnav a').forEach(a => {
    const ziel = (a.getAttribute('href') || '').slice(2).split('/')[0];
    if (ziel === seg || (seg === 'ueben' || seg === 'thema' || seg === 'spiel') && ziel === '') a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  let n = 0;
  const iv = setInterval(() => {
    const h1 = app.querySelector('h1'); n++;
    if (h1 || n > 40) {
      clearInterval(iv);
      if (h1 && !erst) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
      markiereItalienisch(app);
      const a = document.getElementById('ansage'); if (a) a.textContent = document.title;
    }
  }, 60);
}
window.addEventListener('hashchange', () => { stopSprich(); route(); nachRoute(); });
avatarKopf();
document.getElementById('reset').addEventListener('click', () => {
  if (!confirm('Willst du wirklich alles löschen, was diese Seite auf diesem Gerät gespeichert hat? Dann sind Fortschritt, Sterne, Avatar (samt Namen), Einstellungen und deine Vokabelkarten weg. (Tipp: Sichere die Vokabelkarten vorher im Vokabeltrainer.)')) return;
  try { localStorage.removeItem(KEY); } catch (e) {}
  location.reload();
});
route();
nachRoute(true);
