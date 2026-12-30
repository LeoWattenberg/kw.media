---
id: 990012
slug: "zweite-tonspur-zu-einem-youtube-video-hinzufugen-youtube-studio"
path: "/youtube-tipps-de/zweite-tonspur-zu-einem-youtube-video-hinzufugen-youtube-studio/"
title: "Eine zweite Tonspur zu einem YouTube-Video hinzufügen | YouTube Studio"
excerpt: "So lädst du eine zweite Tonspur in YouTube Studio hoch, stimmst Timing und Lautheit auf das Original ab und ersetzt eine automatische Synchronisierung."
date: "2026-12-22T16:08:18"
modified: "2026-12-22T16:08:18"
locale: "de"
translationKey: "video:7vlZF3QhovQ"
category: "video-tutorial"
relatedPosts: ["/youtube-tipps-de/youtube-ubersetzt-bereits-ihre-titel-schlecht-youtube-studio/", "/youtube-tipps-de/youtubes-neue-ausdrucksstarke-sprache-ki-besser-als-menschliche-synchronisationen/", "/youtube-tipps-de/youtube-updates-verwirrung-um-abonnieren-und-autodubbing-vollstandig-ausgerollt/"]
image: "https://i.ytimg.com/vi/7vlZF3QhovQ/maxresdefault.jpg"
authorName: "Martin Koytek"
sourceUrl: "https://www.youtube.com/watch?v=7vlZF3QhovQ"
video:
  youtubeId: "7vlZF3QhovQ"
  embedUrl: "https://www.youtube.com/embed/7vlZF3QhovQ"
  watchUrl: "https://www.youtube.com/watch?v=7vlZF3QhovQ"
  thumbnailUrl: "https://i.ytimg.com/vi/7vlZF3QhovQ/maxresdefault.jpg"
sources:
  - title: "Titel, Beschreibungen und Thumbnails in anderen Sprachen"
    url: "https://youtu.be/sdiDuqNw8fc"
  - title: "Die Variante mit KI-Stimme"
    url: "https://youtu.be/qKjWYxOfqg8"
  - title: "YouTube-Hilfe zu mehrsprachigen Audiotracks"
    url: "https://support.google.com/youtube/answer/13338784?hl=de"
postCta:
  text: "Weitere Anleitungen zu YouTube Studio findest du in unseren {page}."
  pagePath: "/de/youtube-tipps/"
  pageTitle: "YouTube-Tipps und -Tricks"
---

<!-- kwm:article:start -->
Mit einer zweiten Tonspur kannst du ein YouTube-Video in zwei Sprachen auf demselben Kanal veröffentlichen. YouTube kann die Tonspur in der bevorzugten Sprache abspielen. Im Player lässt sich die Sprache jederzeit wechseln.

## Tonspur in YouTube Studio hinzufügen

Prüfe unter **Einstellungen → Kanal → Verfügbarkeit der Funktionen**, ob die **erweiterten Funktionen** aktiviert sind. Kontrolliere in den Videodetails unter **Mehr anzeigen** auch die Sprache des Originals. Bei einem von Martins Videos zeigte der Player weiterhin die falsche Sprache an, obwohl sie in Studio korrekt eingestellt war.

1. Öffne am Computer in **YouTube Studio** den Bereich **Sprachen** und wähle das Video aus.
2. Klicke auf **Sprache hinzufügen** und wähle die Sprache deiner Synchronfassung.
3. Klicke neben **Synchronisierung** auf **Hinzufügen** und anschließend auf **Datei auswählen**. Lade eine reine Audiodatei hoch, die ungefähr so lang ist wie das Video.
4. Klicke auf **Veröffentlichen**. Sobald die Verarbeitung abgeschlossen ist, öffne das Video und prüfe die neue Spur unter **Einstellungen → Audiotrack**.

## Die neue Stimme ans Bild anpassen

Dupliziere die Timeline in deinem Schnittprogramm, schalte die ursprüngliche Stimme stumm und nimm die neue Fassung auf einer eigenen Spur auf. Musik und Soundeffekte bleiben an denselben Stellen und gleich laut. Wenn YouTube in der zusätzlichen Spur andere urheberrechtlich geschützte Inhalte erkennt als im Original, kann die Spur entfernt werden. Das Bild bleibt dasselbe. Wenn du aus der Timeline etwas herausschneidest, kann alles danach asynchron werden.

Wenn eine übersetzte Zeile zu lang ist, kürze zuerst die Pausen. Falls es zum Bild passt, kannst du auch etwas früher einsetzen. Martin hat nur zwei Zeilen beschleunigt, jeweils um höchstens etwa zehn Prozent. Wenn eine Zeile dann immer noch zu lang ist, kürze den Text. Exportiere die Tonspur bis zum selben Endpunkt wie das Video.

Falls du nur noch die fertige Mischung hast, zeigt das Video einen Weg, die Hintergrundgeräusche und Musik in DaVinci Resolve Studio zurückzugewinnen. Teile die Stereospur in zwei Monospuren, aktiviere auf beiden im Inspector den **Dialogue Separator** und schalte Stimme und Umgebungsgeräusche stumm. Wo die ursprüngliche Stimme zu hören war, kann die Musik an Klarheit verlieren. Die neue Stimme kann das teilweise verdecken. Ein separater Export von Musik und Effekten erleichtert künftige Synchronfassungen.

## Lautheit an das Original angleichen

Vergleiche vor dem Hochladen beide Spuren. Im Tutorial lag das Original bei −14,3 LUFS und der erste Export der Synchronfassung bei −18,9 LUFS. In Resolve unter **Deliver → Audio** ergab die YouTube-Vorgabe mit **Normalize to standard** nur −19,9 LUFS, weil die lauteste Spitze den Grenzwert erreichte. Mit **Optimize to standard** kam Martin auf −14,7 LUFS und damit näher ans Original. Ist das Original leiser, orientiere dich an dessen Lautheit. Martin exportierte eine 24-Bit-WAV-Datei mit der Vorgabe **Audio Only**.

## Eine automatische Synchronfassung ersetzen

Wenn YouTube für die gewünschte Sprache bereits eine Synchronfassung erstellt hat, lösche sie zuerst im Menü **Audio** der betreffenden Sprache. Während YouTube den Ersatz verarbeitet, kann die Sprache im Player vorübergehend fehlen. Bei Martins beiden Beispielen dauerte das rund 13 Minuten beziehungsweise zweieinhalb Stunden. Wähle dafür einen Zeitpunkt, an dem eine solche Lücke verkraftbar ist.

Du kannst auch [eigene Übersetzungen für Titel und Beschreibung sowie lokalisierte Thumbnails hinzufügen](/youtube-tipps-de/youtube-ubersetzt-bereits-ihre-titel-schlecht-youtube-studio/). Sobald genügend Daten vorliegen, kannst du unter **Analytics → Erweiterter Modus → Audiotrack** die Aufrufe und die Wiedergabezeit nach Sprache vergleichen.
<!-- kwm:article:end -->

<!-- kwm:transcript:start -->
## Transkript

[Derselbe Satz erst auf Englisch, dann auf Deutsch.]

Dasselbe Video, zwei Sprachen. Und beides bin ich. Diesmal ohne KI. Das ist eine zweite Tonspur in einem ganz normalen YouTube-Video. Wenn YouTube davon ausgeht, dass dein Publikum lieber Deutsch hört, spielt es die deutsche Tonspur ab. Du kannst als Creator beide Sprachen auf demselben Kanal anbieten. Ich zeige dir, wie du die Spur erstellst und bei YouTube hochlädst.

Zuerst die Kurzfassung. Öffne YouTube Studio am Computer. Klicke links auf **Sprachen** und dann auf das Video, das du bearbeiten möchtest. Klicke auf **Sprache hinzufügen** und wähle deine Sprache aus. Klicke neben **Synchronisierung** auf **Hinzufügen**, dann auf **Datei auswählen**. Wähle die Audiodatei aus und klicke auf **Veröffentlichen**. Das waren schon alle Klicks.

Vorher brauchst du zwei Dinge. Eine reine Audiodatei, die ungefähr so lang ist wie dein Video, und die erweiterten Funktionen auf deinem Kanal. Am 11. Dezember hat YouTube angekündigt, dass alle Kanäle mit freigeschalteten erweiterten Funktionen Zugriff bekommen. Wenn du im vergangenen Jahr danach gesucht und die Funktion nicht gefunden hast, schau jetzt noch mal nach. Und wenn du die fertige Audiodatei schon hast, kannst du hier aufhören. Viel Glück. Du könntest es brauchen.

Die Klicks waren bei mir nie das Problem. Bei einem meiner Videos hängt die falsche Sprache fest. Bei einem anderen belegte YouTubes eigene Synchronfassung den Platz für meine. Und mein erster Export war viel leiser als das Video. Deshalb gehen wir alles in der Reihenfolge durch, in der du es brauchst, und zwar an einem echten Video von diesem Kanal, dem über übersetzte Titel. Das ist auf Englisch und bekommt jetzt eine deutsche Tonspur.

Hast du überhaupt Zugriff? Geh in Studio zu **Einstellungen → Kanal → Verfügbarkeit der Funktionen**. Die **erweiterten Funktionen** müssen aktiviert sein. Eine bestätigte Telefonnummer reicht dafür nicht. YouTube möchte auch einen gewissen Kanalverlauf sehen. Alternativ kannst du dich per Ausweis oder Video verifizieren. Das geht schneller.

Prüfe vor dem Hochladen die Sprache des Videos selbst. Das hier ist mein HUD-Tutorial. Darin spreche ich durchgehend Englisch. In YouTube Studio stand als Videosprache Englisch. Im Player stand „Deutsch (Original)“, und zwar seit zwei Wochen. Beim Hochladen legst du die Sprache in den Videodetails unter **Mehr anzeigen** fest. Wenn sie bei dir falsch ist, korrigiere sie trotzdem. Laut YouTube werden dadurch zumindest die automatischen Synchronfassungen neu erstellt. Ob sich die Anzeige im Player dann auch ändert, kann ich dir nicht versprechen. Bei mir hat sie sich nicht geändert.

Jetzt brauchst du jemanden, der die andere Sprache spricht. Dafür kannst du jemanden bezahlen oder KI nutzen. Das habe ich in einem anderen Video gemacht. Heute mache ich es selbst. Ich spreche Deutsch, das ist also die günstige Variante. Wenn du die Sprache nicht sprichst, lies den Text bitte nicht einfach ab. Das hört man.

Also bauen wir die Audiodatei. Ich bin in DaVinci Resolve, das Prinzip ist in anderen Schnittprogrammen dasselbe. Im besten Fall liegen deine Stimme und die Musik auf getrennten Spuren. Dupliziere die Timeline. Schalte in der Kopie die englische Stimme stumm und lege die neue Stimme auf eine eigene Spur. Die Musik lässt du so, wie sie ist. Dasselbe gilt für die Soundeffekte. Dieselben Stücke, dieselbe Stelle, dieselbe Lautstärke. Wenn YouTube feststellt, dass sich urheberrechtlich geschützte Inhalte in deiner zweiten Tonspur vom Original unterscheiden, kann die Datei entfernt werden. So steht es im Hilfeartikel.

Wenn im Original bei etwa zwei Minuten ein Stück läuft, muss es in deiner Synchronfassung ebenfalls bei zwei Minuten laufen. Schneide bitte nichts heraus. Die Zuschauer sehen weiterhin das Originalvideo. Nur der Ton ändert sich. Wenn du hier zwei Sekunden herausschneidest, ist danach alles um zwei Sekunden verschoben. Richte den Ton am Bild aus.

Deutsch braucht etwas mehr Platz als Englisch. Ich hatte 62 Zeilen, von denen 14 zu lang waren. Jede deutsche Zeile setzt dort ein, wo die englische anfängt, weil sich an der Stelle das Bild ändert. Wenn eine Zeile zu lang ist, kürze ich zuerst die Pausen. Reicht das nicht, setze ich etwas früher ein, höchstens eine halbe Sekunde. Erst danach erhöhe ich das Tempo. Das waren zwei Zeilen mit höchstens etwa zehn Prozent mehr Tempo. Wenn das immer noch nicht reicht, streich Wörter. Die Tondatei endet dort, wo das Video endet. YouTube sagt, sie soll ungefähr gleich lang sein. Ich mache sie genau gleich lang, dann muss ich darüber nicht nachdenken.

Was, wenn du nur noch das fertige Video hast? Stimme und Musik stecken in einer Datei, das Projekt ist längst weg. Dann musst du sie trennen. In Resolve gibt es dafür den **Dialogue Separator**. Du brauchst die Bezahlversion, und die Funktion arbeitet nur mit Monospuren. Teile eine Stereodatei deshalb zuerst in zwei Monospuren und wende den Effekt auf beide an. Klicke auf die Spur und nicht auf den Clip, sonst erscheint er im Inspector nicht. Aktiviere den Effekt und schalte Stimme und Umgebungsgeräusche stumm. Als ich nur die Stimme stummgeschaltet hatte, war mehr von mir zu hören.

[Zuerst die Mischung mit Stimme, dann die Fassung mit entfernter Stimme.]

In den Sprechpausen hat sich die Musik kaum verändert. Dort, wo ich gesprochen habe, hat sie etwas gelitten. Genau da kommt aber die neue Stimme hin, also lässt sich das verwenden. Exportiere deine Musik beim nächsten Mal separat. Das ist ein zusätzlicher Export und dauert nur ein paar Sekunden.

Nächstes Problem. Mein erster Export liegt bei −18,9 LUFS. Das Video auf YouTube liegt bei −14,3. LUFS sagt ungefähr, wie laut das Ganze wahrgenommen wird. Wer auf Deutsch umschaltet, muss also die Lautstärke nachregeln.

[Die englische und die deutsche Spur sind im Wechsel zu hören.]

Aktiviere auf der **Deliver**-Seite unter **Audio** die Einstellung **Normalize Audio** und wähle **YouTube**. Damit liegt das Ziel bei ungefähr −14. Es gibt zwei Optionen. **Normalize to standard** war bereits ausgewählt. Damit kam meine Datei bei −19,9 heraus, also noch leiser. Die Normalisierung stoppt, sobald die lauteste Spitze den Grenzwert erreicht. Mit **Optimize to standard** kam ich auf −14,7, deshalb habe ich das genommen. Wenn dein Original deutlich leiser als −14 ist, orientiere dich an dessen Lautheit.

Dann exportierst du. Es gibt eine Vorgabe namens **Audio Only**. Wähle WAV mit 24 Bit und prüfe, ob **Optimize** noch aktiv ist. YouTube hat die WAV-Datei akzeptiert. MP3 und FLAC stehen auch zur Auswahl, falls du eine kleinere Datei brauchst. Vergleiche die Laufzeit mit der deines Videos. Bei mir sind beide 5 Minuten und 53 Sekunden lang. Wenn du ein paar Sekunden Abweichung hast, finde heraus, woran es liegt. Sonst erfährst du es in den Kommentaren.

Jetzt zum Upload. In diesem Video gibt es schon eine deutsche Spur. Sie stammt von YouTubes automatischer Synchronisierung. Solange sie da ist, kannst du deine eigene nicht hinzufügen. Hör dir den ersten Satz an. Auf Englisch sage ich *Dreadmoor*. Die automatische Fassung sagt: „Das ist mein Video über Dredge, ein Horror-Angelspiel.“ Sie sagt *Dredge*. Das ist das falsche Spiel, ausgerechnet im Video darüber, dass YouTube genau das verwechselt hat.

Ich klicke auf die Sprache Deutsch, dann unter **Audio** auf die drei Punkte und auf **Löschen**. Damit ist die Spur weg und lässt sich nicht wiederherstellen. Wenn du sie behalten möchtest, nimm sie vorher auf. Bleib in diesem Fenster, denn dort gibt es jetzt die Schaltfläche **Hinzufügen**. Wähle die Datei aus, veröffentliche sie und klicke dann auf **Aktualisieren**. Bei mir stand danach erst, dass gelöscht wird. Dann erschien wieder **Hinzufügen**, als wäre mein Upload nie passiert. Ich habe noch mal geklickt. Das musst du aber nicht. Warte ein paar Sekunden, dann zeigt Studio an, dass die Spur verarbeitet wird. Solange das Fenster offen ist, kannst du auch gleich deinen eigenen Titel und deine eigene Beschreibung eintragen. Wie das geht, zeige ich im anderen Video.

Dann heißt es warten. Studio zeigt an, dass die Spur verarbeitet wird. Bei meinem Fabrik-Tutorial dauerte das ungefähr zweieinhalb Stunden. In der Zeit gab es im Video überhaupt keine englische Spur. Die alte war weg und meine noch nicht da. Mach das also nicht an dem Tag, an dem dein Video gerade durchstartet. Diesmal hat es ungefähr 13 Minuten gedauert. Zwischendurch habe ich nachgeschaut, und im Player gab es vorübergehend kein Deutsch.

Wenn die Verarbeitung abgeschlossen ist, prüfe die Spur auf der Videoseite. Klicke auf das Zahnrad und dann auf **Audiotrack**. Wenn du wissen willst, ob sich jemand die Spur anhört, geh zu **Analytics → Erweiterter Modus → Audiotrack**. Dort siehst du die Aufrufe und die Wiedergabezeit pro Sprache. Gib dem Ganzen ein paar Wochen, damit genug Daten zusammenkommen. Dieses Video hat übrigens auch eine deutsche Tonspur. Das bin ebenfalls ich. Wechsle mal rüber und sag mir in den Kommentaren, wo es nicht passt. Mach’s gut und bis dann.
<!-- kwm:transcript:end -->
