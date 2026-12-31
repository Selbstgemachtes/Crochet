const sayings = {"en": {"start": ["Every blanket was once a single chain.", "The hardest stitch is the first one.", "Yarn is just a present that is still wound up.", "One loop, and you have begun."], "early": ["Off the hook and on its way.", "Stitch by stitch, it is becoming something.", "Small loops, big plans.", "You have found the thread. Keep pulling.", "Rows add up faster than you think."], "middle": ["Well past the slip knot now.", "Look how much of the ball is already a piece.", "One more row, says everyone who crochets.", "Your hands know the way by now.", "A row a day keeps the unfinished pile away."], "late": ["The end of the yarn is in sight.", "So close that the tapestry needle is getting nervous.", "Just a few more loops to the finish.", "Soon you can say: I made this."], "done": ["Hooked, looped, done. Be proud of it.", "Every single stitch is yours.", "Finished. Which yarn is next?", "From a ball of yarn to this. Beautiful."]}, "de": {"start": ["Aller Anfang ist eine Luftmasche.", "Die schwerste Masche ist die erste.", "Noch ist es ein Knäuel, bald ist es deins.", "Nadel raus, Kopf aus."], "early": ["Masche für Masche wird was draus.", "Der Anfang ist gemacht, der Faden läuft.", "Kleine Schlingen, große Pläne.", "Du hast den Faden aufgenommen. Bleib dran.", "Auch lange Reihen fangen klein an."], "middle": ["Nur noch eine Reihe. Ganz bestimmt.", "Du hast den Dreh raus.", "Das Knäuel wird kleiner, dein Werk wird größer.", "Läuft wie am Fädchen.", "Reihe um Reihe, ganz in Ruhe."], "late": ["Das Ende vom Faden ist in Sicht.", "Die Wollnadel darf sich schon warm machen.", "Nur noch ein paar Schlingen bis ins Ziel.", "Bald heißt es: selbst gehäkelt."], "done": ["Von der Nadel gehüpft. Sei stolz drauf.", "Jede einzelne Masche ist von dir.", "Fertig. Und welches Garn kommt als Nächstes?", "Aus einem Knäuel wurde das hier. Wunderschön."]}};
const german = {"Site password": "Passwort der Seite", "This password is not right.": "Dieses Passwort stimmt nicht.", "Open": "Öffnen", "This device remembers it.": "Dieses Gerät merkt es sich.", "Stitch guide": "Maschenkunde", "Send a pattern": "Anleitung schicken", "Search patterns": "Anleitungen suchen", "Category": "Kategorie", "My projects": "Meine Projekte", "With a deadline": "Mit Termin", "In progress": "In Arbeit", "Planned": "Geplant", "Plan this": "Einplanen", "Not started yet": "Noch nicht angefangen", "Finish by": "Fertig bis", "By {day}": "Bis {day}", "{n} days left": "noch {n} Tage", "Due tomorrow": "morgen", "Due today": "heute", "Due yesterday": "gestern fällig", "{n} days late": "{n} Tage zu spät", "One step a day is enough.": "Ein Schritt am Tag reicht.", "About {n} steps a day.": "Etwa {n} Schritte am Tag.", "Crochet mode": "Häkelmodus", "Close": "Schließen", "The screen stays on.": "Der Bildschirm bleibt an.", "Stitches": "Maschen", "Notes": "Notizen", "Picture": "Bild", "Piece done": "Teil fertig", "Back": "Zurück", "Done": "Fertig", "Undo": "Rückgängig", "Round": "Runde", "Rounds": "Runden", "Row": "Reihe", "Rows": "Reihen", "This browser does not save your progress.": "Dieser Browser speichert deinen Stand nicht.", "{n} of {total}": "{n} von {total}", "{n} of {total} rounds done": "{n} von {total} Runden fertig", "{n} of {total} done": "{n} von {total} fertig", "Picture of the whole piece": "Bild vom ganzen Stück", "The whole piece": "Das ganze Stück", "Finished": "Fertig", "You are here": "Hier bist du", "Still to do": "Kommt noch", "Pieces are filled in the order you count them. Where each one goes is up to you.": "Die Teile füllen sich in der Reihenfolge, in der du sie zählst. Wohin jedes kommt, entscheidest du.", "Progress": "Stand", "All": "Alle", "Not tested yet": "Noch nicht getestet", "{n} more pattern": "{n} weitere Anleitung", "{n} more patterns": "{n} weitere Anleitungen", "{n} pattern": "{n} Anleitung", "{n} patterns": "{n} Anleitungen", "No pattern matches your search.": "Keine Anleitung passt zu deiner Suche.", "There are no patterns here yet.": "Hier gibt es noch keine Anleitungen.", "All patterns": "Alle Anleitungen", "Size": "Größe", "Change the size": "Größe ändern", "Enter the size you want. Then crochet a small test square, measure it and enter your own gauge.": "Gib die gewünschte Größe ein. Häkle dann eine kleine Maschenprobe, miss sie und trag deine Werte ein.", "The stitch counts stay the same. Thicker yarn and a bigger hook make it bigger. Measure your own stitches to see how big it gets.": "Die Maschenzahlen bleiben gleich. Mit dickerem Garn und größerer Nadel wird es größer. Miss deine eigenen Maschen, dann siehst du, wie groß es wird.", "Width in cm": "Breite in cm", "Length in cm": "Länge in cm", "Your stitches in 10 cm": "Deine Maschen auf 10 cm", "Your rows in 10 cm": "Deine Reihen auf 10 cm", "Use the original size": "Originalgröße nehmen", "You need about {n} m of yarn.": "Du brauchst etwa {n} m Garn.", "<b>{stitches} stitches and {rows} rows</b>, about {size}.": "<b>{stitches} Maschen und {rows} Reihen</b>, etwa {size}.", "About {size}.": "Etwa {size}.", "About the original size.": "Etwa die Originalgröße.", "One piece less": "Ein Teil weniger", "One piece done": "Ein Teil fertig", "All {n} done": "Alle {n} fertig", "Choose one:": "Wähle eines aus:", "{n}%": "{n} %", "{n}% done": "{n} % fertig", "Last time: {day}": "Zuletzt: {day}", "Continue: {place}": "Weiter: {place}", "Start crocheting": "Loshäkeln", "Something wrong or unclear?": "Etwas falsch oder unklar?", "Tell us": "Sag es uns", "Made and tested": "Gehäkelt und getestet", "{n} thing to know before you start": "{n} Hinweis, bevor du anfängst", "{n} things to know before you start": "{n} Hinweise, bevor du anfängst", "Doubtful": "Zweifelhaft", "Not clear in the original": "Im Original unklar", "Checked by calculation": "Nachgerechnet", "Could not be checked": "Nicht prüfbar", "Somebody has made this from this page.": "Jemand hat das nach dieser Seite gehäkelt.", "Nobody has made this from this page yet. Calculation finds many mistakes, but only a finished piece shows that a pattern works.": "Nach dieser Seite hat das noch niemand gehäkelt. Nachrechnen findet viele Fehler, aber erst ein fertiges Stück zeigt, dass eine Anleitung funktioniert.", "My notes": "Meine Notizen", "Yarn and colours, the hook you really used, changes": "Garn und Farben, die benutzte Nadel, Änderungen", "Chart symbol": "Zeichen in Häkelschriften", "Two from one": "Aus einer werden zwei", "Two become one": "Aus zwei wird eine", "Middle one skipped": "Die mittlere ist übersprungen", "Into the gap": "In die Lücke", "Stitches into the ring": "Maschen in den Ring", "Seen from above, with you at the bottom": "Von oben gesehen, du sitzt unten", "{n} loop on the hook": "{n} Schlinge auf der Nadel", "{n} loops on the hook": "{n} Schlingen auf der Nadel", "Gauge": "Maschenprobe", "{stitches} stitches and {rows} rows make 10 cm.": "{stitches} Maschen und {rows} Reihen ergeben 10 cm.", "{stitches} stitches make 10 cm.": "{stitches} Maschen ergeben 10 cm.", "<b>Crochet a test square first.</b> Fewer stitches in 10 cm: take a smaller hook. More: take a bigger one. Otherwise it will not fit.": "<b>Häkle zuerst eine Maschenprobe.</b> Weniger Maschen auf 10 cm: Nimm eine kleinere Nadel. Mehr: Nimm eine größere. Sonst passt es nicht.", "{size} hook": "Häkelnadel {size}", "This pattern is only in English so far.": "Diese Anleitung gibt es bisher nur auf Englisch.", "Materials": "Material", "Good to know": "Gut zu wissen", "Pattern": "Anleitung", "Start over": "Von vorn anfangen", "Piece counted.": "Teil gezählt.", "Moved back.": "Zurückgesetzt.", "Back at the beginning.": "Wieder am Anfang.", "Your progress is here.": "Dein Stand ist da.", "This link is incomplete.": "Dieser Link ist unvollständig.", "{n} stitches at the end": "{n} Maschen am Ende", "{n} stitches at the end of each": "Jeweils {n} Maschen am Ende", "{n} of {total} {rows} that are the same": "{n} von {total} gleichen {rows}", "Easier to count with a stitch marker every 20 stitches:": "Leichter zu zählen mit einem Maschenmarkierer alle 20 Maschen:", "{n} of {total} stitches": "{n} von {total} Maschen", "All repeats done.": "Alle Wiederholungen fertig.", "Tap here after each repeat.": "Tippe hier nach jeder Wiederholung.", "{part}: done.": "{part}: fertig.", "Finished. Well done!": "Fertig. Gut gemacht!", "Next: {part}": "Weiter: {part}", "Then:": "Danach:", "{row} done": "{row} fertig", "No abbreviations in this step.": "Keine Abkürzungen in diesem Schritt.", "Tap a stitch to see how it is done. The hook drawings show how many loops are on the hook after each step.": "Tippe eine Masche an, um zu sehen, wie sie geht. Die Nadelbilder zeigen, wie viele Schlingen nach jedem Schritt auf der Nadel liegen.", "Hello {name}": "Hallo {name}", "On another device, open this page, tap “I have an account” and enter the same name and password.": "Öffne diese Seite auf einem anderen Gerät, tippe auf „Ich habe ein Konto“ und gib denselben Namen und dasselbe Passwort ein.", "I have an account": "Ich habe ein Konto", "I have the site password": "Ich habe das Passwort der Seite", "Your account is right. Please enter the site password once more. After that, your account is enough.": "Dein Konto stimmt. Gib bitte noch einmal das Passwort der Seite ein. Danach reicht dein Konto.", "There is no account with this name and password. Check what you typed.": "Zu diesem Namen und Passwort gibt es kein Konto. Prüfe deine Eingabe.", "Install": "Installieren", "Install the app": "App installieren", "The app is on your Home Screen now.": "Die App ist jetzt auf deinem Startbildschirm.", "Opens with one tap, on the full screen, and also without internet.": "Öffnet sich mit einem Tipp, im Vollbild und auch ohne Internet.", "Scroll down and tap <b>Add to Home Screen</b>.": "Scrolle nach unten und tippe auf <b>Zum Home-Bildschirm</b>.", "If you see <b>Share</b> right away, tap it directly.": "Wenn du <b>Teilen</b> gleich siehst, tippe direkt darauf.", "Leave <b>Open as Web App</b> switched on and tap <b>Add</b>.": "Lass <b>Als Web-App öffnen</b> eingeschaltet und tippe auf <b>Hinzufügen</b>.", "Tap the three dots beside the address.": "Tippe neben der Adresse auf die drei Punkte.", "Tap the three lines in the address bar, then <b>Share</b>.": "Tippe in der Adressleiste auf die drei Striche, dann auf <b>Teilen</b>.", "Tap the three dots beside the address, then <b>Share</b>.": "Tippe neben der Adresse auf die drei Punkte, dann auf <b>Teilen</b>.", "Find and tap <b>Add to Home Screen</b>.": "Suche <b>Zu Home-Bildschirm hinzufügen</b> und tippe darauf.", "Tap <b>Share</b>.": "Tippe auf <b>Teilen</b>.", "Tap <b>Share</b>. It is beside the address or in the browser's menu.": "Tippe auf <b>Teilen</b>. Das steht neben der Adresse oder im Menü des Browsers.", "Find <b>Add to Home Screen</b> and tap it.": "Tippe auf <b>Zum Home-Bildschirm</b> oder <b>Zum Startbildschirm hinzufügen</b>.", "Tap <b>Install and create shortcut</b>. In older versions it is <b>Add to Home screen</b>.": "Tippe auf <b>Installieren und Verknüpfung erstellen</b>. In älteren Versionen heißt es <b>Zum Startbildschirm hinzufügen</b>.", "Tap the three lines at the bottom right.": "Tippe unten rechts auf die drei Striche.", "Tap <b>Add page to</b>, then <b>Home screen</b>.": "Tippe auf <b>Seite hinzufügen zu</b>, dann auf <b>Startbildschirm</b>.", "Tap <b>Install</b> or <b>Add to Home screen</b>.": "Tippe auf <b>Installieren</b> oder <b>Zum Startbildschirm hinzufügen</b>.", "Tap <b>Add automatically</b>.": "Tippe auf <b>Automatisch hinzufügen</b>.", "Tap <b>Install app</b> or <b>Add to Home screen</b>. The name can differ a little.": "Tippe auf <b>App installieren</b> oder <b>Zum Startbildschirm hinzufügen</b>. Es kann auch etwas anders heißen.", "Confirm.": "Bestätige.", "This window belongs to another app and cannot install anything. Open the page in your browser, such as Safari or Chrome.": "Dieses Fenster gehört zu einer anderen App und kann nichts installieren. Öffne die Seite in deinem Browser, zum Beispiel Safari oder Chrome.", "Tap <b>Install</b> there again.": "Tippe dort noch einmal auf <b>Installieren</b>.", "Tap <b>Add</b>.": "Tippe auf <b>Hinzufügen</b>.", "Open the menu of your browser.": "Öffne das Menü deines Browsers.", "Tap <b>Install</b>.": "Tippe auf <b>Installieren</b>.", "The app asks once for your name and your own password. Your progress is there again after that.": "Die App fragt einmal nach deinem Namen und deinem eigenen Passwort. Danach ist dein Stand wieder da.", "The app starts empty. To take your progress with you, use an account first, then sign in with it in the app.": "Die App startet leer. Damit dein Stand mitkommt, nutze zuerst ein Konto und melde dich dann in der App damit an.", "Name": "Name", "Your own password": "Dein eigenes Passwort", "At least 8 characters. Nobody can reset it, so keep it somewhere safe.": "Mindestens 8 Zeichen. Niemand kann es zurücksetzen, also bewahre es gut auf.", "Continue": "Weiter", "Start": "Loslegen", "Your progress was last stored {day} at {time}.": "Dein Stand wurde zuletzt am {day} um {time} gespeichert.", "Your progress is not stored yet.": "Dein Stand ist noch nicht gespeichert.", "There is no connection. Sign out later, so that nothing is lost.": "Keine Verbindung. Melde dich später ab, damit nichts verloren geht.", "Nothing is stored under this name and password yet. New here? Then tap Start. Otherwise check what you typed.": "Unter diesem Namen und Passwort ist noch nichts gespeichert. Neu hier? Dann tippe auf Loslegen. Sonst prüfe deine Eingabe.", "That did not work. Check your connection and try again.": "Das hat nicht geklappt. Prüfe deine Verbindung und versuch es noch einmal.", "Number {n} is under way": "Nummer {n} ist in Arbeit", "one more": "eins mehr", "one less": "eins weniger", "Tap what you want to crochet.": "Tippe an, was du häkeln möchtest.", "Piece": "Teil", "Pieces": "Teile", "Hook": "Nadel", "Yarn": "Garn", "Level": "Schwierigkeit", "Know before you start:": "Vor dem Anfangen wissen:", "make {n}": "{n}-mal häkeln", "One box for each finished piece:": "Ein Kästchen für jedes fertige Teil:", "For personal use only": "Nur für den privaten Gebrauch", "Without a connection, some drawings are missing in the PDF.": "Ohne Verbindung fehlen im PDF einige Zeichnungen.", "Download as PDF": "Als PDF herunterladen", "Making the PDF …": "Das PDF entsteht …", "The PDF is ready: tap to save": "Das PDF ist fertig: zum Sichern antippen", "The PDF did not work. Try again": "Das PDF hat nicht geklappt. Noch einmal versuchen", "{n} steps ticked off.": "{n} Schritte abgehakt.", "Tap a step when it is done.": "Tippe einen Schritt an, wenn er fertig ist.", "Start: {part}": "Anfangen: {part}", "No longer planned.": "Nicht mehr geplant.", "My account": "Mein Konto", "Your progress is only on this device.": "Dein Stand ist nur auf diesem Gerät.", "Your progress is only on this device, and Safari may delete it after a week without a visit.": "Dein Stand ist nur auf diesem Gerät, und Safari löscht ihn vielleicht nach einer Woche ohne Besuch.", "Keep it safe": "Sichern", "Not now": "Nicht jetzt", "Use an account": "Konto nutzen", "Sign out": "Abmelden", "Signed out.": "Abgemeldet.", "Signing out takes your progress off this device. It stays stored in your account.": "Beim Abmelden verschwindet dein Stand von diesem Gerät. In deinem Konto bleibt er gespeichert.", "With a name and a password of your own, your progress and notes are the same on all your devices.": "Mit einem Namen und einem eigenen Passwort sind dein Stand und deine Notizen auf allen deinen Geräten gleich.", "Hello {name}. Your progress is now the same on all your devices.": "Hallo {name}. Dein Stand ist jetzt auf allen deinen Geräten gleich.", "Show": "Zeigen", "Hide": "Verbergen", "Thank you!": "Danke!", "Open it on its own page": "Auf eigener Seite öffnen", "The form runs on Tally, and the data is stored in the EU.": "Das Formular läuft über Tally, die Daten liegen in der EU.", "Send a PDF, photos, a link or text. One of them is enough.": "Schick ein PDF, Fotos, einen Link oder Text. Eins davon reicht.", "Every row should be easy to read. Please cover private details, such as your address.": "Jede Reihe sollte gut lesbar sein. Bitte deck Privates ab, zum Beispiel deine Adresse.", "Your pattern has arrived. It is usually online in about 10 minutes. If something is unclear, you will find a question here.": "Deine Anleitung ist angekommen. Meist ist sie in etwa 10 Minuten online. Ist etwas unklar, findest du hier eine Frage.", "Your answer has arrived. The result will appear here.": "Deine Antwort ist angekommen. Das Ergebnis erscheint hier.", "We are checking what you sent. The result will appear here.": "Wir prüfen, was du geschickt hast. Das Ergebnis erscheint hier.", "A new pattern is online": "Eine neue Anleitung ist online", "New patterns are online": "Neue Anleitungen sind online", "{n} new patterns are online": "{n} neue Anleitungen sind online", "Show the names": "Namen zeigen", "Your pattern is online": "Deine Anleitung ist online", "Your patterns are online": "Deine Anleitungen sind online", "This pattern was here already": "Diese Anleitung war schon da", "These patterns were here already": "Diese Anleitungen waren schon da", "We can't add your pattern": "Deine Anleitung können wir nicht aufnehmen", "A question about: {name}": "Eine Frage zu: {name}", "Answer": "Antworten", "What we filled in:": "Was wir ergänzt haben:", "Change something": "Etwas ändern", "Tell us what should be different, or send a photo or PDF of the missing part.": "Schreib uns, was anders sein soll, oder schick ein Foto oder PDF vom fehlenden Teil.", "Tell us about a mistake, a step that is hard to understand, or a tip. If it is about another place, name the piece and the step.": "Schreib uns von einem Fehler, einem schwer verständlichen Schritt oder einem Tipp. Geht es um eine andere Stelle, nenne das Teil und den Schritt.", "Your message has arrived. We compare it with the pattern. Clear corrections are usually online soon; if something is unclear, it takes longer.": "Deine Nachricht ist angekommen. Wir vergleichen sie mit der Anleitung. Klare Korrekturen sind meist bald online; ist etwas unklar, dauert es länger."};
// English or German: as the device is set, unless someone switched on the start page. German texts are in de.json.
const language = (() => {
  let chosen = null;
  try { chosen = localStorage.getItem("crochet:language"); } catch { /* storage blocked: follow the device */ }
  return ["en", "de"].includes(chosen) ? chosen : /^de\b/i.test(navigator.language) ? "de" : "en";
})();
document.documentElement.lang = language;

// The text in the language of the page, with {names} filled in.
function t(text, values = {}) {
  const found = (language === "de" && german[text]) || text;
  return found.replace(/\{(\w+)\}/g, (all, name) => values[name] ?? all);
}

function switchLanguage() {
  try { localStorage.setItem("crochet:language", language === "de" ? "en" : "de"); } catch { return; }
  location.reload();
}

// The fixed parts of the page.
if (language === "de") {
  for (const element of document.querySelectorAll("[data-t]")) {
    if (!element.children.length) element.textContent = t(element.textContent);
    for (const name of ["aria-label", "title", "placeholder"]) {
      if (element.hasAttribute(name)) element.setAttribute(name, t(element.getAttribute(name)));
    }
  }
  for (const element of document.querySelectorAll("[data-de]")) element.innerHTML = element.dataset.de;
  const button = document.getElementById("language");
  button.textContent = "EN";
  button.lang = "en";
  button.title = button.ariaLabel = "In English";
}

// The site as an app on the Home Screen. Chrome and others on Android ask with their own window; on an iPhone only the person
// can do it, so the page "app" shows the steps. This runs first, because the browser offers its window only once and early.
const install = (() => {
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /Android/.test(navigator.userAgent);
  const isApp = Boolean(navigator.standalone) || matchMedia("(display-mode: standalone)").matches;
  // Whose steps to show. Checked against the help pages of the browsers in December 2026.
  const way = (() => {
    const has = (pattern) => pattern.test(navigator.userAgent);
    // Windows inside other apps, such as Instagram, cannot install anything.
    if (has(/FBAN|FBAV|Instagram|GSA\/|; wv\)/)) return "inside";
    if (apple) {
      if (has(/CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|Ddg|DuckDuckGo/)) return "apple";
      const version = Number(navigator.userAgent.match(/Version\/(\d+)/)?.[1]); // the version of the system is frozen there, this one is not
      return !version ? "inside" : version >= 27 ? "safari27" : version === 26 ? "safari26" : "safari";
    }
    return has(/SamsungBrowser/) ? "samsung" : has(/Firefox/) ? "firefox" : has(/EdgA|OPR|DuckDuckGo|Ddg/) ? "android" : "chrome";
  })();
  let offer = null;
  let changed = () => {};

  // Whether the app is on this device. Chrome on Android can tell. On Android the app shares the storage of its browser,
  // so it leaves a note there with the time each time it is opened. The note counts for 30 days or until the browser offers to install
  // again, because nobody tells when the app was removed. An iPhone app has its own storage, so Safari never knows.
  const note = "crochet:installed";
  const noted = () => { try { return Date.now() - Number(localStorage.getItem(note) || 0) < 30 * 86400000; } catch { return false; } };
  let installed = noted();
  function set(value) {
    try { if (value) localStorage.setItem(note, Date.now()); else localStorage.removeItem(note); } catch { /* storage blocked */ }
    installed = value;
    changed();
  }
  async function look() {
    if (!android) return;
    if (isApp) return set(true);
    if (noted() !== installed) { installed = noted(); changed(); }
    if (!navigator.getInstalledRelatedApps) return;
    try {
      const found = (await navigator.getInstalledRelatedApps()).length > 0;
      if (found !== installed && (found || way === "chrome")) set(found);
    } catch { /* not allowed here, such as in a frame */ }
  }
  let fresh = false; // just installed: Chrome needs a moment until it finds the app
  document.addEventListener("visibilitychange", () => { if (!document.hidden && !fresh) look(); });
  window.addEventListener("storage", (event) => { if (event.key === note && !isApp) look(); });
  look();

  window.addEventListener("beforeinstallprompt", (event) => { event.preventDefault(); if (isApp) return; offer = event; set(false); });
  window.addEventListener("appinstalled", () => { offer = null; fresh = true; setTimeout(() => { fresh = false; }, 60000); set(true); });
  return {
    apple, isApp, way,
    // On phones and tablets, in a browser. On a computer the browser's own menu is enough.
    get possible() { return (apple || android) && !isApp && !installed && window.top === window; },
    get offered() { return Boolean(offer); },
    onChange(action) { changed = action; },
    // True if the browser showed its window. It can do so only once for each offer.
    ask() {
      if (!offer) return false;
      offer.prompt();
      offer = null;
      return true;
    },
  };
})();

// Name and own password. Both stay on the device: together they make the address of an entry in the storage and the key that
// encrypts it. app.js keeps the progress there. A second entry, the "door", holds the key of the site, so that somebody with
// an account can open the site on a new device without the site password.
const people = (() => {
  const { sync } = JSON.parse(document.getElementById("data").textContent);
  const where = sync && `https://firestore.googleapis.com/v1/projects/${sync.project}/databases/(default)/documents/progress/`;
  const bytes = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
  const text = (data) => { let all = ""; for (const byte of data) all += String.fromCharCode(byte); return btoa(all); };
  const hex = (data) => [...data].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  const keyOf = (person) => crypto.subtle.importKey("raw", bytes(person.key), "AES-GCM", false, ["encrypt", "decrypt"]);

  async function identify(name, password) {
    // Capitals and extra spaces in the name do not count; the password counts exactly as typed.
    const who = `${name.trim().replace(/\s+/g, " ").toLowerCase()}\n${password}`.normalize("NFC");
    const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(who), "PBKDF2", false, ["deriveBits"]);
    const salt = new TextEncoder().encode(sync.salt);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 600000 }, material, 512));
    return { name: name.trim(), id: hex(bits.slice(0, 32)), key: text(bits.slice(32)) };
  }

  // An entry as { content, version }, or null if there is none.
  async function get(person) {
    const response = await fetch(where + person.id, { cache: "no-store" });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`storage: ${response.status}`);
    const entry = await response.json();
    const sealed = bytes(entry.fields.data.stringValue);
    const data = await crypto.subtle.decrypt({ name: "AES-GCM", iv: sealed.slice(0, 12) }, await keyOf(person), sealed.slice(12));
    return { content: JSON.parse(new TextDecoder().decode(data)), version: entry.updateTime };
  }

  // The answer of the storage. The condition is for entries that several devices change.
  async function put(person, content, condition = "") {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const data = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await keyOf(person), new TextEncoder().encode(JSON.stringify(content))));
    return fetch(`${where}${person.id}${condition && `?currentDocument.${condition}`}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fields: { data: { stringValue: text(new Uint8Array([...iv, ...data])) } } }),
    });
  }

  // The door has an address and a key of its own, made from those of the account.
  async function door(person) {
    const secret = await crypto.subtle.importKey("raw", bytes(person.key), "HKDF", false, ["deriveBits"]);
    const bits = new Uint8Array(await crypto.subtle.deriveBits(
      { name: "HKDF", hash: "SHA-256", salt: new Uint8Array(), info: new TextEncoder().encode("crochet door") }, secret, 512));
    return { id: hex(bits.slice(0, 32)), key: text(bits.slice(32)) };
  }

  return {
    possible: Boolean(where && window.crypto?.subtle),
    identify, get, put,

    // The key of the site from the door. Without a door: "" if there is an account, null if there is none.
    async siteKey(person) {
      const found = await get(await door(person));
      if (found) return found.content.site;
      return await get(person) ? "" : null;
    },

    // Stores the key that opened this device, once for each account and site password.
    async keepSiteKey(person) {
      try {
        const site = localStorage.getItem("crochet:key");
        const mark = `${person.id} ${site}`;
        if (!site || localStorage.getItem("crochet:door") === mark) return;
        if ((await put(await door(person), { site })).ok) localStorage.setItem("crochet:door", mark);
      } catch { /* no connection: the next visit tries again */ }
    },
  };
})();

// The password page. build.py encrypts everything else; this opens it and hands it to app.js.
// The button "Show" beside a password.
function showSecret(field) {
  const button = field.nextElementSibling;
  button.addEventListener("click", () => {
    const hidden = field.type === "password";
    field.type = hidden ? "text" : "password";
    button.textContent = hidden ? t("Hide") : t("Show");
  });
}

const lock = (() => {
  const { salt, rounds, nonce, data } = JSON.parse(document.getElementById("data").textContent);
  const bytes = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));

  async function keyFrom(password) {
    // Phones add capitals and spaces, so neither counts. build.py does the same.
    const text = new TextEncoder().encode(password.replace(/[\s-]+/g, "").toLowerCase());
    const material = await crypto.subtle.importKey("raw", text, "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: bytes(salt), iterations: rounds }, material, 256);
    return btoa(String.fromCharCode(...new Uint8Array(bits)));
  }

  async function content(key) {
    try {
      const opened = await crypto.subtle.importKey("raw", bytes(key), "AES-GCM", false, ["decrypt"]);
      const decrypt = (iv, sealed) => crypto.subtle.decrypt({ name: "AES-GCM", iv }, opened, sealed);
      const site = JSON.parse(new TextDecoder().decode(await decrypt(bytes(nonce), bytes(data))));
      return { ...site, decrypt }; // the pictures are files of their own
    } catch {
      return null;
    }
  }

  // Resolves with the content of the site: at once if this device knows the password, otherwise after it was entered.
  return async function open() {
    let key = null;
    try { key = localStorage.getItem("crochet:key"); } catch { /* storage blocked: ask each time */ }
    const known = key && await content(key);
    if (known) return known;
    const [page, form, field, wrong, once, own, name, secret, hint] = ["lock", "unlock", "password", "wrong", "once", "own", "own-name", "own-password", "own-hint"]
      .map((id) => document.getElementById(id));
    showSecret(field);
    showSecret(secret);
    let person = null; // signed in, but the door does not have the present password of the site yet
    const show = (mine) => { own.hidden = !mine; form.hidden = mine; (mine ? name : field).focus(); };
    if (people.possible) {
      for (const [id, mine] of [["to-own", true], ["to-site", false]]) {
        document.getElementById(id).hidden = false;
        document.getElementById(id).addEventListener("click", () => show(mine));
      }
    }
    page.hidden = false;
    return new Promise((resolve) => {
      function enter(key, found) {
        try {
          localStorage.setItem("crochet:key", key);
          // app.js fetches the progress. If somebody else is signed in here, they stay it, so that their progress does not get mixed.
          if (person && !localStorage.getItem("crochet:account")) localStorage.setItem("crochet:account", JSON.stringify(person));
        } catch { /* storage blocked: ask each time */ }
        page.hidden = true;
        resolve(found);
      }
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const button = form.querySelector("[type=submit]");
        button.disabled = true;
        wrong.hidden = true;
        const entered = await keyFrom(field.value);
        const found = await content(entered);
        button.disabled = false;
        if (found) return enter(entered, found);
        wrong.hidden = false;
        field.select();
      });
      own.addEventListener("submit", async (event) => {
        event.preventDefault();
        const button = own.querySelector("[type=submit]");
        button.disabled = true;
        hint.hidden = true;
        try {
          const who = await people.identify(name.value, secret.value);
          const site = await people.siteKey(who);
          if (site === null) hint.textContent = t("There is no account with this name and password. Check what you typed.");
          else {
            person = who;
            const found = site && await content(site);
            if (found) return enter(site, found);
            // The site password was changed, or the account was last used before the door existed.
            once.hidden = false;
            document.getElementById("to-own").hidden = true;
            show(false);
            return;
          }
        } catch {
          hint.textContent = t("That did not work. Check your connection and try again.");
        } finally {
          button.disabled = false;
        }
        hint.hidden = false;
      });
    });
  };
})();

// A pattern as a PDF to print or keep. It is made on the device, so that nothing readable leaves the password.
// The text uses Helvetica, which every PDF reader has. Drawings are placed as pictures.

// How wide each letter is, in thousandths of the type size, from space to ÿ in Windows-1252: regular and bold.
const letterWidths = [
  "278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584 350 556 350 222 556 333 1000 556 556 333 1000 667 333 1000 350 611 350 350 222 222 333 333 350 556 1000 333 1000 500 333 944 350 500 667 278 333 556 556 556 556 260 556 333 737 370 556 584 333 737 333 400 584 333 333 333 556 537 278 333 333 365 556 834 834 834 611 667 667 667 667 667 667 1000 722 667 667 667 667 278 278 278 278 722 722 778 778 778 778 778 584 778 722 722 722 722 667 667 611 556 556 556 556 556 556 889 500 556 556 556 556 278 278 278 278 556 556 556 556 556 556 556 584 611 556 556 556 556 500 556 500",
  "278 333 474 556 556 889 722 238 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 333 333 584 584 584 611 975 722 722 722 722 667 611 778 722 278 556 722 611 833 722 778 667 778 722 667 611 722 667 944 667 667 611 333 278 333 584 556 333 556 611 556 611 556 333 611 611 278 278 556 278 889 611 611 611 611 389 556 333 611 556 778 556 556 500 389 280 389 584 350 556 350 278 556 500 1000 556 556 333 1000 667 333 1000 350 611 350 350 278 278 500 500 350 556 1000 333 1000 556 333 944 350 500 667 278 333 556 556 556 556 280 556 333 737 370 556 584 333 737 333 400 584 333 333 333 611 556 278 333 333 365 556 834 834 834 611 722 722 722 722 722 722 1000 722 667 667 667 667 278 278 278 278 722 722 778 778 778 778 778 584 778 722 722 722 722 667 667 611 556 556 556 556 556 556 889 556 556 556 556 556 278 278 278 278 611 611 611 611 611 611 611 584 611 611 611 611 611 556 611 556",
].map((list) => list.split(" ").map(Number));

// Windows-1252 differs from Unicode between 128 and 159.
const letterCodes = new Map([..."€\u0081‚ƒ„…†‡ˆ‰Š‹Œ\u008dŽ\u008f\u0090‘’“”•–—˜™š›œ\u009džŸ"].map((letter, i) => [letter, 128 + i]));
const lettersOf = (text) => [...text.normalize("NFC").replaceAll("−", "–")].map((letter) => {
  const code = letterCodes.get(letter) || letter.codePointAt(0);
  return code >= 32 && code < 256 ? code : 63;
});
const widthOf = (text, size, bold) => lettersOf(text).reduce((sum, code) => sum + letterWidths[bold ? 1 : 0][code - 32], 0) * size / 1000;

// Pages of A4 in points, filled from top to bottom.
class Paper {
  constructor(title) {
    Object.assign(this, { title, width: 595, height: 842, margin: 45, bottom: 60, pages: [], images: [], color: "0 0 0" });
    this.turn();
  }
  get inner() { return this.width - 2 * this.margin; }
  turn() {
    this.pages.push([]);
    this.y = this.margin; // measured from the top
  }
  draw(command, page = this.pages.at(-1)) { page.push(command); }
  // Start a new page if the next piece does not fit on this one.
  need(height) {
    if (this.y + height > this.height - this.bottom && this.y > this.margin) this.turn();
  }
  // Break markup with <strong> or <b> into lines: [[{ text, bold }, ...], ...].
  lines(markup, size, width, allBold = false) {
    const words = [];
    const read = (node, bold) => {
      if (node.nodeType === Node.TEXT_NODE) words.push(...node.data.split(/(\s+)/).filter(Boolean).map((text) => ({ text: text.trim() ? text : " ", bold })));
      else node.childNodes.forEach((child) => read(child, bold || /^(B|STRONG)$/.test(child.nodeName)));
    };
    read(new DOMParser().parseFromString(markup, "text/html").body, allBold);
    const lines = [[]];
    let used = 0;
    for (const word of words) {
      const wide = widthOf(word.text, size, word.bold);
      if (used + wide > width && word.text !== " " && used) { lines.push([]); used = 0; }
      if (word.text === " " && !used) continue;
      lines.at(-1).push(word);
      used += wide;
    }
    return lines;
  }
  write(line, x, y, size, color = "0.13 0.12 0.14", page = undefined) {
    const runs = line.map(({ text, bold }) => `/F${bold ? 2 : 1} ${size} Tf <${lettersOf(text).map((code) => code.toString(16).padStart(2, "0")).join("")}> Tj`);
    this.draw(`BT ${color} rg ${x.toFixed(1)} ${(this.height - y).toFixed(1)} Td ${runs.join(" ")} ET`, page);
  }
  // A paragraph that may go over several pages.
  text(markup, { size = 10.5, x = 0, width = this.inner - x, bold = false, color, after = 6, mark = "" } = {}) {
    this.lines(markup, size, width, bold).forEach((line, i) => {
      this.need(size * 1.4);
      if (mark && !i) this.write([{ text: mark }], this.margin + x - 10, this.y + size, size, color);
      this.write(line, this.margin + x, this.y + size, size, color);
      this.y += size * 1.4;
    });
    this.y += after;
  }
  box(x, y, size = 9) { this.draw(`0.45 0.43 0.47 RG 0.8 w ${x.toFixed(1)} ${(this.height - y - size).toFixed(1)} ${size} ${size} re S`); }
  image(picture, x, y, width, height) {
    let index = this.images.indexOf(picture);
    if (index < 0) index = this.images.push(picture) - 1;
    this.draw(`q ${width.toFixed(1)} 0 0 ${height.toFixed(1)} ${x.toFixed(1)} ${(this.height - y - height).toFixed(1)} cm /I${index} Do Q`);
  }
  // The finished file.
  blob() {
    const parts = [];
    const places = [];
    let length = 0;
    const add = (data) => { const bytes = typeof data === "string" ? new TextEncoder().encode(data) : data; parts.push(bytes); length += bytes.length; };
    const object = (number, head, stream) => {
      places[number] = length;
      add(`${number} 0 obj\n${head}\n`);
      if (stream) { add("stream\n"); add(stream); add("\nendstream\n"); }
      add("endobj\n");
    };
    // 1 catalogue, 2 list of pages, 3 title, 4 and 5 fonts, then the pictures, then two objects for each page.
    const firstPage = 6 + this.images.length;
    add("%PDF-1.4\n");
    object(1, `<< /Type /Catalog /Pages 2 0 R /Lang (${language}) >>`);
    object(2, `<< /Type /Pages /Count ${this.pages.length} /Kids [${this.pages.map((_, i) => `${firstPage + 2 * i} 0 R`).join(" ")}] >>`);
    object(3, `<< /Title <FEFF${Array.from({ length: this.title.length }, (_, i) => this.title.charCodeAt(i).toString(16).padStart(4, "0")).join("")}> >>`);
    ["Helvetica", "Helvetica-Bold"].forEach((font, i) => object(4 + i, `<< /Type /Font /Subtype /Type1 /BaseFont /${font} /Encoding /WinAnsiEncoding >>`));
    this.images.forEach(({ bytes, width, height }, i) => object(6 + i, `<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${bytes.length} >>`, bytes));
    const pictures = this.images.map((_, i) => `/I${i} ${6 + i} 0 R`).join(" ");
    this.pages.forEach((commands, i) => {
      const content = new TextEncoder().encode(commands.join("\n"));
      object(firstPage + 2 * i, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${this.width} ${this.height}] /Contents ${firstPage + 2 * i + 1} 0 R /Resources << /Font << /F1 4 0 R /F2 5 0 R >> /XObject << ${pictures} >> >> >>`);
      object(firstPage + 2 * i + 1, `<< /Length ${content.length} >>`, content);
    });
    const start = length;
    add(`xref\n0 ${places.length}\n0000000000 65535 f \n${places.slice(1).map((place) => `${String(place).padStart(10, "0")} 00000 n \n`).join("")}`);
    add(`trailer\n<< /Size ${places.length} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${start}\n%%EOF\n`);
    return new Blob(parts, { type: "application/pdf" });
  }
}

// A drawing as a JPEG, sharp enough for paper. Without a connection there may be none.
async function forPaper(entry, points) {
  try {
    const { url, width, height } = await fetchPicture(entry.data, entry.kind);
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(points * 2.8);
    canvas.height = Math.round(canvas.width * height / width);
    const context = canvas.getContext("2d");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const jpeg = await new Promise((done) => { canvas.toBlob(done, "image/jpeg", 0.88); });
    return { bytes: new Uint8Array(await jpeg.arrayBuffer()), width: canvas.width, height: canvas.height };
  } catch {
    return null;
  }
}

// The whole pattern in the language, size and terms that are chosen on the page.
async function patternPdf(pattern) {
  const { size, parts } = overall(pattern, progressOf(pattern));
  const words = (markup) => new DOMParser().parseFromString(markup, "text/html").body.textContent;
  const paper = new Paper(words(pattern.title));
  let missing = false;
  const color = pattern.colour.match(/\w\w/g).map((pair) => (parseInt(pair, 16) / 255).toFixed(3)).join(" ");
  const grey = "0.4 0.38 0.42";
  const local = (text) => inTerms(fill(text, size));
  const heading = (text, room = 60) => { paper.need(room); paper.y += 8; paper.text(text, { size: 14, bold: true, color, after: 5 }); };
  const list = (items) => { items.forEach((item) => paper.text(local(item), { x: 12, after: 3, mark: "•" })); paper.y += 4; };
  // A row of small boxes, in groups of ten.
  const boxes = (count, x, width) => {
    const step = (i) => i * 12 + Math.floor(i / 10) * 6;
    const across = Math.max(10, Math.floor(width / 126) * 10);
    for (let i = 0; i < count; i += 1) {
      if (i % across === 0) { if (i) paper.y += 13; paper.need(13); }
      paper.box(x + step(i % across), paper.y, 8);
    }
    paper.y += 15;
  };

  // What it is.
  paper.text(pattern.title, { size: 22, bold: true, color, after: 4 });
  paper.text(pattern.intro, { after: 6 });
  const chosen = pattern.sizes[progressOf(pattern).size.choice || 0];
  const sizeText = pattern.grid ? [pattern.grid.axes.map(({ name }, i) => `${axisLabel(pattern, i)}: ${size.values[name]}`).join(", "), size.text].join(" · ")
    : chosen ? [...new Set([chosen.name, chosen.fits, size.text])].filter(Boolean).join(" · ") : size.text;
  const facts = [[t("Size"), sizeText], [t("Hook"), pattern.hook], [t("Yarn"), pattern.yarn], [t("Level"), pattern.level], ["Terms", language === "en" && terms.toUpperCase()]];
  for (const [name, value] of facts) if (value) paper.text(`<b>${name}:</b> ${value}`, { after: 1 });
  paper.y += 6;
  const cover = pattern.image && await forPaper(pattern.image, 330);
  if (pattern.image && !cover) missing = true;
  if (cover) {
    const scale = Math.min(330 / cover.width, 230 / cover.height);
    paper.need(cover.height * scale);
    paper.image(cover, paper.margin, paper.y, cover.width * scale, cover.height * scale);
    paper.y += cover.height * scale + 10;
  }
  // A warning about one row stands at that row.
  const atRows = parts.flatMap(({ part }) => part.rows).map((row) => row.doubt).filter(Boolean);
  const open = [...pattern.checks.doubts.filter((item) => !atRows.some((doubt) => item.endsWith(doubt))), ...pattern.unclear];
  heading(pattern.made ? t("Made and tested") : t("Not tested yet"));
  paper.text(pattern.made ? t("Somebody has made this from this page.") : t("Nobody has made this from this page yet. Calculation finds many mistakes, but only a finished piece shows that a pattern works."));
  if (open.length) { paper.text(t("Know before you start:"), { bold: true, after: 3 }); list(open); }
  if (pattern.materials.length) { heading(t("Materials")); list(pattern.materials); }
  if (pattern.gauge) { heading(t("Gauge")); paper.text(gaugeText(pattern)); }
  if (pattern.notes.length) { heading(t("Good to know")); list(pattern.notes); }

  // The stitch key in two columns.
  const names = shortsOf(pattern.abbreviations).map(stitchName);
  if (names.length) {
    heading(t("Stitches"));
    const half = Math.ceil(names.length / 2);
    const width = paper.inner / 2 - 12;
    for (let i = 0; i < half; i += 1) {
      const cells = [names[i], names[i + half]].map((name) => (name ? paper.lines(name, 10, width) : []));
      const height = Math.max(...cells.map((lines) => lines.length)) * 14;
      paper.need(height);
      cells.forEach((lines, column) => lines.forEach((line, j) => paper.write(line, paper.margin + column * (width + 24), paper.y + 10 + j * 14, 10)));
      paper.y += height;
    }
    paper.y += 6;
  }

  // The pieces, with the drawings beside their rows.
  const side = 120;
  const aside = async (pictures) => {
    const found = [];
    for (const entry of pictures) {
      const picture = await forPaper(entry, side);
      if (!picture) { missing = true; continue; }
      const scale = Math.min(side / picture.width, 125 / picture.height);
      const caption = entry.text ? paper.lines(inTerms(entry.text), 8, side) : [];
      found.push({ picture, width: picture.width * scale, height: picture.height * scale, caption, full: picture.height * scale + caption.length * 10.5 + 8 });
    }
    return found;
  };
  for (const { part, rows, copies } of parts) {
    const own = await aside(part.pictures);
    const first = own.length ? own : await aside(rows[0].pictures); // a title never stands alone at the end of a page
    heading(`${part.title}${copies > 1 ? ` (${t("make {n}", { n: copies })})` : ""}`, 90 + (copies > 1 ? 30 : 0) + first.reduce((sum, { full }) => (own.length ? Math.max(sum, full) : sum + full), 0));
    if (copies > 1 && copies <= 300) {
      paper.text(t("One box for each finished piece:"), { size: 9, color: grey, after: 2 });
      boxes(copies, paper.margin, paper.inner);
      paper.y += 4;
    }
    if (own.length) {
      paper.need(Math.max(...own.map(({ full }) => full)));
      own.slice(0, 3).forEach((figure, i) => place(figure, paper.margin + i * (side + 20)));
      paper.y += Math.max(...own.slice(0, 3).map(({ full }) => full)) + 4;
    }
    for (const row of rows) {
      const figures = await aside(row.pictures);
      const width = paper.inner - 18 - (figures.length ? side + 16 : 0);
      const lines = paper.lines(`${row.label ? `<b>${row.label}</b> ` : ""}${row.text}`, 10.5, width);
      const warn = row.doubt ? paper.lines(inTerms(row.doubt), 9, width - 10) : [];
      const many = row.length > 1 && row.length <= 300;
      const perLine = Math.max(10, Math.floor(width / 126) * 10);
      const tall = lines.length * 14.7 + warn.length * 12.6 + (warn.length ? 4 : 0) + (many ? Math.ceil(row.length / perLine) * 13 + 4 : 0);
      const beside = figures.reduce((sum, { full }) => sum + full, 0);
      paper.need(Math.max(Math.min(tall, 300), beside) + 8);
      const top = paper.y;
      const page = paper.pages.length;
      if (!many) paper.box(paper.margin, top + 2);
      const x = paper.margin + 18;
      for (const line of lines) { paper.need(14.7); paper.write(line, x, paper.y + 10.5, 10.5); paper.y += 14.7; }
      if (many) { paper.y += 3; boxes(row.length, x, width); }
      if (warn.length) {
        paper.y += 3;
        warn.forEach((line, i) => { if (!i) paper.write([{ text: "!", bold: true }], x, paper.y + 9, 9, "0.7 0.3 0"); paper.write(line, x + 10, paper.y + 9, 9, grey); paper.y += 12.6; });
      }
      if (figures.length && page === paper.pages.length) {
        let y = top;
        for (const figure of figures) { place(figure, paper.width - paper.margin - side, y); y += figure.full; }
        paper.y = Math.max(paper.y, y);
      }
      paper.y += 7;
    }
  }
  function place({ picture, width, height, caption }, x, y = paper.y) {
    paper.image(picture, x, y, width, height);
    caption.forEach((line, i) => paper.write(line, x, y + height + 10 + i * 10.5, 8, grey));
  }

  // At the foot of each page: what it is, its state and the page.
  const foot = [words(pattern.title), new Date().toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" }), pattern.personal && t("For personal use only")].filter(Boolean).join(" · ");
  paper.pages.forEach((page, i) => {
    const count = `${i + 1} / ${paper.pages.length}`;
    paper.write([{ text: foot }], paper.margin, paper.height - 30, 8, grey, page);
    paper.write([{ text: count }], paper.width - paper.margin - widthOf(count, 8), paper.height - 30, 8, grey, page);
  });
  if (missing) say(t("Without a connection, some drawings are missing in the PDF."));
  return paper.blob();
}

// Make the file, then hand it over: as a download, or on an iPhone or iPad with its own menu, which can also print.
async function savePdf(button, pattern) {
  const [name, file] = [button.textContent, button.pdf];
  try {
    if (!file) {
      button.disabled = true;
      button.textContent = t("Making the PDF …");
    }
    const title = new DOMParser().parseFromString(pattern.title, "text/html").body.textContent;
    const pdf = file || new File([await patternPdf(pattern)], `${title}.pdf`, { type: "application/pdf" });
    button.disabled = false;
    button.textContent = file ? t("Download as PDF") : name;
    button.pdf = null;
    if (install.apple && navigator.canShare?.({ files: [pdf] })) {
      try { await navigator.share({ files: [pdf] }); } catch (error) {
        // Safari wants a new tap when making the file took a while.
        if (error.name === "NotAllowedError") { button.pdf = pdf; button.textContent = t("The PDF is ready: tap to save"); }
      }
      return;
    }
    const link = Object.assign(document.createElement("a"), { href: URL.createObjectURL(pdf), download: pdf.name });
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
  } catch (error) {
    console.error(error);
    button.disabled = false;
    button.textContent = t("The PDF did not work. Try again");
  }
}

const $ = (id) => document.getElementById(id);
const site = await lock();
const patterns = site.patterns.map(inLanguage);
if (language === "de") patterns.sort((a, b) => a.title.localeCompare(b.title, "de"));
let open = null; // the pattern on screen
let openPart = null; // the name of the piece on screen, for patterns that have a page for each piece

const bytesOf = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
// Text in patterns is escaped by build.py. Everything a person types goes through this.
const escape = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// A pattern with its German texts, if it has them. Progress is stored under the English part names, so it is the same in both.
function inLanguage(pattern) {
  const { de, ...original } = pattern;
  const translated = language === "de" && Boolean(de);
  const captions = (list = []) => list.map((entry) => ({ ...entry, text: translated ? entry.de : entry.text }));
  const texts = translated ? de : {};
  return {
    ...original, ...texts, translated, original: pattern.title,
    category: word(pattern.category), group: pattern.category, tags: pattern.tags.map(word), level: word(pattern.level),
    sizes: pattern.sizes.map((size, i) => ({ ...size, ...texts.sizes?.[i] })),
    parts: pattern.parts.map((part, i) => ({
      ...part, title: texts.parts?.[i].name || part.name, pictures: captions(part.pictures),
      rows: part.rows.map((row, j) => ({ ...row, source: row.text, ...texts.parts?.[i].rows[j], pictures: captions(row.pictures) })),
    })),
    checks: Object.fromEntries(Object.entries(pattern.checks).map(([kind, items]) => [kind, items.map((item) => item[translated ? "de" : "en"])])),
  };
}
// Categories, tags, levels and the steps of the stitches: their German words are in site.yml.
function word(name) { return (language === "de" && site.german[name]) || name; }
const locale = language === "de" ? "de-DE" : "en-GB";
const number = (value) => value.toLocaleString(locale, { useGrouping: false });
// "round" within an English sentence, "Runde" within a German one.
const within = (text) => (language === "de" ? text : text.toLowerCase());
const kinds = { Round: [t("Round"), t("Rounds")], Row: [t("Row"), t("Rows")] };

// ---- What this browser remembers ----

const memory = {
  read(name) {
    try { return JSON.parse(localStorage.getItem(`crochet:${name}`)); } catch { return null; }
  },
  write(name, value) {
    try { localStorage.setItem(`crochet:${name}`, JSON.stringify(value)); return true; } catch { return false; }
  },
  remove(name) {
    try { localStorage.removeItem(`crochet:${name}`); } catch { /* storage blocked */ }
  },
};

// Progress of one pattern: rows done in each part, the part worked on last, repeats done in the current row,
// the day, the chosen size, the notes, and whether somebody plans to make it or wants to finish it by a certain day.
// 'marks' says where in the pattern the count of a part was, see marksOf.
function clean(saved) {
  const progress = { done: {}, last: null, repeats: 0, day: null, notes: "", size: {}, planned: false, deadline: null, marks: {} };
  if (!saved || typeof saved !== "object") return progress;
  for (const [part, count] of Object.entries(saved.done || {})) {
    if (Number.isInteger(count) && count > 0) progress.done[part] = count;
    const mark = saved.marks?.[part];
    if (progress.done[part] && Array.isArray(mark) && mark[0] > 0) progress.marks[part] = mark;
  }
  if (typeof saved.last === "string") progress.last = saved.last;
  if (Number.isInteger(saved.repeats) && saved.repeats > 0) progress.repeats = saved.repeats;
  if (Number.isFinite(saved.day) && saved.day > 0) progress.day = saved.day;
  if (typeof saved.notes === "string") progress.notes = saved.notes.slice(0, 50000);
  progress.planned = saved.planned === true;
  if (/^20\d\d-\d\d-\d\d$/.test(saved.deadline)) progress.deadline = saved.deadline;
  for (const key of ["gauge", "rowGauge", "width", "length"]) {
    const value = Number(saved.size?.[key]);
    if (value > 0 && value < 10000) progress.size[key] = value;
  }
  // The chosen named size, by its position, and the chosen one of several alternative parts.
  if (Number.isInteger(saved.size?.choice) && saved.size.choice >= 0) progress.size.choice = saved.size.choice;
  if (typeof saved.size?.pick === "string") progress.size.pick = saved.size.pick;
  return progress;
}
// Patterns get corrected while somebody is making them. So each count is stored with the steps that one piece had, and the
// last numbered step before the place, such as ["Round 7", 1 step further]. A longer or shorter piece then keeps the place.
const stepsOf = (rows) => rows.at(-1).start + rows.at(-1).length;
function marksOf(pattern, { done, size }) {
  const marks = {};
  for (const part of pattern.parts) {
    if (!done[part.name]) continue;
    const rows = rowsOf(part, sizeOf(pattern, size));
    const each = stepsOf(rows);
    const at = done[part.name] % each;
    const row = rows.findLast((entry) => entry.label && entry.start <= at);
    const inside = row && Math.min(at - row.start, row.length - 1);
    marks[part.name] = row ? [each, `${row.word} ${row.from + inside}`, at - row.start - inside] : [each];
  }
  return marks;
}
function keepPlace(pattern, progress) {
  for (const part of pattern.parts) {
    const [before, name, further] = progress.marks[part.name] || [];
    if (!before) continue;
    const rows = rowsOf(part, sizeOf(pattern, progress.size));
    const each = stepsOf(rows);
    if (each === before) continue;
    const count = progress.done[part.name];
    let at = count % before;
    if (at && name) {
      const row = rows.find((entry) => entry.label && Array.from({ length: entry.length }, (_, i) => `${entry.word} ${entry.from + i}`).includes(name));
      if (row) at = row.start + Number(name.split(" ")[1]) - row.from + further;
    }
    progress.done[part.name] = Math.floor(count / before) * each + Math.min(at, each - 1);
  }
  return progress;
}

// Kept here too, so that the page also works where the browser stores nothing.
let everything = {};
let lastSeen = null; // what was stored when this page looked last
let refused = false; // the browser did not store the last change, so this page knows more than the storage
// Another tab may have stored something while the phone let this one sleep. Returns whether there was anything new.
function reread() {
  let text = null;
  try { text = localStorage.getItem("crochet:progress"); } catch { /* storage blocked */ }
  if (text === lastSeen) return false;
  lastSeen = text;
  const stored = memory.read("progress");
  const valid = Object.fromEntries(Object.entries(stored && typeof stored === "object" ? stored : {}).filter(([, entry]) => entry && typeof entry === "object"));
  everything = refused ? mergeAll({}, everything, valid) : valid;
  return true;
}
function store() {
  refused = !memory.write("progress", everything);
  if (!refused) lastSeen = JSON.stringify(everything);
  return !refused;
}
const progressOf = (pattern) => keepPlace(pattern, clean(everything[pattern.id]));
function save(pattern, progress) {
  reread();
  // Later than the change before, also if that came from a device whose clock is fast.
  const changed = Math.max(Date.now(), timeOf(everything[pattern.id]) + 1);
  // Also when nothing is left of it, so that other devices learn that somebody started over.
  everything = { ...everything, [pattern.id]: { ...progress, marks: marksOf(pattern, progress), changed } };
  if (!store()) say(t("This browser does not save your progress."));
  account.changed();
}
// Undo takes back the steps only. Notes written in the meantime stay.
const putBack = (pattern, { done, last, repeats, day, marks }) => save(pattern, keepPlace(pattern, { ...progressOf(pattern), done, last, repeats, day, marks }));

// Before anything on the page reacts, it looks for what other tabs have stored.
for (const type of ["click", "input", "change", "keydown"]) document.addEventListener(type, reread, true);
function wake() {
  if (document.hidden) return;
  account.reread();
  if (reread()) showAgain();
}
document.addEventListener("visibilitychange", wake);
window.addEventListener("pageshow", ({ persisted }) => { if (persisted) wake(); });

// ---- Bringing two states together ----

const timeOf = (entry) => entry?.changed || entry?.day || 0;
const alike = (a, b) => a === b || Boolean(a && b && typeof a === "object" && typeof b === "object")
  && [...new Set([...Object.keys(a), ...Object.keys(b)])].every((key) => alike(a[key], b[key]));
// The time does not matter: the content is what must not get lost.
const alikeEntry = (a, b) => Boolean(a && b) && alike({ ...a, changed: 0 }, { ...b, changed: 0 });

// Notes that were changed in both places keep both texts.
function mergeNotes(before, mine, theirs) {
  if (mine.includes(theirs)) return mine;
  if (theirs.includes(mine)) return theirs;
  const start = mine.startsWith(before) && theirs.startsWith(before) ? before : "";
  return `${start}${theirs.slice(start.length).trimEnd()}\n${mine.slice(start.length)}`;
}

// One pattern on this device and elsewhere, with the state that both had last. What changed in one place only is taken from
// there. If the same thing changed in both, the further step counts, notes keep both texts, and otherwise the later change.
function merge(before, here, there) {
  if (!here || !there) return here || there;
  if (typeof there !== "object") return there; // not a pattern: something else that the account keeps
  const [old, mine, theirs] = [clean(before), clean(here), clean(there)];
  const theirsLater = timeOf(there) > timeOf(here);
  const later = (a, b) => (theirsLater ? b : a);
  const choose = (o, a, b, both = later) => (alike(a, b) || alike(b, o) ? a : alike(a, o) ? b : both(a, b));
  const merged = {
    done: {}, marks: {}, size: {},
    last: choose(old.last, mine.last, theirs.last), day: choose(old.day, mine.day, theirs.day, (a, b) => Math.max(a, b) || null),
    planned: choose(old.planned, mine.planned, theirs.planned), deadline: choose(old.deadline, mine.deadline, theirs.deadline),
    notes: choose(old.notes, mine.notes, theirs.notes, (a, b) => mergeNotes(old.notes, a, b)),
  };
  for (const key of Object.keys({ ...mine.size, ...theirs.size })) {
    const value = choose(old.size[key], mine.size[key], theirs.size[key]);
    if (value !== undefined) merged.size[key] = value;
  }
  for (const part of Object.keys({ ...mine.done, ...theirs.done })) {
    const [a, b] = [mine.done[part] || 0, theirs.done[part] || 0];
    // In pieces, as the steps may be those of two versions of the pattern.
    const pieces = (count, { marks }) => count / (mine.marks[part] && theirs.marks[part] ? marks[part][0] : 1);
    const count = choose(old.done[part] || 0, a, b, () => (pieces(a, mine) > pieces(b, theirs) ? a : b));
    const from = count === b ? theirs : mine;
    if (count) merged.done[part] = count;
    if (count && from.marks[part]) merged.marks[part] = from.marks[part];
  }
  // The repeats belong to one step, so they only count together with it.
  const [a, b] = [mine, theirs].map((side) => (side.last === merged.last && (side.done[side.last] || 0) === (merged.done[merged.last] || 0) ? side.repeats : null));
  merged.repeats = a === null || b === null ? a ?? b ?? 0 : choose(old.repeats, a, b, Math.max);
  const result = { ...(theirsLater ? there : here), ...merged };
  if (alikeEntry(result, { ...there, ...theirs })) return there;
  if (alikeEntry(result, { ...here, ...mine })) return { ...here, changed: Math.max(timeOf(here), timeOf(there) + 1) };
  return { ...result, changed: Math.max(timeOf(here), timeOf(there)) + 1 };
}
const mergeAll = (before, here, there) => Object.fromEntries(Object.keys({ ...there, ...here }).map((id) => [id, merge(before[id], here[id], there[id])]));

// For the account below: all progress, the state brought together with that of other devices, and an empty start.
const allProgress = () => { reread(); return everything; };
function takeAll(together) {
  const mine = Object.fromEntries(Object.entries(together).filter(([, entry]) => entry && typeof entry === "object"));
  if (alike(everything, mine)) return;
  everything = mine;
  store();
  showAgain();
}
function clearProgress() {
  everything = {};
  refused = false;
  memory.remove("progress");
  reread();
}

// ---- Progress on all devices of a person ----

// Optional: without it, everything stays in this browser. person.js turns name and password into an entry in the storage.
const account = (() => {
  let me = people.possible ? memory.read("account") : null; // { name, id, key, stored }
  let waiting = null;
  let running = null;
  let again = false;
  // What the storage had when this device was last connected: { id, version, progress, sending }. Without it nobody could tell which
  // device changed something. Kept here too, in case the browser does not store it.
  let synced = people.possible ? memory.read("synced") : null;

  async function get(person) {
    const entry = await people.get(person);
    return entry && { progress: entry.content, version: entry.version };
  }

  // Writes only if nobody else wrote in between. Returns the new version, or false if somebody did.
  async function put(person, progress, version) {
    const response = await people.put(person, progress, version ? `updateTime=${encodeURIComponent(version)}` : "exists=false");
    if ([400, 404, 409, 412].includes(response.status)) return false;
    if (!response.ok) throw new Error(`storage: ${response.status}`);
    return (await response.json()).updateTime;
  }

  // The state that this device and the storage had in common last.
  function common() {
    const stored = memory.read("synced");
    if (stored?.id === me.id && !(synced?.id === me.id && Date.parse(synced.version) > Date.parse(stored.version))) synced = stored;
    if (synced?.id === me.id) return synced.progress;
    // From before there was such a copy: what was not changed since the last connection.
    return Object.fromEntries(Object.entries(allProgress()).filter(([, entry]) => me.stored && timeOf(entry) <= me.stored));
  }

  async function exchange() {
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const person = me;
      const gone = () => { if (me?.id !== person.id) throw new Error("storage: somebody else"); };
      const stored = await get(person);
      gone();
      const there = stored?.progress || {};
      let before = common();
      if (synced?.id === me.id && synced.sending && alike(synced.sending, there)) before = there; // it arrived, only the answer did not
      const together = mergeAll(before, allProgress(), there);
      takeAll(together);
      let version = stored?.version;
      if (!stored || !alike(together, there)) {
        synced = { version, ...synced, id: me.id, progress: before, sending: together };
        memory.write("synced", synced);
        version = await put(person, together, version);
      }
      if (!version) continue;
      gone();
      common(); // another tab may have been faster
      if (!(synced?.id === me.id && Date.parse(synced.version) > Date.parse(version))) {
        synced = { id: me.id, version, progress: together };
        memory.write("synced", synced);
      }
      me = { ...me, stored: Date.now() };
      memory.write("account", me);
      people.keepSiteKey(me);
      return;
    }
    throw new Error("storage: busy");
  }
  // Whether something on this device is not in the storage yet, also from another tab.
  const unsent = () => { const [here, there] = [allProgress(), common()]; return Object.keys(here).some((id) => !alikeEntry(here[id], there[id])); };
  function forget() {
    me = null;
    synced = null;
    memory.remove("account");
    memory.remove("synced");
  }

  // True if everything is stored.
  async function sync() {
    clearTimeout(waiting);
    waiting = null;
    if (!me) return false;
    if (running) { again = true; return running; }
    running = (async () => {
      try {
        do { again = false; await exchange(); } while (again && me);
        return true;
      } catch {
        return false; // no connection: the next change, visit or connection tries again
      } finally {
        running = null;
      }
    })();
    return running;
  }

  if (people.possible) {
    document.addEventListener("visibilitychange", () => { if (document.hidden ? waiting : me) sync(); });
    window.addEventListener("online", sync);
  }

  return {
    possible: people.possible,
    get me() { return me; },
    sync,
    reread() { me = people.possible ? memory.read("account") : null; if (me && memory.read("synced")?.id !== me.id) synced = null; },
    // Shortly after the last tap, so that counting does not store every single repeat.
    changed() {
      if (!me) return;
      clearTimeout(waiting);
      waiting = setTimeout(sync, 3000);
    },
    // "new" if nothing is stored under this name and password yet: it may be a typing mistake.
    async signIn(name, password, create) {
      const person = await people.identify(name, password);
      if (!create && !await get(person)) return "new";
      forget();
      me = person;
      memory.write("account", me);
      if (await sync()) return "done";
      forget();
      throw new Error("storage: not stored");
    },
    // Takes the progress off this device, so that it does not get mixed with that of the next person.
    async signOut() {
      for (let attempt = 0; attempt === 0 || unsent(); attempt += 1) if (attempt > 4 || !await sync() || !me) return false;
      forget();
      clearProgress();
      return true;
    },
  };
})();

// ---- Sizes ----

const round = (value) => (value < 10 ? Math.round(value * 2) / 2 : Math.round(value));
const fit = (wanted, step, plus) => Math.max(1, Math.round((wanted - plus) / step)) * step + plus;

const axisLabel = (pattern, i) => pattern.labels?.[i] || pattern.grid.axes[i].label;

function sizeOf(pattern, chosen) {
  const { flat } = pattern;
  const named = pattern.sizes[chosen.choice] || pattern.sizes[pattern.grid?.original || 0];
  const gauge = chosen.gauge || pattern.gauge;
  const wider = pattern.gauge ? pattern.gauge / gauge : 1; // how much bigger each stitch is
  if (pattern.grid) {
    const sides = Object.values(named.measures);
    const text = sides.length ? `${sides.join(" × ")} cm` : pattern.grid.axes.map(({ name }, i) => `${named.values[name]} ${axisLabel(pattern, i)}`).join(", ");
    return { values: named.values, text, shapes: named.shapes };
  }
  if (!flat) {
    const measures = Object.entries(pattern.measures).map(([name, cm]) => `${number(round(cm * wider))} cm ${word(name)}`);
    return { values: { ...named?.values }, shapes: named?.shapes, text: measures.join(", ") || named?.name || "", yarn: pattern.yarnLength && pattern.yarnLength * wider };
  }
  const rowGauge = chosen.rowGauge || pattern.rowGauge;
  const width = chosen.width || flat.stitches / pattern.gauge * 10;
  const length = chosen.length || flat.rows / pattern.rowGauge * 10;
  const stitches = fit(width / 10 * gauge, flat.multiple, flat.plus);
  const rows = fit(length / 10 * rowGauge, flat.row_multiple, flat.row_plus);
  return {
    values: { ...named?.values, stitches, rows }, stitches, rows, width: round(width), length: round(length),
    text: `${number(round(stitches / gauge * 10))} × ${number(round(rows / rowGauge * 10))} cm`,
    yarn: pattern.yarnLength && pattern.yarnLength * wider * (stitches * rows) / (flat.stitches * flat.rows),
  };
}

// Patterns are written in US terms. In UK terms the same words mean other stitches, so all are swapped in one go.
let terms = language === "en" && memory.read("terms") === "uk" ? "uk" : "us";
const toUk = { skip: "miss" };
for (const [short, { us, uk, uk_name: ukName }] of Object.entries(site.abbreviations)) {
  if (uk) { toUk[short] = uk; toUk[us] = ukName; }
}
const ukPattern = new RegExp(`\\b(${Object.keys(toUk).sort((a, b) => b.length - a.length).join("|")})\\b`, "gi");
function inTerms(text) {
  if (terms === "us") return text;
  return text.replace(ukPattern, (word) => {
    const other = toUk[word.toLowerCase()];
    return /^[A-Z]/.test(word) ? other[0].toUpperCase() + other.slice(1) : other;
  });
}

const fill = (text, size) => text.replace(/\{(\w+)([+-]\d+)?\}/g, (_, name, extra) => size.values[name] + Number(extra || 0));

// The rows of a part with their numbers worked out. "Rounds 5-10" is one entry that takes six ticks.
function rowsOf(part, size) {
  let start = 0;
  return part.rows.map((row) => {
    const from = row.label && Number(fill(row.from, size));
    const to = row.label && Number(fill(row.to, size));
    const length = row.label ? Math.max(1, to - from + 1) : 1;
    const label = !row.label ? "" : length > 1 ? `${kinds[row.label][1]} ${from}–${to}` : `${kinds[row.label][0]} ${from}`;
    const entry = { ...row, from, to, length, label, kind: kinds[row.label]?.[0], word: row.label, start, text: inTerms(fill(row.text, size)), doubt: row.doubt && fill(row.doubt, size) };
    start += length;
    return entry;
  });
}

function partState(part, progress, size) {
  const rows = rowsOf(part, size);
  const each = rows.at(-1).start + rows.at(-1).length;
  const copies = Number(fill(part.copies, size));
  const total = each * copies;
  const done = Math.min(progress.done[part.name] || 0, total);
  const copy = Math.min(Math.floor(done / each), copies - 1);
  return { part, copies, rows, each, total, done, copy, inCopy: done - copy * each };
}

function overall(pattern, progress) {
  const size = sizeOf(pattern, progress.size);
  const choices = pattern.parts.filter((part) => part.choice);
  const picked = choices.find((part) => part.name === progress.size.pick) || choices[0];
  const parts = pattern.parts.filter((part) => !part.choice || part === picked).map((part) => partState(part, progress, size));
  const total = parts.reduce((sum, state) => sum + state.total, 0);
  const done = parts.reduce((sum, state) => sum + state.done, 0);
  // Carry on with the part worked on last, then with the first unfinished one.
  const next = parts.find((state) => state.part.name === progress.last && state.done < state.total)
    || parts.find((state) => state.done < state.total);
  const percent = done === total ? 100 : Math.min(99, Math.ceil(done / total * 100));
  return { size, parts, total, done, next, percent };
}

// The year only where it could be unclear.
const day = (time) => new Date(time).toLocaleDateString(locale, {
  day: "numeric", month: "long", ...(Math.abs(new Date(time) - new Date()) > 300 * 86400000 && { year: "numeric" }),
});

// A deadline is a day such as 2027-01-31, without a time.
function dayOf(deadline) {
  const [year, month, date] = deadline.split("-").map(Number);
  return new Date(year, month - 1, date);
}
const daysLeft = (deadline) => Math.round((dayOf(deadline) - new Date().setHours(0, 0, 0, 0)) / 86400000);
function dueText(deadline) {
  const days = daysLeft(deadline);
  if (days > 1) return t("{n} days left", { n: days });
  return days === 1 ? t("Due tomorrow") : days === 0 ? t("Due today") : days === -1 ? t("Due yesterday") : t("{n} days late", { n: -days });
}
const shortDay = (time) => new Date(time).toLocaleDateString(locale, { day: "numeric", month: "short" }); // stays on one line of a card
const dueHtml = (deadline) => `<span class="due${daysLeft(deadline) <= 7 ? " soon" : ""}">${t("By {day}", { day: shortDay(dayOf(deadline)) })} · <b>${dueText(deadline)}</b></span>`;

// "Octagon 3 of 12, round 5"
function place(state) {
  const row = state.rows.find((entry) => state.inCopy < entry.start + entry.length);
  const piece = state.copies > 1 ? ` ${t("{n} of {total}", { n: state.copy + 1, total: state.copies })}` : "";
  return `${state.part.title}${piece}${row.label ? `, ${within(row.kind)} ${row.from + state.inCopy - row.start}` : ""}`;
}

// "3 of 16, round 5", where the piece is already named
const placeIn = (state) => place({ ...state, part: { ...state.part, title: "" } }).replace(/^[ ,]+/, "") || state.part.title;

// ---- Pictures of where you are ----

const corners = (n, x, y, radius) => Array.from({ length: n }, (_, i) => {
  const angle = (i + (n === 4 ? 0 : 0.5)) * 2 * Math.PI / n;
  const far = radius / Math.cos(Math.PI / n);
  return `${(x + far * Math.cos(angle)).toFixed(2)},${(y + far * Math.sin(angle)).toFixed(2)}`;
}).join(" ");
const outline = (n, x, y, radius, kind) => (n ? `<polygon points="${corners(n, x, y, radius)}" class="${kind}"/>`
  : `<circle cx="${x}" cy="${y}" r="${radius}" class="${kind}"/>`);

// One motif with a ring for each round.
function ringPicture(state) {
  const { rings } = state.part;
  if (!rings) return "";
  const finished = state.rows.reduce((sum, row) => sum + (row.label ? Math.max(0, Math.min(row.length, state.inCopy - row.start)) : 0), 0);
  let radius = 0;
  const drawn = rings.heights.map((height, i) => {
    radius += height;
    return outline(rings.corners, 0, 0, radius, i < finished ? "done" : i === finished ? "now" : "later");
  }).reverse();
  const edge = (rings.corners === 4 ? radius * Math.SQRT2 : radius) + 0.4;
  return `<svg class="where" viewBox="${-edge} ${-edge} ${2 * edge} ${2 * edge}" role="img" aria-label="${t("{n} of {total} rounds done", { n: finished, total: rings.heights.length })}">${drawn.join("")}</svg>`;
}

// The whole piece: what is finished is filled, the piece under way is highlighted.
function wholePicture(pattern, { size, parts, next }) {
  const { map } = pattern;
  if (!map) return "";
  const find = (name) => parts.find((state) => state.part.name === name);
  const kind = (state, i) => (Math.floor(state.done / state.each) > i ? "done" : state === next && i === state.copy ? "now" : "later");
  let shapes = "";
  let box = "";
  if (map.tiles) {
    const { across, down } = size.values;
    const [tiles, gaps, edges, corner] = [map.tiles, map.gaps, map.edges, map.corners].map((name) => name && find(name));
    const place = (state, i, columns, offset, n, radius) => {
      const [x, y] = [(i % columns) * 2 + offset, Math.floor(i / columns) * 2 + offset];
      const inner = kind(state, i) === "now" ? outline(n, x, y, radius * state.inCopy / state.each, "done") : "";
      return { x, y, n, radius, html: outline(n, x, y, radius, kind(state, i)) + inner };
    };
    // A square on its corner: its sides are as long as those of the octagons around it.
    const list = [...Array.from({ length: tiles.copies }, (_, i) => place(tiles, i, across, 1, 8, 1)),
      ...(gaps ? Array.from({ length: gaps.copies }, (_, i) => place(gaps, i, across - 1, 2, 4, Math.SQRT2 - 1)) : [])];
    // Half and quarter squares along the sides: top, right, bottom, left.
    const [wide, high, r] = [across * 2, down * 2, 2 - Math.SQRT2];
    const along = (count) => Array.from({ length: count - 1 }, (_, i) => (i + 1) * 2);
    const triangle = (state, points, i) => `<polygon points="${points.map((point) => point.map((value) => value.toFixed(2)).join()).join(" ")}" class="${kind(state, i)}"/>`;
    const halves = !edges ? [] : [...along(across).map((x) => [[x - r, 0], [x + r, 0], [x, r]]), ...along(down).map((y) => [[wide, y - r], [wide, y + r], [wide - r, y]]),
      ...along(across).map((x) => [[x - r, high], [x + r, high], [x, high - r]]), ...along(down).map((y) => [[0, y - r], [0, y + r], [r, y]])];
    const quarters = !corner ? [] : [[0, 0, 1, 1], [wide, 0, -1, 1], [wide, high, -1, -1], [0, high, 1, -1]].map(([x, y, dx, dy]) => [[x, y], [x + dx * r, y], [x, y + dy * r]]);
    const triangles = halves.map((points, i) => triangle(edges, points, i)).join("") + quarters.map((points, i) => triangle(corner, points, i)).join("");
    const borders = parts.filter((state) => map.border.includes(state.part.name));
    const edge = borders.includes(next) ? "now" : borders.length && borders.every((state) => state.done === state.total) ? "done" : "";
    shapes = (edge ? `<g class="edge ${edge}">${list.map((tile) => outline(tile.n, tile.x, tile.y, tile.radius, "")).join("")}</g>` : "") + list.map((tile) => tile.html).join("") + triangles;
    box = `-.3 -.3 ${across * 2 + 0.6} ${down * 2 + 0.6}`;
  } else if (map.rows) {
    const state = find(map.rows);
    const width = 100;
    const height = 100 * size.length / size.width;
    const row = state.rows.reduce((sum, entry) => sum + (entry.label ? Math.max(0, Math.min(entry.length, state.inCopy - entry.start)) : 0), 0);
    const done = state.done === state.total ? height : height * row / size.rows;
    const line = Math.max(height / size.rows, 1.5);
    shapes = `<rect width="${width}" height="${height}" class="later"/><rect y="${height - done}" width="${width}" height="${done}" class="done"/>
      ${done < height ? `<rect y="${Math.max(0, height - done - line)}" width="${width}" height="${line}" class="now"/>` : next ? `<rect width="${width}" height="${height}" class="outer"/>` : ""}`;
    box = `-3 -3 ${width + 6} ${height + 6}`;
  } else {
    const drawn = map.shapes === true ? size.shapes : map.shapes;
    const [left, right, top, bottom] = Object.values(drawn).flat().reduce(([l, r, t, b], [type, ...given]) => {
      const [x, y, w, h] = given.map(Number);
      const [x0, y0, x1, y1] = type === "rect" ? [x, y, x + w, y + h] : [x - w, y - h, x + w, y + h];
      return [Math.min(l, x0), Math.max(r, x1), Math.min(t, y0), Math.max(b, y1)];
    }, [Infinity, -Infinity, Infinity, -Infinity]);
    shapes = Object.entries(drawn).map(([name, list]) => list.map(([type, a, b, c, d], i) => {
      const attributes = type === "rect" ? `x="${a}" y="${b}" width="${c}" height="${d}" rx="2"` : `cx="${a}" cy="${b}" rx="${c}" ry="${d}"`;
      return `<${type} ${attributes} class="${kind(find(name), i)}"/>`;
    }).join("")).join("");
    box = `${left - 2} ${top - 2} ${right - left + 4} ${bottom - top + 4}`;
  }
  return `<svg class="where whole" viewBox="${box}" role="img" aria-label="${t("Picture of the whole piece")}">${shapes}</svg>`;
}

function whereHtml(pattern, state, { onlyWhole, onlyRing } = {}) {
  const whole = onlyRing ? "" : wholePicture(pattern, state);
  const ring = state.next && !onlyWhole ? ringPicture(state.next) : "";
  if (!whole && !ring) return "";
  const { next } = state;
  const figures = [whole && `<figure>${whole}<figcaption>${next ? t("The whole piece") : t("Finished")}</figcaption></figure>`,
    ring && `<figure>${ring}<figcaption>${next.part.title}${next.copies > 1 ? ` ${next.copy + 1}` : ""}</figcaption></figure>`].filter(Boolean);
  return `<div class="pictures">${figures.join("")}</div>
    <p class="key"><span class="done">${t("Done")}</span><span class="now">${t("You are here")}</span><span class="later">${t("Still to do")}</span></p>
    ${whole && pattern.map?.tiles ? `<p class="soft">${t("Pieces are filled in the order you count them. Where each one goes is up to you.")}</p>` : ""}`;
}

// A crochet chain that comes out of a ball of yarn: worked stitches in full colour, the others pale.
const ball = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15"/><path d="M5 13Q14 4 24 7M4 19Q15 8 28 13M7 25Q17 13 29 19M14 29Q13 22 19 18M21 28Q21 24 24 21"/></svg>';
$("mode-bar").innerHTML = ball;
const bar = (percent) => `<div class="stitches" style="--p:${percent}%" role="progressbar" aria-label="${t("Progress")}" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">${ball}</div>`;

// A word of encouragement that fits how far somebody is. It changes with every few steps and every day.
function saying(percent) {
  const lines = sayings[language][percent === 100 ? "done" : percent >= 75 ? "late" : percent >= 25 ? "middle" : percent > 0 ? "early" : "start"];
  return `<span class="saying">${lines[(Math.floor(percent / 5) + new Date().getDate()) % lines.length]}</span>`;
}

// ---- Start page ----

let category = "";
let listScroll = 0;

// Pictures are encrypted files of their own. Each is loaded when it comes near the screen, and kept until the page closes.
const loaded = new Map(); // name: { url, width, height }
const near = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) if (isIntersecting) { near.unobserve(target); loadPicture(target); }
}, { rootMargin: "600px" });
async function fetchPicture(name, kind) {
  if (!loaded.has(name)) {
    let url = name;
    if (!name.startsWith("data:")) {
      const response = await fetch(`pictures/${name}.bin`);
      if (!response.ok) throw new Error(response.status);
      const sealed = new Uint8Array(await response.arrayBuffer());
      url = URL.createObjectURL(new Blob([await site.decrypt(sealed.slice(0, 12), sealed.slice(12))], { type: kind }));
    }
    const probe = new Image();
    probe.src = url;
    await probe.decode();
    loaded.set(name, { url, width: probe.naturalWidth, height: probe.naturalHeight });
  }
  return loaded.get(name);
}
async function loadPicture(image) {
  try {
    const { url, width, height } = await fetchPicture(image.dataset.name, image.dataset.kind);
    Object.assign(image, { src: url, width, height });
  } catch {
    image.closest("figure, .thumb, .preview")?.classList.add("missing"); // no connection: the text is enough to go on
  }
}
function img(entry, alt = "") {
  if (entry.data.startsWith("data:")) return `<img src="${entry.data}" alt="${alt}">`;
  const known = loaded.get(entry.data);
  return known ? `<img src="${known.url}" width="${known.width}" height="${known.height}" alt="${alt}">` : `<img data-name="${entry.data}" data-kind="${entry.kind}" alt="${alt}">`;
}
// Call it after new content with pictures.
const showPictures = (element) => element.querySelectorAll("img[data-name]:not([src])").forEach((image) => near.observe(image));
const figures = (list) => (list.length ? `<div class="photos">${list.map((entry) => `<figure>${img(entry, "")}<figcaption>${inTerms(entry.text)}</figcaption></figure>`).join("")}</div>` : "");
const picture = (pattern) => (pattern.image ? img(pattern.image) : "");
const plain = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// "6 mm" stays on one line.
const together = (text) => text.replace(/(\d) (mm|cm|m|g)\b/g, "$1\u00a0$2");

// The icon of the account: a person, or the first letter of the name of whoever is signed in.
function showPerson() {
  $("person").classList.toggle("known", Boolean(account.me));
  $("initial").textContent = account.me ? [...account.me.name][0].toUpperCase() : "";
  // A dot while there is progress that is only on this device.
  $("person").classList.toggle("only-here", onlyHere());
  $("person").title = $("person").ariaLabel = onlyHere() ? `${t("My account")}: ${onlyHereText}` : t("My account");
}

// Safari deletes what a website saved after seven days of use without a visit, but not for sites on the Home Screen.
const needsHomeScreen = install.apple && !install.isApp && window.top === window;

// Without an account, progress is only on this device. Say so once there is something to lose, and only once more after "Not now".
const stepsDone = () => Object.values(everything).reduce((sum, saved) => sum + Object.values(clean(saved).done).reduce((all, count) => all + count, 0), 0);
const onlyHere = () => account.possible && !account.me && stepsDone() > 0;
const onlyHereText = needsHomeScreen ? t("Your progress is only on this device, and Safari may delete it after a week without a visit.") : t("Your progress is only on this device.");
function tellSafe() {
  if (!onlyHere()) return false;
  const later = memory.read("later"); // how often somebody said "Not now", and after how many steps
  return stepsDone() >= (!later ? 10 : later.times === 1 ? later.steps + 100 : Infinity);
}

function showList() {
  $("tabs").innerHTML = [["", ""], ...Object.entries(site.categories)].map(([name, colour]) =>
    `<button type="button" ${colour && `style="--k:${colour}"`} data-category="${escape(name)}" aria-pressed="${name === category}">${escape(word(name)) || t("All")}</button>`).join("");
  const terms = plain($("search").value).split(/\s+/).filter(Boolean);
  const found = patterns.filter((pattern) => {
    const words = plain([pattern.title, pattern.original, pattern.category, pattern.intro, pattern.level, pattern.yarn, ...pattern.tags].join(" "));
    return (!category || pattern.group === escape(category)) && terms.every((term) => words.includes(escape(term)));
  });
  // Each pattern that somebody makes or plans is in one place only: under its deadline if it has one.
  const mine = found.map((pattern) => ({ pattern, progress: progressOf(pattern), state: overall(pattern, progressOf(pattern)) })).filter(({ state }) => state.next || state.done);
  const finished = mine.filter(({ state }) => !state.next).sort((a, b) => (b.progress.day || 0) - (a.progress.day || 0));
  const due = mine.filter(({ progress, state }) => progress.deadline && state.next).sort((a, b) => a.progress.deadline.localeCompare(b.progress.deadline));
  const started = mine.filter(({ progress, state }) => !progress.deadline && state.done && state.next).sort((a, b) => (b.progress.day || 0) - (a.progress.day || 0));
  const planned = mine.filter(({ progress, state }) => !progress.deadline && !state.done && progress.planned);
  const projects = [...due, ...started, ...planned, ...finished].map(({ pattern }) => pattern);
  const others = found.filter((pattern) => !projects.includes(pattern));
  const card = (pattern) => {
    const progress = progressOf(pattern);
    const state = overall(pattern, progress);
    const mine = projects.includes(pattern);
    const status = !state.next ? "" : state.done ? `<span><b>${t("{n}%", { n: state.percent })}</b> · ${place(state.next).replace(/ (\d+)$/, "\u00a0$1")}</span>` : `<span>${t("Not started yet")}</span>`;
    const due = progress.deadline && state.next ? dueHtml(progress.deadline) : "";
    // Only what every pattern has, so that all cards look alike. Yarn, hook and size are on the pattern's page.
    return `<li class="card" style="--k:${pattern.colour}"><a href="#${pattern.id}">
      <span class="text"><strong>${pattern.title}</strong>${mine ? status + due : `<span>${pattern.level}</span>${pattern.made ? `<b>${t("Made and tested")}</b>` : ""}`}</span>
      <span class="preview">${picture(pattern)}</span>
      ${state.done ? bar(state.percent) : ""}</a></li>`;
  };
  $("projects").hidden = !projects.length;
  // For the project that was worked on last.
  const latest = [...due, ...started, ...planned].sort((a, b) => (b.progress.day || 0) - (a.progress.day || 0))[0] || finished[0];
  $("safe").hidden = !tellSafe();
  showPerson();
  $("saying").innerHTML = latest ? saying(latest.state.percent) : "";
  $("groups").innerHTML = [[t("With a deadline"), due], [t("In progress"), started], [t("Planned"), planned], [t("Finished"), finished]].filter(([, list]) => list.length)
    .map(([title, list]) => `<section><h3>${title}</h3><ul class="cards">${list.map(({ pattern }) => card(pattern)).join("")}</ul></section>`).join("");
  $("cards").innerHTML = others.map(card).join("");
  showPictures($("list"));
  $("count").textContent = others.length ? t(projects.length ? (others.length === 1 ? "{n} more pattern" : "{n} more patterns") : others.length === 1 ? "{n} pattern" : "{n} patterns", { n: others.length })
    : found.length ? "" : terms.length ? t("No pattern matches your search.") : t("There are no patterns here yet.");
}

$("subtitle").textContent = word(site.subtitle);
$("safe-text").textContent = onlyHereText;
$("safe-later").addEventListener("click", () => { memory.write("later", { times: (memory.read("later")?.times || 0) + 1, steps: stepsDone() }); $("safe").hidden = true; });
$("person").hidden = !account.possible;
$("send-pattern").hidden = !site.send;
$("install").hidden = !install.possible;
install.onChange(() => {
  $("install").hidden = !install.possible;
  if (location.hash !== "#app") return;
  if (install.possible) showInstall(); // now with the button
  else location.hash = "";
});
window.addEventListener("appinstalled", () => setTimeout(() => say(t("The app is on your Home Screen now.")), 300)); // after the change of page
$("install").addEventListener("click", (event) => { if (install.ask()) event.preventDefault(); });
showPerson();
appearance.show();
$("language").addEventListener("click", () => { uploads.keep(); switchLanguage(); });
$("dark").addEventListener("click", appearance.change);
$("search").addEventListener("input", showList);
$("search").addEventListener("keydown", (event) => { if (event.key === "Enter") event.target.blur(); });
$("tabs").addEventListener("click", (event) => {
  const tab = event.target.closest("button");
  if (!tab) return;
  category = tab.dataset.category;
  showList();
  $("tabs").querySelector('[aria-pressed="true"]').focus();
});

// ---- Pattern page ----

const arrowTo = (address, name) => `<a class="arrow" href="#${address}" aria-label="${name}" title="${name}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a>`;
const arrow = arrowTo("", t("All patterns"));
// From a piece to its pattern, or from the feedback form to where somebody was.
const backTo = (pattern, part) => arrowTo(pattern.id + (part ? `/${pattern.parts.indexOf(part) + 1}` : ""), part ? part.title : pattern.title);

function field(id, label, value, step = 1) {
  return `<label for="${id}">${label}<input id="${id}" type="number" inputmode="decimal" min="1" step="${step}" value="${value}"></label>`;
}

// The buttons for the number of pieces, such as octagons across and down. Everything else follows from it.
function gridChoice(pattern, progress) {
  const { axes, original } = pattern.grid;
  const { values } = pattern.sizes[progress.size.choice] || pattern.sizes[original];
  return axes.map(({ name, from, to }, i) => `<div class="step"><span>${axisLabel(pattern, i)}</span>
    <button type="button" data-axis="${name}" data-step="-1" aria-label="${axisLabel(pattern, i)}: ${t("one less")}" ${values[name] === from ? "disabled" : ""}>−</button>
    <b>${values[name]}</b>
    <button type="button" data-axis="${name}" data-step="1" aria-label="${axisLabel(pattern, i)}: ${t("one more")}" ${values[name] === to ? "disabled" : ""}>+</button></div>`).join("")
    + (Object.keys(pattern.measures).length || pattern.sizes[original].measures && Object.keys(pattern.sizes[original].measures).length ? `<p>${t("About {size}.", { size: sizeOf(pattern, progress.size).text })}</p>` : "");
}

function sizeChoice(pattern, progress) {
  if (pattern.grid) return `<section><h2>${t("Size")}</h2><div id="grid" class="grid">${gridChoice(pattern, progress)}</div></section>`;
  if (!pattern.sizes.length) return "";
  const options = pattern.sizes.map(({ name, fits, values }, index) => {
    const numbers = fits || pattern.sizes.some((size) => size.fits) || language === "de" ? fits : Object.entries(values).filter(([what]) => !["across", "down"].includes(what)).map(([what, count]) => `${count} ${escape(what)}`).join(", ");
    return `<option value="${index}"${index === (progress.size.choice || 0) ? " selected" : ""}>${name}${numbers && `: ${numbers}`}</option>`;
  });
  return `<section><h2>${t("Size")}</h2><select id="choice" aria-label="${t("Size")}">${options.join("")}</select></section>`;
}

function sizePanel(pattern, progress, size) {
  if (!pattern.gauge || pattern.sizes.length) return "";
  const { flat } = pattern;
  const chosen = progress.size;
  const changed = ["gauge", "rowGauge", "width", "length"].some((key) => chosen[key]);
  return `<details class="panel" id="size"${changed ? " open" : ""}><summary>${t("Change the size")}</summary>
    <p>${flat ? t("Enter the size you want. Then crochet a small test square, measure it and enter your own gauge.")
    : t("The stitch counts stay the same. Thicker yarn and a bigger hook make it bigger. Measure your own stitches to see how big it gets.")}</p>
    <div class="fields">
      ${flat ? field("width", t("Width in cm"), size.width) + field("length", t("Length in cm"), size.length) : ""}
      ${field("gauge", t("Your stitches in 10 cm"), chosen.gauge || pattern.gauge, 0.5)}
      ${flat ? field("rowGauge", t("Your rows in 10 cm"), chosen.rowGauge || pattern.rowGauge, 0.5) : ""}
    </div>
    <p id="size-result" role="status"></p>
    <button type="button" id="size-reset">${t("Use the original size")}</button></details>`;
}

function sizeResult(pattern, size) {
  const yarn = size.yarn ? ` ${t("You need about {n} m of yarn.", { n: Math.ceil(size.yarn / 5) * 5 })}` : "";
  return pattern.flat ? `${t("<b>{stitches} stitches and {rows} rows</b>, about {size}.", { ...size, size: size.text })}${yarn}` : `<b>${size.text ? t("About {size}.", { size: size.text }) : t("About the original size.")}</b>${yarn}`;
}

// The buttons to choose one of several alternative parts.
function pickHtml(part) {
  const choices = part.choice ? open.parts.filter((other) => other.choice) : [];
  return choices.length ? `<div class="pick" role="group" aria-label="${t("Choose one:")}"><p>${t("Choose one:")}</p>${choices.map((other) =>
    `<button type="button" data-pick="${open.parts.indexOf(other)}" aria-pressed="${other === part}">${other.title}</button>`).join("")}</div>` : "";
}

// All pieces with how many are finished. Each one leads to its own page.
const several = (pattern) => pattern.parts.length > 1;
function piecesHtml(pattern, state) {
  return `<ul class="pieces-list">${state.parts.map((entry) => {
    const { part, copies, each, done, total } = entry;
    const all = [part, ...part.rows].flatMap((item) => item.pictures);
    const shown = all.findLast(({ file }) => !file.includes("chart")) || all[0]; // the finished piece
    const drawing = shown ? img(shown) : ringPicture({ ...entry, inCopy: 0 });
    const finished = Math.floor(done / each);
    const percent = Math.round(done / total * 100);
    const count = done === total ? (copies > 1 ? `${copies}/${copies} ✓` : "✓") : copies > 1 ? `${finished}/${copies}` : done ? t("{n}%", { n: percent }) : "";
    return `<li class="${entry === state.next && state.done ? "here" : ""}">${pickHtml(part)}<a href="#${pattern.id}/${pattern.parts.indexOf(part) + 1}">
      ${drawing ? `<span class="thumb">${drawing}</span>` : ""}
      <span class="what"><b>${part.title}</b>${done && done < total ? `<small>${copies > 1 ? t("Number {n} is under way", { n: entry.copy + 1 }) : t("In progress")}</small>` : ""}<span class="line" style="--p:${percent}%"></span></span>
      <span class="count">${count}</span></a></li>`;
  }).join("")}</ul>`;
}

function partHtml(state, index, next) {
  const { part, rows, inCopy, copy, done, total } = state;
  // Somebody who knows a motif by heart only wants to count the finished ones.
  const copies = state.copies > 1 ? `<span class="pieces"><button type="button" data-piece="-1" aria-label="${t("One piece less")}" ${done ? "" : "disabled"}>−</button>
    <span>${done === total ? t("All {n} done", { n: state.copies }) : t("{n} of {total}", { n: copy + 1, total: state.copies })}</span>
    <button type="button" data-piece="1" aria-label="${t("One piece done")}" ${done === total ? "disabled" : ""}>+</button></span>` : `<span>${done === total ? t("Done") : ""}</span>`;
  return `${openPart ? "" : pickHtml(part)}<section class="part" data-part="${index}">${openPart && state.copies === 1 ? "" : `<h3>${openPart ? t("Piece") : part.title}${copies}</h3>`}${figures(part.pictures)}<ol>${rows.map((row, i) => {
    const ready = inCopy >= row.start + row.length;
    const inside = !ready && inCopy > row.start ? `<small>${t("{n} of {total} done", { n: inCopy - row.start, total: row.length })}</small>` : "";
    const here = !ready && inCopy >= row.start;
    return `<li class="${ready ? "ready" : here && state === next ? "here" : ""}"><button type="button" data-row="${i}" aria-pressed="${ready}">
      <i aria-hidden="true"></i><span>${row.label ? `<b>${row.label}</b> ` : ""}${row.text}${inside}${row.doubt ? `<small class="warn">${inTerms(row.doubt)}</small>` : ""}</span></button>${figures(row.pictures)}</li>`;
  }).join("")}</ol></section>`;
}

// How much to do each day to be ready in time.
function pace(deadline, state) {
  const days = daysLeft(deadline);
  const steps = Math.ceil((state.total - state.done) / days);
  return days > 1 ? ` <span class="soft">${steps === 1 ? t("One step a day is enough.") : t("About {n} steps a day.", { n: steps })}</span>` : "";
}

// Everything that changes with a tick or a new size.
function refresh() {
  const progress = progressOf(open);
  const state = overall(open, progress);
  const here = openPart && state.parts.find((entry) => entry.part.name === openPart);
  const next = here ? (here.done < here.total ? here : null) : state.next;
  const overview = several(open) && !here;
  if ($("parts")) {
    $("parts").innerHTML = overview ? piecesHtml(open, state)
      : state.parts.map((entry, index) => (!here || entry === here ? partHtml(entry, index, next) : "")).join("");
    showPictures($("parts"));
  }
  $("where").innerHTML = whereHtml(open, { ...state, next }, { onlyWhole: overview, onlyRing: Boolean(here) });
  $("start").hidden = !next;
  if (next) {
    const under = overview ? state.done : here ? here.done : state.done;
    $("start").innerHTML = overview && !state.done ? t("Start: {part}", { part: next.part.title }) : under || progress.repeats ? t("Continue: {place}", { place: here ? placeIn(next) : place(next) }) : t("Start crocheting");
  }
  $("feedback").innerHTML = feedbackLink(open);
  if (here) return;
  for (const [id, list] of [["materials", open.materials], ["good-to-know", open.notes]]) {
    if ($(id)) $(id).innerHTML = list.map((item) => `<li>${inTerms(fill(item, state.size))}</li>`).join("");
  }
  $("checks").innerHTML = checkBox(open, state.size);
  $("facts-size").innerHTML = state.size.text;
  $("facts-size").hidden = !state.size.text || open.sizes.some((entry) => entry.name === state.size.text); // the menu shows it
  $("overall").innerHTML = state.done ? `${bar(state.percent)}<p>${state.percent === 100 ? t("Finished") : t("{n}% done", { n: state.percent })}${progress.day ? `<small>${t("Last time: {day}", { day: day(progress.day) })}</small>` : ""}</p>${saying(state.percent)}` : "";
  const chosen = progress.planned || Boolean(progress.deadline);
  $("plan").hidden = Boolean(state.done);
  $("plan").setAttribute("aria-pressed", chosen);
  $("plan").textContent = chosen ? t("Planned") : t("Plan this");
  $("finish-by").hidden = !state.next || !(state.done || chosen);
  $("due").innerHTML = progress.deadline && state.next ? `<b${daysLeft(progress.deadline) <= 7 ? ' class="due soon"' : ""}>${dueText(progress.deadline)}</b>${pace(progress.deadline, state)}` : "";
  if ($("size-result")) $("size-result").innerHTML = sizeResult(open, state.size);
  if ($("grid")) $("grid").innerHTML = gridChoice(open, progress);
  if ($("pdf").pdf) Object.assign($("pdf"), { pdf: null, textContent: t("Download as PDF") }); // it had the size from before
  $("again").hidden = !state.done;
}

function setDone(state, done) {
  const pattern = open;
  const before = progressOf(pattern);
  const progress = clean(before);
  progress.done[state.part.name] = Math.max(0, Math.min(done, state.total));
  if (!progress.done[state.part.name]) delete progress.done[state.part.name];
  progress.last = state.part.name;
  progress.repeats = 0;
  progress.day = Date.now();
  save(pattern, progress);
  return before;
}

// The link to the feedback form, which then knows the pattern and the place that somebody is at.
const feedbackLink = (pattern, piece = openPart) => (site.feedback
  ? `<a class="button feedback" href="#feedback/${pattern.id}${piece ? `/${pattern.parts.findIndex((part) => part.name === piece) + 1}` : ""}">${t("Something wrong or unclear?")} ${t("Tell us")}</a>` : "");

// What the build worked out before anybody picks up a hook.
function checkBox({ made, checks, unclear }, size) {
  const open = checks.doubts.length + unclear.length;
  const list = (title, items, kind) => (items.length ? `<h3>${title}</h3><ul class="${kind}">${items.map((item) => `<li>${inTerms(fill(item, size))}</li>`).join("")}</ul>` : "");
  return `<summary>${made ? t("Made and tested") : t("Not tested yet")}${open ? `: ${t(open === 1 ? "{n} thing to know before you start" : "{n} things to know before you start", { n: open })}` : ""}</summary>
    ${list(t("Doubtful"), checks.doubts, "doubt")}${list(t("Not clear in the original"), unclear, "doubt")}
    ${list(t("Checked by calculation"), checks.ok, "good")}${list(t("Could not be checked"), checks.unknown, "open")}
    <p>${made ? t("Somebody has made this from this page.") : t("Nobody has made this from this page yet. Calculation finds many mistakes, but only a finished piece shows that a pattern works.")}</p>`;
}


const notesField = (id, progress) => `<textarea id="${id}" class="notes" rows="4" aria-label="${t("My notes")}" maxlength="5000" placeholder="${t("Yarn and colours, the hook you really used, changes")}">${escape(progress.notes)}</textarea>`;
function keepNotes(id) {
  const pattern = open;
  $(id).addEventListener("input", (event) => save(pattern, { ...progressOf(pattern), notes: event.target.value }));
}

// Our own drawings. Lines are stitches, ovals are the tops of stitches or chains.
const oval = (x, y, more = "") => `<ellipse cx="${x}" cy="${y}" rx="9" ry="4.5" ${more}/>`;
const post = (bars) => `<path d="M40 74V${bars === 2 ? 14 : bars ? 26 : 40}M28 ${bars === 2 ? 14 : bars ? 26 : 40}h24"/>${
  Array.from({ length: bars }, (_, i) => `<path d="M32 ${(bars === 2 ? 36 : 46) + i * 13 + 5}l16 -10"/>`).join("")}${oval(40, 80, 'class="faint"')}`;
const loopsOnTop = (part) => [14, 40, 66].map((x) =>
  `<path class="${part === "blo" ? "accent" : "faint"}" d="M${x - 12} 46q12 -16 24 0"/><path class="${part === "flo" ? "accent" : "faint"}" d="M${x - 12} 46q12 16 24 0"/>`).join("");
const pictures = {
  ch: [t("Chart symbol"), oval(40, 46), 34, 24],
  slst: [t("Chart symbol"), '<circle cx="40" cy="46" r="6" class="solid"/>', 34, 24],
  sc: [t("Chart symbol"), `<path d="M30 48l20 20M50 48l-20 20"/>${oval(40, 80, 'class="faint"')}`, 40, 50],
  hdc: [t("Chart symbol"), post(0)],
  dc: [t("Chart symbol"), post(1)],
  tr: [t("Chart symbol"), post(2)],
  inc: [t("Two from one"), `${oval(24, 28)}${oval(56, 28)}<path d="M40 68L24 34M40 68L56 34"/>${oval(40, 74, 'class="faint"')}`],
  dec: [t("Two become one"), `${oval(40, 28)}<path d="M24 68L40 34M56 68L40 34"/>${oval(24, 74, 'class="faint"')}${oval(56, 74, 'class="faint"')}`],
  sk: [t("Middle one skipped"), `${[14, 40, 66].map((x) => oval(x, 74, 'class="faint"')).join("")}<path d="M14 68V34M66 68V34"/><path class="accent" d="M20 58q20 -16 40 0m-7 -1l7 1l-1 -7"/>`],
  sp: [t("Into the gap"), `<path class="faint" d="M14 80V52M66 80V52"/>${oval(27, 48, 'class="faint"')}${oval(40, 46, 'class="faint"')}${oval(53, 48, 'class="faint"')}<path class="accent" d="M40 16V62"/><path class="accent" d="M30 16h20"/>`],
  ring: [t("Stitches into the ring"), `<circle cx="40" cy="46" r="13"/>${[0, 60, 120, 180, 240, 300].map((a) => `<path d="M40 30V14" transform="rotate(${a} 40 46)"/>`).join("")}<path class="accent" d="M49 55q8 10 22 26"/>`],
  blo: [t("Seen from above, with you at the bottom"), loopsOnTop("blo"), 30, 32],
  flo: [t("Seen from above, with you at the bottom"), loopsOnTop("flo"), 30, 32],
};
function drawingOf(name) {
  if (!pictures[name]) return "";
  const [caption, shapes, top = 6, height = 84] = pictures[name];
  return `<figure><svg viewBox="0 ${top} 80 ${height}" style="height:${height * 1.1}px" aria-hidden="true">${shapes}</svg><figcaption>${caption}</figcaption></figure>`;
}

const onHook = (loops) => t(loops === 1 ? "{n} loop on the hook" : "{n} loops on the hook", { n: loops });
// A crochet hook with the loops that are on it after a step.
function hook(loops) {
  const xs = Array.from({ length: loops }, (_, i) => 34 + i * 13);
  const half = (x, side) => `<path d="M${x} 9${side < 0 ? "q-8 13 0 26" : "q8 13 0 26"}"/>`;
  return `<svg class="hook" viewBox="0 0 112 42" role="img" aria-label="${onHook(loops)}">
    <g class="loop">${xs.map((x) => half(x, -1)).join("")}</g>
    <path class="shaft" d="M108 22H20q-10 0 -10 -7q0 -4 5 -4"/><g class="loop">${xs.map((x) => half(x, 1)).join("")}</g></svg>`;
}

// A pattern without a German version keeps its English abbreviations.
const germanStitches = () => language === "de" && (!open || open.translated);
const shortsOf = (all) => (germanStitches() ? all.filter((short) => site.abbreviations[short].de) : all);
function stitchName(short) {
  const { us, uk, uk_name: ukName, de, de_name: deName } = site.abbreviations[short];
  const british = terms === "uk" && uk;
  const name = germanStitches() ? deName : british ? ukName : us;
  const shown = germanStitches() ? de : british ? uk : short;
  return `<b>${escape(shown)}</b>${shown === name ? "" : ` ${escape(name)}`}`;
}

function stitchList(all) {
  const shorts = shortsOf(all);
  return shorts.map((short) => {
    const { steps = [], picture: drawing } = site.abbreviations[short];
    const title = stitchName(short);
    if (!steps.length) return `<p class="word">${title}</p>`;
    return `<details class="stitch"${shorts.length === 1 ? " open" : ""}><summary>${title}</summary><div>${drawingOf(drawing)}
      ${steps.length ? `<ol class="steps">${steps.map((step) => (Array.isArray(step)
    ? `<li>${hook(step[0])}<span>${escape(word(step[1]))}<small>${onHook(step[0])}</small></span></li>` : `<li><span>${escape(word(step))}</span></li>`)).join("")}</ol>` : ""}</div></details>`;
  }).join("");
}

function listenTerms(again) {
  $("page").querySelector(".terms")?.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    terms = button.dataset.terms;
    memory.write("terms", terms);
    const y = window.scrollY;
    again();
    window.scrollTo(0, y);
    $("page").querySelector('[data-terms][aria-pressed="true"]').focus({ preventScroll: true });
  });
}

// What the first page and the pages of the pieces have in common.
function listen(pattern) {
  listenTerms(() => { showOpen(); $("stitches").open = true; });
  $("parts").addEventListener("click", (event) => {
    const other = event.target.closest("[data-pick]");
    if (other) {
      const now = progressOf(pattern);
      now.size.pick = pattern.parts[other.dataset.pick].name;
      save(pattern, now);
      refresh();
      document.querySelector('[data-pick][aria-pressed="true"]').focus({ preventScroll: true });
      return;
    }
    const piece = event.target.closest("[data-piece]");
    if (piece) {
      const index = piece.closest(".part").dataset.part;
      const state = overall(pattern, progressOf(pattern)).parts[index];
      const step = Number(piece.dataset.piece);
      // Back first returns to the start of the piece that is under way.
      const to = step > 0 ? state.copy + 1 : state.done === state.total ? state.copies - 1 : state.inCopy ? state.copy : state.copy - 1;
      const before = setDone(state, to * state.each);
      refresh();
      document.querySelector(`[data-part="${index}"] [data-piece="${step}"]`).focus({ preventScroll: true });
      say(step > 0 ? t("Piece counted.") : t("Moved back."), () => { putBack(pattern, before); if (open === pattern) refresh(); });
      return;
    }
    const button = event.target.closest("button[data-row]");
    if (!button) return;
    const partIndex = Number(button.closest(".part").dataset.part);
    const state = overall(pattern, progressOf(pattern)).parts[partIndex];
    const row = state.rows[button.dataset.row];
    const start = state.copy * state.each + row.start;
    // A tick also covers everything above it. Tapping a ticked row goes back to its beginning.
    const ready = state.inCopy >= row.start + row.length;
    const before = setDone(state, ready ? start : start + row.length);
    refresh();
    document.querySelector(`[data-part="${partIndex}"] [data-row="${button.dataset.row}"]`)?.focus({ preventScroll: true });
    const steps = Math.abs((progressOf(pattern).done[state.part.name] || 0) - state.done);
    if (steps > 1 || ready) say(ready ? t("Moved back.") : t("{n} steps ticked off.", { n: steps }), () => { putBack(pattern, before); if (open === pattern) refresh(); });
  });
  $("start").addEventListener("click", () => {
    if (openPart || !several(pattern)) return startMode();
    const { next } = overall(pattern, progressOf(pattern));
    location.hash = `${pattern.id}/${pattern.parts.indexOf(next.part) + 1}`;
  });
}
const showOpen = () => (openPart ? showPart(open, open.parts.find((part) => part.name === openPart)) : showPattern(open));

const termsHtml = () => (language === "en" ? `<div class="terms" role="group" aria-label="Crochet terms">${["us", "uk"].map((name) =>
  `<button type="button" data-terms="${name}" aria-pressed="${terms === name}">${name.toUpperCase()} terms</button>`).join("")}</div>` : "");
const fold = (title, content, id = "") => `<details class="panel"${id && ` id="${id}"`}><summary>${title}</summary>${content}</details>`;
const stitchPanel = (shorts) => (shorts.length ? fold(t("Stitches"), termsHtml() + stitchList(shorts), "stitches") : "");

// The page of one piece: only its rows, pictures and stitches.
function showPart(pattern, part) {
  const source = part.rows.map((row) => row.source).join("\n");
  $("page").style.setProperty("--k", pattern.colour);
  $("page").innerHTML = `
    <p class="category"><a href="#${pattern.id}">${pattern.title}</a></p>
    <main class="sheet piece">
      <h1 tabindex="-1">${part.title}</h1>
      <p class="soft">${t("Tap a step when it is done.")}</p>
      ${stitchPanel(pattern.abbreviations.filter((short) => usedIn(short, source)))}
      <div id="where"></div>
      <div id="parts"></div>
      <div id="feedback"></div>
    </main>
    <nav class="bottom">${backTo(pattern)}<button type="button" id="start"></button></nav>`;
  listen(pattern);
  refresh();
}
const usedIn = (short, text) => new RegExp(`\\b${short}\\b`, "i").test(text);

const gaugeText = (pattern) => `${t(pattern.rowGauge ? "{stitches} stitches and {rows} rows make 10 cm." : "{stitches} stitches make 10 cm.", { stitches: number(pattern.gauge), rows: number(pattern.rowGauge || 0) })}
    ${pattern.sizes.some((entry) => entry.fits) ? t("<b>Crochet a test square first.</b> Fewer stitches in 10 cm: take a smaller hook. More: take a bigger one. Otherwise it will not fit.") : ""}`;

// The first page of a pattern: how far it is, its size and its pieces. What is only looked up sometimes is folded away at the end.
function showPattern(pattern) {
  const progress = progressOf(pattern);
  const size = sizeOf(pattern, progress.size);
  const gauge = pattern.gauge ? `<h3>${t("Gauge")}</h3><p>${gaugeText(pattern)}</p>` : "";
  const pieces = several(pattern);
  $("page").style.setProperty("--k", pattern.colour);
  $("page").innerHTML = `
    <p class="category">${pattern.category}</p>
    <main class="sheet">
      <header><h1 tabindex="-1">${pattern.title}</h1><p>${pattern.intro}</p>
        ${language === "de" && !pattern.translated ? `<p class="soft">${t("This pattern is only in English so far.")}</p>` : ""}
        <ul class="facts">${pattern.level ? `<li>${pattern.level}</li>` : ""}<li id="facts-size"></li>${pattern.hook ? `<li>${t("{size} hook", { size: pattern.hook })}</li>` : ""}${pattern.yarn ? `<li>${pattern.yarn}</li>` : ""}${pattern.tags.map((tag) => `<li>${escape(tag)}</li>`).join("")}</ul>
        <details class="panel" id="checks"></details>
        <div id="overall" class="overall"></div>
        <div class="project"><button type="button" id="plan"></button>
          <label for="deadline" id="finish-by">${t("Finish by")}<input id="deadline" type="date" min="2020-01-01" max="2099-12-31" value="${progress.deadline || ""}"></label><p id="due" role="status"></p></div></header>
      <div class="columns"><div>
        ${pattern.image ? `<div class="cover">${picture(pattern)}</div>` : ""}
        ${sizeChoice(pattern, progress)}${sizePanel(pattern, progress, size)}
        ${pieces ? "" : '<div id="where"></div>'}
      </div><div>
        ${pieces ? `<h2 id="pieces">${t("Pieces")}</h2><p class="soft">${t("Tap what you want to crochet.")}</p>`
    : `<h2>${t("Pattern")}</h2><p class="soft">${t("Tap a step when it is done.")}</p>${stitchPanel(pattern.abbreviations)}`}
        <div id="parts"></div>
        ${pieces ? '<div id="where"></div>' : ""}
      </div></div>
      <div class="more">
        ${fold(t("Materials"), `<ul class="plain" id="materials"></ul>${gauge}`)}
        ${pattern.notes.length ? fold(t("Good to know"), '<ul class="plain" id="good-to-know"></ul>') : ""}
        ${fold(t("My notes"), notesField("notes", progress), "my-notes")}
        <div id="feedback"></div>
        <div class="after"><button type="button" id="pdf">${t("Download as PDF")}</button><button type="button" id="again">${t("Start over")}</button></div>
      </div>
    </main>
    <nav class="bottom">${arrow}<button type="button" id="start"></button></nav>`;
  listen(pattern);
  refresh();
  showPictures($("page"));

  keepNotes("notes");
  $("my-notes").open = Boolean(progress.notes);
  $("pdf").addEventListener("click", (event) => savePdf(event.currentTarget, pattern));
  $("plan").addEventListener("click", () => {
    const now = progressOf(pattern);
    const drop = now.planned || now.deadline;
    save(pattern, { ...now, planned: !drop, deadline: null });
    $("deadline").value = "";
    refresh();
    if (now.deadline) say(t("No longer planned."), () => { save(pattern, { ...progressOf(pattern), planned: now.planned, deadline: now.deadline }); if (open === pattern) showOpen(); });
  });
  $("deadline").addEventListener("change", (event) => {
    const { deadline } = clean({ deadline: event.target.value });
    if (event.target.value && !deadline) return; // a year that is still being typed
    save(pattern, { ...progressOf(pattern), deadline });
    refresh();
  });
  $("grid")?.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const { axis, step } = button.dataset;
    const now = progressOf(pattern);
    const { values } = pattern.sizes[now.size.choice] || pattern.sizes[pattern.grid.original];
    const wanted = { ...values, [axis]: values[axis] + Number(step) };
    now.size.choice = pattern.sizes.findIndex((entry) => pattern.grid.axes.every(({ name }) => entry.values[name] === wanted[name]));
    save(pattern, now);
    refresh();
    document.querySelector(`#grid [data-axis="${axis}"][data-step="${step}"]`).focus({ preventScroll: true });
  });
  $("choice")?.addEventListener("change", (event) => {
    const now = progressOf(pattern);
    now.size.choice = Number(event.target.value);
    save(pattern, now);
    refresh();
  });
  const sizeIds = ["width", "length", "gauge", "rowGauge"];
  $("size")?.addEventListener("input", (event) => {
    const value = Number(event.target.value);
    const now = progressOf(pattern);
    if (value > 0 && value < 10000) now.size[event.target.id] = value;
    else delete now.size[event.target.id];
    save(pattern, now);
    refresh();
  });
  $("size-reset")?.addEventListener("click", () => {
    const now = progressOf(pattern);
    for (const id of sizeIds) delete now.size[id];
    save(pattern, now);
    const original = { ...sizeOf(pattern, {}), gauge: pattern.gauge, rowGauge: pattern.rowGauge };
    for (const id of sizeIds) if ($(id)) $(id).value = original[id];
    refresh();
  });

  $("again").addEventListener("click", () => {
    const before = progressOf(pattern);
    save(pattern, { ...before, done: {}, last: null, repeats: 0, day: null });
    refresh();
    say(t("Back at the beginning."), () => { putBack(pattern, before); if (open === pattern) refresh(); });
  });
}

// ---- Crochet mode: one row at a time, readable from the armchair ----

let modePart = null;
const counted = []; // the repeats that were counted in the steps done since the page was opened, for "Back"
let modeExtra = ""; // "help", "notes" or "where" when one of them covers the row

function modeState() {
  const state = overall(open, progressOf(open)).parts.find((entry) => entry.part.name === modePart);
  const row = state.rows.find((entry) => state.inCopy < entry.start + entry.length);
  return { ...state, row, split: state.done < state.total ? splitRow(row) : null };
}

// Take "ch 1, [sc in the next st, inc] x 6. Join. (18)" apart into before, repeat, times, after and stitches.
function splitRow(row) {
  const stitches = Number(row.text.match(/\((\d+)\)$/)?.[1]) || null;
  const text = row.text.replace(/\s*\(\d+\)$/, "");
  const parts = text.match(/^([^[\]]*)\[([^[\]]+)\] x (\d+)\b\.?([^[\]]*)$/) || text.match(/^()([\w ]+?) x (\d+)\b\.?(.*)$/);
  if (!parts || Number(parts[3]) < 2) return { text, stitches, times: 0 };
  const [, before, repeat, times, after] = parts;
  return { before: before.replace(/,\s*$/, ""), repeat, times: Number(times), after: after.trim(), stitches };
}

function rowHtml(state, repeats) {
  const { row, split } = state;
  const inside = state.inCopy - row.start;
  const warn = row.doubt ? `<p class="warn">${inTerms(row.doubt)}</p>` : "";
  const total = split.stitches ? `<p class="soft">${t(row.length > 1 ? "{n} stitches at the end of each" : "{n} stitches at the end", { n: split.stitches })}</p>` : "";
  const same = row.length > 1 ? `<p class="soft">${t("{n} of {total} {rows} that are the same", { n: inside + 1, total: row.length, rows: within(kinds[state.part.rows[state.rows.indexOf(row)].label][1]) })}</p>` : "";
  const ring = ringPicture(state);
  const number = row.label ? `<div class="number">${row.kind} ${row.from + inside}${ring}</div>` : "";
  if (!split.times) {
    const markers = split.stitches >= 40 ? Math.floor(split.stitches / 20) : 0;
    const rest = split.stitches % 20;
    return `${number}<p class="large${split.text.length > 90 ? " long" : ""}">${split.text}</p>${warn}${total}${same}
      ${markers ? `<p class="soft">${t("Easier to count with a stitch marker every 20 stitches:")} ${markers} × 20${rest ? ` + ${rest}` : ""}</p>` : ""}`;
  }
  const ready = repeats >= split.times;
  const [first, each] = row.count || [];
  const reached = each && repeats ? `<span>${t("{n} of {total} stitches", { n: first + each * repeats, total: split.stitches })}</span>` : "";
  const dots = split.times <= 16 ? `<div class="dots" aria-hidden="true">${Array.from({ length: split.times }, (_, i) => `<i class="${i < repeats ? "on" : ""}"></i>`).join("")}</div>` : "";
  return `${number}
    ${split.before ? `<p class="around${repeats ? " past" : ""}">${split.before}</p>` : ""}
    <div class="repeat${ready ? " past" : ""}"><p class="large${split.repeat.length > 60 ? " long" : ""}">${split.repeat}</p>
      ${dots}<p class="times"><b>${t("{n} of {total}", { n: repeats, total: split.times })}</b>${reached}</p></div>
    ${split.after ? `<p class="around">${split.after}</p>` : ""}${warn}${reached ? "" : total}${same}
    <p class="soft tap">${ready ? t("All repeats done.") : t("Tap here after each repeat.")}</p>`;
}

function showMode() {
  const state = modeState();
  const { part, copies, rows, copy, inCopy, each, row } = state;
  const finished = state.done === state.total;
  const progress = progressOf(open);
  $("mode-part").innerHTML = part.title + (copies > 1 ? ` <span>${t("{n} of {total}", { n: copy + 1, total: copies })}</span>` : "");
  $("mode-bar").style.setProperty("--p", `${inCopy / each * 100}%`);
  $("mode-back").disabled = state.done === 0 && !progress.repeats;
  $("mode-piece").hidden = finished || copies < 2;
  $("mode-help").hidden = finished;
  if (finished) {
    const { next } = overall(open, progress);
    $("mode-row").innerHTML = `<div class="middle"><p class="large">${next ? t("{part}: done.", { part: part.title }) : t("Finished. Well done!")}</p>${saying(overall(open, progress).percent)}</div>`;
    $("mode-done").innerHTML = next ? t("Next: {part}", { part: next.part.title }) : t("Close");
  } else {
    const following = rows[rows.indexOf(row) + 1];
    $("mode-row").innerHTML = `<div class="middle">${rowHtml(state, progress.repeats)}</div>${figures(row.pictures)}
      ${following ? `<p class="then">${t("Then:")} ${following.label ? `${following.label}, ` : ""}${following.text}</p>` : ""}`;
    $("mode-done").textContent = row.label ? t("{row} done", { row: row.kind }) : t("Done");
  }
  $("mode-row").classList.toggle("tappable", Boolean(state.split?.times) && progress.repeats < state.split.times);
  $("mode-row").hidden = Boolean(modeExtra);
  $("mode-extra").hidden = !modeExtra;
  $("mode-help").setAttribute("aria-expanded", modeExtra === "help");
  $("mode-notes").setAttribute("aria-expanded", modeExtra === "notes");
  $("mode-where").setAttribute("aria-expanded", modeExtra === "where");
  const pictures = (finished ? "" : figures(row.pictures)) + whereHtml(open, { ...overall(open, progress), next: finished ? null : state });
  $("mode-where").hidden = !pictures;
  showPictures($("mode-row"));
  if (modeExtra === "where") {
    $("mode-extra").innerHTML = pictures;
    showPictures($("mode-extra"));
  }
  if (modeExtra === "help") {
    const used = open.abbreviations.filter((short) => usedIn(short, row.source));
    $("mode-extra").innerHTML = used.length ? stitchList(used) : `<p>${t("No abbreviations in this step.")}</p>`;
  }
}

function setExtra(name) {
  modeExtra = modeExtra === name ? "" : name;
  if (modeExtra === "notes") {
    $("mode-extra").innerHTML = notesField("mode-notes-text", progressOf(open)) + feedbackLink(open, several(open) ? modePart : null);
    keepNotes("mode-notes-text");
  }
  showMode();
}
$("mode-help").addEventListener("click", () => setExtra("help"));
$("mode-notes").addEventListener("click", () => setExtra("notes"));
$("mode-where").addEventListener("click", () => setExtra("where"));

function startMode() {
  modePart = openPart || overall(open, progressOf(open)).next.part.name;
  modeExtra = "";
  $("mode").style.setProperty("--k", open.colour);
  $("mode").showModal();
  // A history entry lets the phone's back gesture leave crochet mode only.
  history.pushState({ mode: true }, "");
  showMode();
  $("mode-row").focus();
  screenOn.set(true);
  navigator.storage?.persist?.().catch(() => {}); // ask the browser to keep what is saved
}

function endMode() {
  if (!$("mode").open) return;
  $("mode").close();
  screenOn.set(false);
  if (open) {
    if (openPart && modePart !== openPart) { // crochet mode went on to the next piece
      history.replaceState(null, "", `#${open.id}/${open.parts.findIndex((part) => part.name === modePart) + 1}`);
      openPart = modePart;
      showOpen();
    } else {
      if ($("notes")) $("notes").value = progressOf(open).notes;
      refresh();
    }
    document.querySelector(".here")?.scrollIntoView({ block: "center" });
  }
}

// The whole area counts repeats, so that a knuckle is enough while both hands hold the work.
$("mode-row").addEventListener("click", () => {
  const { split, part } = modeState();
  const progress = progressOf(open);
  if (!split?.times || progress.repeats >= split.times) return;
  progress.repeats += 1;
  progress.last = part.name;
  progress.day = Date.now();
  save(open, progress);
  if (progress.repeats === split.times) navigator.vibrate?.(200);
  showMode();
});
$("mode-row").addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  $("mode-row").click();
});
function afterStep() {
  modeExtra = "";
  showMode();
  $("mode-row").scrollTop = 0;
}
$("mode-done").addEventListener("click", () => {
  const state = modeState();
  if (state.done < state.total) {
    counted.push({ id: open.id, part: modePart, done: state.done, repeats: progressOf(open).repeats });
    setDone(state, state.done + 1);
    return afterStep();
  }
  const { next } = overall(open, progressOf(open));
  if (!next) return history.back();
  modePart = next.part.name;
  afterStep();
});
$("mode-piece").addEventListener("click", () => {
  const state = modeState();
  const pattern = open;
  const before = setDone(state, (state.copy + 1) * state.each);
  afterStep();
  $("mode-part").innerHTML += ' <button type="button" id="mode-undo">' + t("Undo") + "</button>";
  $("mode-undo").addEventListener("click", () => { putBack(pattern, before); afterStep(); });
});
$("mode-back").addEventListener("click", () => {
  const state = modeState();
  const progress = progressOf(open);
  if (progress.repeats) save(open, { ...progress, repeats: progress.repeats - 1 });
  else {
    setDone(state, state.done - 1);
    const before = counted.pop();
    if (before?.id === open.id && before.part === modePart && before.done === state.done - 1) save(open, { ...progressOf(open), repeats: before.repeats });
    else counted.length = 0;
  }
  afterStep();
});
$("mode-close").addEventListener("click", () => history.back());
$("mode").addEventListener("cancel", (event) => { event.preventDefault(); history.back(); });
window.addEventListener("popstate", endMode);

// Crochet mode keeps the screen on.
const screenOn = (() => {
  let wanted = false;
  let lock = null;
  async function update() {
    if (!wanted) { lock?.release(); lock = null; }
    else if (!lock && navigator.wakeLock && document.visibilityState === "visible") {
      try {
        const next = await navigator.wakeLock.request("screen");
        if (!wanted || lock) return next.release();
        lock = next;
        // The browser releases the lock whenever the page is hidden.
        next.addEventListener("release", () => { if (lock === next) { lock = null; $("awake").hidden = true; } });
      } catch { /* refused, for example in battery saver */ }
    }
    $("awake").hidden = !lock;
  }
  document.addEventListener("visibilitychange", update);
  return { set(on) { wanted = on; update(); } };
})();

function showGuide() {
  $("page").style.removeProperty("--k");
  $("page").innerHTML = `<main class="sheet guide"><h1 tabindex="-1">${t("Stitch guide")}</h1>
    <p>${t("Tap a stitch to see how it is done. The hook drawings show how many loops are on the hook after each step.")}</p>${termsHtml()}
    ${stitchList(Object.keys(site.abbreviations).filter((short) => site.abbreviations[short].steps))}</main><nav class="bottom">${arrow}</nav>`;
  listenTerms(showGuide);
}

// ---- The two forms: a pattern, or a remark on one ----

// Tally shows the fields and receives what somebody sends; everything around them is ours. The form is loaded only here.
let sentForm = null; // stops listening for the form that was shown before
function showForm({ address, fields = {}, title, texts, thanks, back, sent }) {
  const query = new URLSearchParams(fields);
  $("page").innerHTML = `<main class="sheet guide form"><h1 tabindex="-1">${title}</h1>${texts.map((text) => `<p>${text}</p>`).join("")}
    <iframe src="${escape(`${address.replace("/r/", "/embed/")}?${new URLSearchParams({ alignLeft: 1, hideTitle: 1, dynamicHeight: 1, ...fields })}`)}" title="${title}"></iframe>
    <p class="soft">${t("The form runs on Tally, and the data is stored in the EU.")} <a href="${escape(`${address}?${query}`)}" target="_blank" rel="noopener noreferrer">${t("Open it on its own page")}</a></p></main>
    <nav class="bottom">${back}</nav>`;
  sentForm?.abort();
  sentForm = new AbortController();
  const frame = $("page").querySelector("iframe");
  window.addEventListener("message", ({ source, data }) => {
    if (source !== frame.contentWindow) return;
    // Tally measures the form with "iframe-resizer", which has to be asked once. Without an answer the frame scrolls.
    if (data === "[iFrameResizerChild]Ready") source.postMessage("[iFrameSizer]tally:8:false:false:32:true:true::bodyOffset:::0:false:parent:scroll:false", "https://tally.so");
    const height = Number(String(data).match(/^\[iFrameSizer\]tally:([\d.]+):/)?.[1]);
    if (height > 100) frame.style.height = `${Math.ceil(height) + 16}px`;
    if (!String(data).includes("Tally.FormSubmitted")) return;
    sent?.(String(data));
    // Straight back to where the arrow leads, with the thank-you as a message there.
    history.replaceState(null, "", $("page").querySelector(".arrow").getAttribute("href"));
    route();
    say(`${t("Thank you!")} ${thanks}`, null, true);
  }, { signal: sentForm.signal });
}

// With the number of an upload that we have a question about, or filled a gap in, the form is for the answer.
function showSend(number) {
  const result = site.uploads[number];
  const asked = (result?.question || result?.assumed) && result;
  $("page").style.removeProperty("--k");
  showForm({
    address: site.send, title: asked ? asked.name?.[language] ?? patterns.find((pattern) => pattern.id === asked.online[0]).title : t("Send a pattern"), back: arrow, fields: asked ? { answer: number } : {},
    texts: asked ? [asked.question ? asked.question[language] : `<b>${t("What we filled in:")}</b> ${asked.assumed[language]}`, ...(asked.question ? [] : [t("Tell us what should be different, or send a photo or PDF of the missing part.")])] : [t("Send a PDF, photos, a link or text. One of them is enough."), t("Every row should be easy to read. Please cover private details, such as your address.")],
    thanks: asked ? t("Your answer has arrived. The result will appear here.") : t("Your pattern has arrived. It is usually online in about 10 minutes. If something is unclear, you will find a question here."),
    sent: (data) => {
      if (asked) return uploads.change(number, { time: Date.now(), seen: JSON.stringify(asked), answered: true, other: false });
      try {
        const { id } = JSON.parse(data).payload;
        if (/^\w{1,30}$/.test(id)) uploads.change(id, { time: Date.now() });
      } catch { /* without a number there is nothing to look up later */ }
    },
  });
}

// ---- What became of the patterns that were sent from this device ----

// uploads.yml has the results. This device remembers the numbers for a month, and which result was seen. 'other' marks
// what somebody else sent: of that, people only see that there is a new pattern. This news shows once and only for two weeks;
// a question, and what is meant for the sender, stays until it is opened, answered or hidden.
const uploads = {
  still: new Set(), // news that this visit has shown
  // For a reload that is not a new visit: by the page itself, or for the other language.
  keep() { try { sessionStorage.setItem("crochet:still", JSON.stringify([...this.still])); } catch { /* storage blocked */ } },
  take() {
    try {
      this.still = new Set(JSON.parse(sessionStorage.getItem("crochet:still")) || []);
      sessionStorage.removeItem("crochet:still");
    } catch { /* storage blocked */ }
  },
  mine: () => (memory.read("sent") || []).filter(({ time }) => Date.now() - time < 30 * 24 * 60 * 60 * 1000),
  change(id, values) {
    const mine = this.mine();
    memory.write("sent", [...mine.filter((upload) => upload.id !== id), { id, time: Date.now(), ...mine.find((upload) => upload.id === id), ...values }]);
  },
  // Sent or answered within the last day, and nothing new since then.
  waiting() {
    return this.mine().filter(({ id, time, seen, answered }) => Date.now() - time < 24 * 60 * 60 * 1000
      && (answered ? !site.uploads[id] || JSON.stringify(site.uploads[id]) === seen : !site.uploads[id] && !seen));
  },
  show() {
    const known = new Map(this.mine().map((upload) => [upload.id, upload]));
    const own = (id) => known.has(id) && !known.get(id).other;
    const recent = (id) => Date.now() - new Date(site.sent[id]) < 14 * 24 * 60 * 60 * 1000;
    const unseen = Object.entries(site.uploads).filter(([id, result]) => (own(id) || recent(id)) && (this.still.has(id) || known.get(id)?.seen !== JSON.stringify(result)));
    const news = unseen.filter(([id, result]) => own(id) || result.everyone);
    const others = unseen.filter(([id, result]) => result.online && !own(id) && !result.everyone
      && (this.still.has(id) || result.online.join() !== JSON.parse(known.get(id)?.seen || "{}").online?.join())); // not again after a new wording
    const links = (names) => names.map((name) => patterns.find((pattern) => pattern.id === name)).map((pattern) => `<a href="#${pattern.id}">${pattern.title}</a>`).join("");
    const newTitle = (names) => t(names.length > 1 ? "New patterns are online" : "A new pattern is online");
    const fresh = others.flatMap(([, result]) => result.online);
    const hide = `<button type="button">${t("Hide")}</button>`; // always at the top right
    $("sent").innerHTML = news.map(([id, result]) => {
      return `<section class="result" data-id="${id}">${hide}
        ${result.online ? `<h2>${own(id) ? t(result.online.length > 1 ? "Your patterns are online" : "Your pattern is online") : newTitle(result.online)}</h2>${links(result.online)}` : ""}
        ${result.known ? `<h2>${t(result.known.length > 1 ? "These patterns were here already" : "This pattern was here already")}</h2>${links(result.known)}` : ""}
        ${result.declined ? `<h2>${t("We can't add your pattern")}</h2>` : ""}
        ${result.reason ? `<p>${result.reason[language]}</p>` : ""}
        ${result.assumed ? `<p><b>${t("What we filled in:")}</b> ${result.assumed[language]}</p>${result.question ? "" : `<a href="#send/${id}">${t("Change something")}</a>`}` : ""}
        ${result.question ? `<h2>${t("A question about: {name}", { name: result.name[language] })}</h2><p>${result.question[language]}</p><a href="#send/${id}">${t("Answer")}</a>` : ""}
        </section>`;
    }).join("") + (fresh.length ? `<section class="result" data-id="${others.map(([id]) => id).join(" ")}">${hide}${fresh.length > 3
      // All of them are in the list below anyway.
      ? `<h2>${t("{n} new patterns are online", { n: fresh.length })}</h2><details><summary>${t("Show the names")}</summary>${links(fresh)}</details>`
      : `<h2>${newTitle(fresh)}</h2>${links(fresh)}`}</section>` : "")
      + (this.waiting().length ? `<p class="hint">${t("We are checking what you sent. The result will appear here.")}</p>` : "");
    for (const box of $("sent").querySelectorAll("section")) {
      const entries = box.dataset.id.split(" ").map((id) => [id, site.uploads[id]]);
      const seen = (list) => list.forEach(([id, result]) => {
        this.still.delete(id);
        this.change(id, { seen: JSON.stringify(result), other: !own(id) });
      });
      box.querySelector("button").addEventListener("click", () => { seen(entries); this.show(); });
      for (const link of box.querySelectorAll("a")) {
        link.addEventListener("click", () => seen(entries.filter(([id, result]) => {
          // A question, or something that we filled in, stays until it is answered or hidden.
          if ((own(id) || result.everyone) && (result.question || result.assumed)) return false;
          return [...(result.online || []), ...(result.known || [])].includes(link.hash.slice(1));
        })));
      }
    }
    if (document.visibilityState !== "visible") return;
    for (const [id, result] of unseen) {
      if (own(id) || result.question || !result.online || this.still.has(id)) continue;
      this.still.add(id);
      this.change(id, { seen: JSON.stringify(result), other: true });
    }
  },
  // Whoever waits on the start page gets the new version by itself, each version only once.
  async look() {
    if (!this.waiting().length || document.visibilityState !== "visible" || $("list").hidden || $("search").value) return;
    try {
      const page = new DOMParser().parseFromString(await (await fetch(`./?${Date.now()}`, { cache: "no-store" })).text(), "text/html");
      const newest = JSON.parse(page.getElementById("data").textContent).nonce;
      if (newest === JSON.parse($("data").textContent).nonce || newest === sessionStorage.getItem("crochet:newest")) return;
      sessionStorage.setItem("crochet:newest", newest);
      if (!$("list").hidden && !$("search").value) { this.keep(); location.reload(); }
    } catch { /* no connection: the next look tries again */ }
  },
};
setInterval(() => uploads.look(), 60000);
uploads.take();
let left = Date.now();
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") { left = Date.now(); return; }
  if (Date.now() - left > 10 * 60 * 1000) uploads.still.clear(); // back after a while is a new visit, also without a reload
  if (!$("list").hidden) uploads.show();
  uploads.look();
});

function showFeedback(pattern, part) {
  const state = overall(pattern, progressOf(pattern));
  const next = part ? state.parts.find((entry) => entry.part === part) : state.done && state.next;
  const words = (markup) => new DOMParser().parseFromString(markup, "text/html").body.textContent;
  const where = next ? (next.done < next.total ? place(next) : next.part.title) : "";
  $("page").style.setProperty("--k", pattern.colour);
  showForm({
    address: site.feedback, title: t("Something wrong or unclear?"),
    fields: { pattern: words(pattern.original), place: where ? words(where) : "whole pattern" },
    back: backTo(pattern, part),
    texts: [`<b>${pattern.title}</b>${where && ` · ${where}`}`, t("Tell us about a mistake, a step that is hard to understand, or a tip. If it is about another place, name the piece and the step.")],
    thanks: t("Your message has arrived. We compare it with the pattern. Clear corrections are usually online soon; if something is unclear, it takes longer."),
  });
}

// ---- Name and own password: progress on all devices ----

function showAccount() {
  $("page").style.removeProperty("--k");
  const { me } = account;
  $("page").innerHTML = `<main class="sheet guide person"><h1 tabindex="-1">${me ? t("Hello {name}", { name: escape(me.name) }) : t("My account")}</h1>
    ${me ? `<p id="stored"></p>
    <p>${t("On another device, open this page, tap “I have an account” and enter the same name and password.")}</p>
    <button type="button" id="sign-out">${t("Sign out")}</button>
    <p class="soft">${t("Signing out takes your progress off this device. It stays stored in your account.")}</p>`
    : `${onlyHere() ? `<p class="hint">${onlyHereText}</p>` : ""}<p>${t("With a name and a password of your own, your progress and notes are the same on all your devices.")}</p>
    <form id="sign-in">
      <label for="person-name">${t("Name")}<input id="person-name" autocomplete="username" autocapitalize="words" spellcheck="false" maxlength="60" required></label>
      <label for="person-password">${t("Your own password")}<span class="secret"><input id="person-password" type="password" autocomplete="current-password" minlength="8" maxlength="200" required><button type="button">${t("Show")}</button></span></label>
      <p class="soft">${t("At least 8 characters. Nobody can reset it, so keep it somewhere safe.")}</p>
      <p id="person-hint" class="hint" role="alert" hidden></p>
      <button type="submit">${t("Continue")}</button>
    </form>`}</main><nav class="bottom">${arrow}</nav>`;
  if (me) {
    const stored = () => { if ($("stored")) $("stored").textContent = account.me?.stored ? t("Your progress was last stored {day} at {time}.", { day: day(account.me.stored), time: new Date(account.me.stored).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" }) }) : t("Your progress is not stored yet."); };
    stored();
    account.sync().then(stored);
    $("sign-out").addEventListener("click", async (event) => {
      event.target.disabled = true;
      if (await account.signOut()) { showAccount(); say(t("Signed out.")); }
      else { event.target.disabled = false; say(t("There is no connection. Sign out later, so that nothing is lost.")); }
    });
    return;
  }
  let sure = "";
  showSecret($("person-password"));
  $("sign-in").addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = event.target.querySelector("[type=submit]");
    const [name, password, hint] = [$("person-name").value, $("person-password").value, $("person-hint")];
    button.disabled = true;
    hint.hidden = true;
    try {
      if (await account.signIn(name, password, sure === `${name}\n${password}`) === "done") {
        location.hash = "";
        say(t("Hello {name}. Your progress is now the same on all your devices.", { name: name.trim() }));
        return;
      }
      sure = `${name}\n${password}`;
      hint.textContent = t("Nothing is stored under this name and password yet. New here? Then tap Start. Otherwise check what you typed.");
      button.textContent = t("Start");
    } catch {
      hint.textContent = t("That did not work. Check your connection and try again.");
    }
    hint.hidden = false;
    button.disabled = false;
  });
  $("sign-in").addEventListener("input", () => { sure = ""; $("sign-in").querySelector("[type=submit]").textContent = t("Continue"); $("person-hint").hidden = true; });
}

// ---- The site as an app ----

// The signs as they look on the phone.
const signs = {
  share: '<path d="M12 15V3.5M8 7l4-4 4 4M8.5 10H6v10.5h12V10h-2.5"/>',
  add: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>',
  lines: '<path d="M5 7h14M5 12h14M5 17h14"/>',
  menu: '<path d="M12 5.5v.01M12 12v.01M12 18.5v.01" stroke-width="3.5"/>',
};
const sign = (name) => `<svg class="sign" viewBox="0 0 24 24" aria-hidden="true">${signs[name]}</svg>`;

// The words are those of each browser, so that they can be found on the screen.
function installSteps() {
  const share = t("If you see <b>Share</b> right away, tap it directly.");
  const add = [t("Tap <b>Add</b>.")];
  const webApp = [t("Leave <b>Open as Web App</b> switched on and tap <b>Add</b>.")];
  const dots = [t("Tap the three dots beside the address."), "menu"];
  return {
    safari27: [[`${t("Tap the three lines in the address bar, then <b>Share</b>.")} ${share}`, "share"], [t("Find and tap <b>Add to Home Screen</b>."), "add"], webApp],
    safari26: [[`${t("Tap the three dots beside the address, then <b>Share</b>.")} ${share}`, "share"], [t("Scroll down and tap <b>Add to Home Screen</b>."), "add"], webApp],
    safari: [[t("Tap <b>Share</b>."), "share"], [t("Scroll down and tap <b>Add to Home Screen</b>."), "add"], add],
    apple: [[t("Tap <b>Share</b>. It is beside the address or in the browser's menu."), "share"], [t("Find <b>Add to Home Screen</b> and tap it."), "add"], add],
    chrome: [dots, [t("Tap <b>Install and create shortcut</b>. In older versions it is <b>Add to Home screen</b>."), "add"], [t("Tap <b>Install</b>.")]],
    samsung: [[t("Tap the three lines at the bottom right."), "lines"], [t("Tap <b>Add page to</b>, then <b>Home screen</b>."), "add"], add],
    firefox: [dots, [t("Tap <b>Install</b> or <b>Add to Home screen</b>."), "add"], [t("Tap <b>Add automatically</b>.")]],
    android: [[t("Open the menu of your browser."), "menu"], [t("Tap <b>Install app</b> or <b>Add to Home screen</b>. The name can differ a little."), "add"], [t("Confirm.")]],
    inside: [[t("This window belongs to another app and cannot install anything. Open the page in your browser, such as Safari or Chrome.")], [t("Tap <b>Install</b> there again.")]],
  };
}

function showInstall() {
  $("page").style.removeProperty("--k");
  const steps = installSteps()[install.way];
  // On an iPhone the app does not see what Safari remembers.
  const after = !install.apple ? "" : account.me ? t("The app asks once for your name and your own password. Your progress is there again after that.")
    : t("The app starts empty. To take your progress with you, use an account first, then sign in with it in the app.");
  $("page").innerHTML = `<main class="sheet guide person"><h1 tabindex="-1">${t("Install the app")}</h1>
    <p>${t("Opens with one tap, on the full screen, and also without internet.")}</p>
    ${install.offered ? `<button type="button" id="install-now">${t("Install")}</button>` : `<ol class="how">${steps.map(([text, name]) => `<li><span>${text}</span>${name ? sign(name) : ""}</li>`).join("")}</ol>`}
    ${after && install.way !== "inside" ? `<p class="hint">${after}${account.me ? "" : ` <a href="#account">${t("Use an account")}</a>`}</p>` : ""}</main><nav class="bottom">${arrow}</nav>`;
  $("install-now")?.addEventListener("click", () => { install.ask(); showInstall(); });
}

// ---- Messages and addresses ----

let messageTimer;
function say(text, undo, good = false) {
  $("message").hidden = false;
  $("message").classList.toggle("good", good);
  $("message").firstElementChild.textContent = text;
  const button = $("message").lastElementChild;
  button.hidden = !undo;
  button.onclick = () => { undo(); $("message").hidden = true; };
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => { $("message").hidden = true; }, undo ? 8000 : Math.max(4000, text.length * 80));
}

function takeProgress(pattern, code) {
  try {
    const bytes = bytesOf(code.replaceAll("-", "+").replaceAll("_", "/"));
    const before = progressOf(pattern);
    save(pattern, clean(merge(null, before, JSON.parse(new TextDecoder().decode(bytes))))); // adds to what is here
    say(t("Your progress is here."), () => { putBack(pattern, before); if (open === pattern) showOpen(); });
  } catch {
    say(t("This link is incomplete."));
  }
}

function route() {
  endMode();
  const [address, query = ""] = location.hash.slice(1).split("?");
  const [id, piece, more] = address.split("/");
  if (!$("list").hidden) listScroll = window.scrollY;
  sentForm?.abort();
  open = patterns.find((pattern) => pattern.id === id) || null;
  const wanted = open && several(open) && open.parts[Number(piece) - 1];
  const part = wanted && overall(open, progressOf(open)).parts.some((entry) => entry.part === wanted) && wanted; // not the last rounds of another size
  openPart = part ? part.name : null;
  const code = new URLSearchParams(query).get("progress");
  if (open && code) {
    history.replaceState(null, "", `#${id}`);
    takeProgress(open, code);
  }
  const guide = !open && id === "stitches";
  const person = !open && id === "account" && account.possible;
  const app = !open && id === "app" && install.possible;
  const send = !open && id === "send" && Boolean(site.send);
  const about = !open && id === "feedback" && site.feedback && patterns.find((pattern) => pattern.id === piece);
  $("list").hidden = Boolean(open || guide || person || app || send || about);
  $("page").hidden = !$("list").hidden;
  document.title = open ? `${new DOMParser().parseFromString(open.title, "text/html").body.textContent} – ${word(site.title)}` : word(site.title);
  if (open) showOpen();
  else if (guide) showGuide();
  else if (person) showAccount();
  else if (app) showInstall();
  else if (send) showSend(piece);
  else if (about) showFeedback(about, about.parts[Number(more) - 1]);
  else {
    $("page").innerHTML = "";
    showPerson();
    uploads.show();
    showList();
  }
  window.scrollTo(0, $("list").hidden ? 0 : listScroll);
  if (!$("list").hidden) return;
  $("page").querySelector("h1").focus({ preventScroll: true });
}

window.addEventListener("hashchange", () => { $("message").hidden = true; route(); });
// Changes in another tab or on another device.
function showAgain() {
  if ($("mode").open && !overall(open, progressOf(open)).parts.some((entry) => entry.part.name === modePart)) history.back(); // another piece was chosen elsewhere
  else if ($("mode").open) showMode();
  else if (open) refresh();
  else if (!$("list").hidden) showList();
  const notes = $("mode").open ? $("mode-notes-text") : $("notes");
  if (open && notes && notes.value !== progressOf(open).notes) { // also while somebody writes: the next letter would overwrite the new text
    const { selectionStart: from, value } = notes;
    notes.value = progressOf(open).notes;
    const at = from === value.length ? notes.value.length : from;
    if (notes === document.activeElement) notes.setSelectionRange(at, at);
  }
  if (open && $("deadline") && $("deadline") !== document.activeElement) $("deadline").value = progressOf(open).deadline || "";
}
window.addEventListener("storage", () => {
  account.reread();
  if (reread()) showAgain();
});

if (document.querySelector('link[rel="manifest"]') && location.protocol === "https:" && navigator.serviceWorker) {
  // On the first visit it starts too late to have kept the page, so the page is fetched once more for opening it offline.
  if (!navigator.serviceWorker.controller) {
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      for (const file of [location.pathname, ...[...document.querySelectorAll('link[rel="stylesheet"], script[src]')].map((item) => item.href || item.src)]) fetch(file).catch(() => {});
    }, { once: true });
  }
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

reread();
// Counts from before the marks belong to the pattern as it is now.
for (const pattern of patterns) {
  const entry = everything[pattern.id];
  if (entry?.done && !entry.marks) everything = { ...everything, [pattern.id]: { ...entry, marks: marksOf(pattern, clean(entry)) } };
}
store();
route();
account.sync();
