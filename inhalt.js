/*
  ====================================================================
  HIER ÄNDERST DU DIE TEXTE UND LINKS DER WEBSITE.
  Nur Text zwischen den Anführungszeichen ändern. Leere Links ("") werden nicht angezeigt.
  Die Songs kommen automatisch aus YouTube (songs_aktualisieren.bat → songs.js).
  Leistungen und Preise stellst du im Admin ein (newxcall.github.io/admin.html → „Musik“).
  ====================================================================
*/
window.INHALT = {
  kuenstlername: "Newcall",
  untertitel: "Producer · Mixing · Mastering · Vocals",
  kurztext: "Seit 7 Jahren baue ich Songs von der ersten Idee bis zum fertigen Master. Beat, Gesang, Mix und Master mache ich selbst.",

  // Ganz oben auf der Seite: das neueste Video (Datei liegt im Ordner video/)
  video: {
    titel: "Phase",
    untertitel: "Lyrics Video",
    datei: "video/phase.mp4",
    bild: "video/phase.jpg",
    link: "https://www.youtube.com/@newcall3843"
  },

  // Unveröffentlichte Songs
  unreleased: "https://www.youtube.com/@newcall3843",

  // Aufträge & Kommissionen laufen über Instagram
  kommission: "https://www.instagram.com/New._.call",

  socials: {
    youtube: "https://www.youtube.com/@newcall3843",
    instagram: "https://www.instagram.com/New._.call",
    spotify: "https://open.spotify.com/intl-de/artist/2d4HQ05QBgt1most7wdx7U",
    applemusic: "https://music.apple.com/de/artist/newcall/1567614364",
    amazonmusic: "https://amazon.de/music/player/artists/B09541DB8X/newcall",
    tiktok: "",
    soundcloud: ""
  },

  // Nur falls der Lizenz-Dienst nicht erreichbar ist (sonst kommen Leistungen + Preise aus dem Admin)
  leistungen: [
    { titel: "Produktion", text: "Beat oder komplettes Instrumental, vom Sounddesign bis zum fertigen Arrangement." },
    { titel: "Mixing", text: "Klarer, druckvoller Mix, in dem jede Spur ihren Platz hat. Vocals stehen vorne." },
    { titel: "Mastering", text: "Laut, sauber und bereit für Spotify, Apple Music und Co." },
    { titel: "Gesang & Vocals", text: "Eigener Gesang, Hooks, Backings und Vocal-Editing für deinen Song." }
  ],

  // Hörbeispiele „Vorher / Nachher“ unter den Leistungen. Solange die Liste leer ist, erscheint der Bereich nicht.
  // Beide Dateien müssen denselben Ausschnitt haben (gleicher Anfang, gleiche Länge, am besten 20 bis 40 Sekunden).
  // Beispiel: { titel: "Mastering", text: "Deutschpop, 90 BPM", vorher: "beispiele/master-vorher.mp3", nachher: "beispiele/master-nachher.mp3" }
  hoerbeispiele: [
  ],

  ueberMich: [
    "Ich mache seit sieben Jahren Musik, als Producer, als Mixing- und Mastering-Engineer und als Sänger.",
    "Weil ich jeden Schritt selbst mache, passen Beat, Gesang, Mix und Master von Anfang an zusammen. Du bekommst ehrliches Feedback, schnelle Antworten und so viele Korrekturen, bis es passt."
  ],

  fakten: [
    { zahl: "7+", text: "Jahre Erfahrung" },
    { zahl: "4", text: "Bereiche aus einer Hand" }
  ],

  appsLink: "https://newxcall.github.io/#apps",
  startLink: "https://newxcall.github.io/",
  impressumLink: "https://newxcall.github.io/impressum.html"
};
