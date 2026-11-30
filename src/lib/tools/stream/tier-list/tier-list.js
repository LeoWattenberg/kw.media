(()=>{
'use strict';
const KEY='kwm-tierlist-v1';
/* kw.media-Branding laut Visual Styleguide: Orange #ff6900, Schrift Ubuntu, Logo nur auf klar hellem oder klar dunklem Grund */
const KWM_YT='https://www.youtube.com/@koytekwattenbergmedia', KWM_SUB_URL=KWM_YT+'?sub_confirmation=1';
/* KWM_BRAND kommt von der Astro-Seite: kw.media-Logos und Favicon aus public/ als Data-URIs */
const KWM_COLOR='#ff6900', KWM_BG='#1e1e1e', KWM_LOGO_AR=KWM_BRAND.ar;
const KWM_LOGO_LIGHT=KWM_BRAND.light; /* weiße Schrift – für dunkle Hintergründe */
const KWM_LOGO_DARK=KWM_BRAND.dark; /* schwarze Schrift – für helle Hintergründe */
const KWM_ICON=KWM_BRAND.icon; /* Kurzlogo „kw·“ – Favicon */
const FONT='Ubuntu, "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif';
const GAP=8,PAD=8,ROWGAP=8;
const FORMATS=['16:9','9:16','1:1'],FILLS=['placeholder','transparent','magenta','blue','green'],QUEUES=['show','hidden','off'];
const IMG_RE=/^data:image\/(png|jpeg|webp|gif);base64,/;
const PRESETS={
  classic:[['S','#ff7f7f'],['A','#ffbf7f'],['B','#ffdf7f'],['C','#ffff7f'],['D','#bfff7f'],['F','#7fff7f']],
  meme:[['S-Tier','#ff7f7f'],['Cool','#ffbf7f'],['I guess','#ffdf7f'],['They tried','#c6f27a'],['F-Tier','#86e886'],['Perish','#7fd4ff']],
  topflop:[['Top','#4ade80'],['Gut','#bef264'],['Okay','#fde047'],['Naja','#fdba74'],['Flop','#f87171']],
  topflop_en:[['Top','#4ade80'],['Good','#bef264'],['Okay','#fde047'],['Meh','#fdba74'],['Flop','#f87171']]
};
const TIER_COLORS=['#ff7f7f','#ffbf7f','#ffdf7f','#ffff7f','#bfff7f','#7fff7f','#7fffff','#7fbfff','#bf7fff'];
const TEXT_COLORS=['#e11d48','#ea580c','#ca8a04','#16a34a','#0891b2','#2563eb','#7c3aed','#db2777','#475569'];
const CAM_SVG='<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 10l4.55-2.28A1 1 0 0 1 21 8.62v6.76a1 1 0 0 1-1.45.9L15 14"/><rect x="3" y="6" width="12" height="12" rx="2"/></svg>';

const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const IS_STREAM_WIN=/stream/i.test(location.hash)||!!window.obsstudio;
const uid=()=>'x'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const isHex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
const hexRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const x=hexRgb(a),y=hexRgb(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('');};
const lighten=(h,t)=>mix(h,'#ffffff',t);
const rgba=(h,a)=>{const [r,g,b]=hexRgb(h);return `rgba(${r},${g},${b},${a})`;};
function lum(h){const L=hexRgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);});return .2126*L[0]+.7152*L[1]+.0722*L[2];}
function textOn(h){return lum(h)>.2?'#000000':'#ffffff';}
const brandLogoFor=bg=>{const l=lum(bg);return l<.16?KWM_LOGO_LIGHT:l>.55?KWM_LOGO_DARK:null;};
function isoWeek(d){const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);const y0=new Date(Date.UTC(t.getUTCFullYear(),0,1));return Math.ceil(((t-y0)/864e5+1)/7);}
const makeTiers=k=>(PRESETS[k+'_'+LANG]||PRESETS[k]).map(([label,color])=>({id:uid(),label,color,items:[]}));
const itemName=it=>it?(it.type==='text'?it.text:(it.name||'')):'';
const slug=s=>(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'tierlist';

/* ---------- Sprachen (DE/EN) ---------- */
const I18N={
de:{
  pageTitle:'Tierlist · kw.media', appName:'Tierlist', tagline:'läuft lokal, ohne Werbung',
  addImages:'+ Bilder', addText:'+ Text', menuList:'Liste ▾', resetPlace:'Alles zurück in den Pool', saveTpl:'Vorlage speichern <small>.json</small>', loadTpl:'Vorlage laden', newList:'Neue leere Liste',
  menuExport:'Export ▾', exp11:'Bild 1:1 <small>Insta · Threads · X</small>', exp916:'Bild 9:16 <small>Story · Shorts</small>', exp169:'Bild 16:9 <small>YouTube · Discord</small>', expVideo:'Zeitraffer-Video <small>Shorts · Reels · TikTok</small>',
  popup:'Stream-Fenster ↗', popupTitle:'Eigenes Fenster für die OBS-Fensteraufnahme', streamView:'Stream-Ansicht <kbd>F</kbd>', help:'Hilfe', langLabel:'English', langCode:'ENG',
  pool:'Pool', shuffle:'Mischen', poolHint:'Ziehen – oder anklicken und <kbd>1</kbd>–<kbd>9</kbd> drücken', poolCount:'{n} Items',
  poolEmpty:'Bilder hier reinziehen, mit <kbd>Strg</kbd>+<kbd>V</kbd> einfügen oder oben <b>+ Bilder</b> – alles bleibt auf deinem Rechner.', allPlaced:'Alles einsortiert ✓',
  cardList:'Liste', fTitle:'Titel', fHandle:'Kanal / Handle (optional)', handlePh:'@deinkanal', tierPreset:'Tier-Vorlage', presetChoose:'Vorlage wählen …', presetClassic:'Klassisch (S–F)', presetMeme:'Meme (S-Tier … Perish)', presetTopflop:'Top &amp; Flop', addTier:'+ Tier',
  aColor:'Farbe', aName:'Name', mvUp:'Nach oben', mvDown:'Nach unten', delTier:'Tier löschen', newTier:'Neu',
  cardLayout:'Layout', fFormat:'Format', camSlots:'Cam-Slots', none:'Keine', camFill:'Cam-Fläche',
  fillPlaceholder:'Platzhalter – Cam in OBS drüberlegen', fillTransparent:'Transparent – für OBS-Browserquelle', fillMagenta:'Magenta – Chroma Key (empfohlen)', fillBlue:'Blau – Chroma Key', fillGreen:'Grün – Chroma Key (filtert grüne Tiers mit)',
  camRing:'Rahmen um die Cam', queue:'Warteschlange im Bild', qShow:'Zeigen', qHidden:'Verdeckt', off:'Aus', names:'Namen auf den Bildern',
  logo:'Logo neben dem Titel (optional)', logoPick:'Logo wählen', logoDel:'Entfernen', showBrand:'„made with kw.media“ anzeigen', bgColor:'Hintergrund', accentColor:'Akzent',
  cardItems:'Items', textItems:'Text-Items (eins pro Zeile)', textItemsPh:'z. B. Spiele, Snacks, Chatter …', addTexts:'Text-Items hinzufügen', autoNext:'Nach dem Einsortieren automatisch weiter',
  cardChat:'Chat-Voting', chatSource:'Quelle', srcSyth:'YouTube · SimpleYTH', twitchChannel:'Twitch-Kanal', twitchPh:'deinkanal',
  sythChannel:'Kanal in SimpleYTH', sythPh:'Kanalname oder UC…', sythKey:'SimpleYTH-API-Key', sythKeyPh:'syth_…',
  sythHint:'Liest den YouTube-Chat (und, wenn verknüpft, Twitch) über SimpleYTH. Den Key findest du im SimpleYTH-Dashboard unter /Api. Er bleibt nur in diesem Browser gespeichert und geht nur an SimpleYTH. In einer OBS-Browserquelle trägst du ihn einmal über „Interagieren“ ein.', connect:'Verbinden', disconnect:'Trennen',
  stOff:'Nicht verbunden', stConnecting:'Verbinde …', stReconnecting:'Verbindung weg – versuche es erneut …', stOn:'Verbunden mit #{ch} – Chat kann abstimmen', stOnSyth:'Verbunden mit #{ch} über SimpleYTH – Chat kann abstimmen', stRetryWhy:'{s} – versuche es erneut …', stBadKey:'SimpleYTH lehnt den Key ab – im Dashboard unter /Api prüfen', stBadChannel:'#{ch} gehört nicht zu diesem SimpleYTH-Key', stError:'Fehler', stNoAnswer:'#{ch} antwortet nicht – Kanalname richtig?', stImpossible:'Verbindung nicht möglich', raw:'{s}',
  countdown:'Countdown pro Item', voteBang:'Nur Befehle mit ! zählen', chatBadges:'„Chat vs. ich“ zeigen',
  chatHint:'Abgestimmt wird, solange ein Item im Spotlight ist. Zuschauer tippen die Tier-Nummer oder den Namen, z. B. „1“, „S“ oder „!cool“. Eine Stimme pro Person, die letzte zählt. Kein Login nötig.',
  cardKeys:'Tasten', kSpace:'Leertaste', kSpaceD:'Nächstes Item ins Spotlight', k19D:'Aktuelles Item in Tier 1–9', k0D:'Zurück in den Pool', kDel:'Entf', kDelD:'Item löschen', kUndo:'Strg+Z', kUndoD:'Rückgängig', kEnterD:'Chat-Ergebnis übernehmen', kVD:'Abstimmung stoppen/fortsetzen', kFD:'Stream-Ansicht an/aus',
  trash:'🗑 Hier ablegen zum Löschen', fileDrop:'Bilder hier ablegen', streamHint:'<kbd>Esc</kbd> zurück · <kbd>F11</kbd> Vollbild · <kbd>Leertaste</kbd> nächstes · <kbd>1–9</kbd> einsortieren',
  vidTitle:'Zeitraffer-Video', vidIntro:'Spielt das Einsortieren in der Reihenfolge ab, in der du die Items platziert hast – mit Chat-Ergebnis, wenn abgestimmt wurde.', vidLength:'Länge', vidApprox:'ca. {n} s',
  vidIdle:'Die Aufnahme läuft in Echtzeit – das Fenster dabei offen und im Vordergrund lassen.', vidInfo:'{n} Items · ca. {s} s · Die Aufnahme läuft in Echtzeit – das Fenster dabei offen und im Vordergrund lassen.',
  vidNothing:'Noch nichts einsortiert – erst ein paar Items in die Tiers packen.', vidNoRec:'Dein Browser kann hier kein Video aufnehmen – bitte ein aktuelles Chrome oder Edge nutzen.',
  vidRecording:'Video wird aufgenommen (ca. {s} s) – Fenster bitte offen und im Vordergrund lassen.', vidCreate:'Video erstellen', vidCancel:'Abbrechen', close:'Schließen', vidCancelled:'Abgebrochen.',
  vidDoneWebm:'Fertig – als WebM gespeichert. YouTube nimmt das direkt, für Instagram oder TikTok ggf. in MP4 umwandeln.', vidDoneMp4:'Fertig – als MP4 gespeichert.', vidHidden:' Achtung: Das Fenster war zwischendurch im Hintergrund, das Video kann ruckeln.', fileTimelapse:'zeitraffer',
  helpTitle:'So kommt die Tierliste in deinen Stream',
  helpIntro:'Alles läuft lokal in deinem Browser: keine Uploads, keine Werbung, kein Tracking. Gespeichert wird automatisch im Browser – für Backups und zum Teilen „Liste ▾ → Vorlage speichern“.',
  helpObsH:'OBS einrichten',
  helpObs1:'<b>Stream-Fenster (empfohlen):</b> „Stream-Fenster ↗“ öffnet die saubere Ansicht in einem eigenen Fenster („Tierlist · Stream“). In OBS eine <i>Fensteraufnahme</i> davon anlegen und die Kamera als eigene Quelle über den Cam-Slot legen. Du steuerst im Hauptfenster, alles wird live gespiegelt. Fensterränder in OBS mit <kbd>Alt</kbd> + Ziehen wegschneiden.',
  helpObs2:'<b>Kamera hinter der Liste:</b> Cam-Fläche „Magenta“ wählen, auf die Fensteraufnahme einen Chroma-Key-Filter mit der Key-Farbe Magenta legen und die Kamera darunter platzieren. Magenta kommt in der Tierliste sonst nicht vor – Grün würde die grünen Tiers mit wegfiltern.',
  helpObs3:'<b>OBS-Browserquelle:</b> Quelle „Browser“ → „Lokale Datei“ → diese HTML-Datei, Größe 1920×1080 (oder 1080×1920). Die Datei startet in OBS direkt in der Stream-Ansicht. Mit Cam-Fläche „Transparent“ liegt die Kamera darunter. Bedienen über Rechtsklick → „Interagieren“, <kbd>F</kbd> blendet die Bedienelemente ein.',
  helpKeys:'<kbd>Leertaste</kbd> nächstes Item · <kbd>1</kbd>–<kbd>9</kbd> einsortieren · <kbd>0</kbd> zurück in den Pool · <kbd>Entf</kbd> löschen · <kbd>Strg+Z</kbd> rückgängig · <kbd>F</kbd> Stream-Ansicht · Doppelklick auf Item oder Tier = umbenennen · <kbd>Strg+V</kbd> fügt kopierte Bilder ein.',
  helpDeck:'Stream Deck: Aktion „Hotkey“ mit diesen Tasten – das Tierlisten-Fenster muss dafür im Fokus sein.',
  helpFont:'Schrift: Ist „Ubuntu“ auf dem Rechner installiert, nutzt die Tierliste sie automatisch – sonst die Systemschrift.',
  helpTlH:'Zeitraffer &amp; „Chat vs. ich“',
  helpTl:'„Export ▾ → Zeitraffer-Video“ spielt dein Einsortieren als Video ab (9:16, 1:1 oder 16:9). Hat der Chat abgestimmt, merkt sich das Tool sein Ergebnis pro Item: Wo du anders entschieden hast, zeigt eine kleine Markierung, wo der Chat das Item hingesteckt hätte, und unter dem Titel steht, wie oft ihr euch einig wart.',
  helpChatH:'Chat-Voting',
  helpChat:'Twitch-Kanal eintragen, „Verbinden“ – fertig, ein Login braucht es nicht. YouTube geht über SimpleYTH mit deinem Key. Sobald ein Item im Spotlight ist, stimmt der Chat ab: Tier-Nummer („1“), Tier-Name („cool“, „S-Tier“) oder der Anfangsbuchstabe, wenn er eindeutig ist („s“). Jede Person hat eine Stimme, die letzte zählt. <kbd>Enter</kbd> sortiert das Item dorthin, wo der Chat vorne liegt, mit <kbd>1</kbd>–<kbd>9</kbd> entscheidest du selbst. <kbd>V</kbd> stoppt die Abstimmung. Die Verbindung läuft im Hauptfenster, das Stream-Fenster zeigt die Stimmen live mit. Beim nächsten Öffnen verbindet sich die Datei automatisch wieder.',
  gotIt:'Alles klar',
  spotHead:'Jetzt dran', spotLeft:'noch {n}', spotAllIn:'alles drin ✓', spotHint:'Leertaste = nächstes Item', queueShow:'Als Nächstes', queueHidden:'Was kommt wohl?',
  chatTip:'Chat: {r} tippen', chatLead:'Chat: {label} · {p} %', votes1:'{n} Stimme', votesN:'{n} Stimmen', votesEnded:' · beendet',
  statsLine:'Chat & ich einig: {a} von {n}', badgeTitle:'{name} – Chat wollte: {tier} ({p} %)',
  outroHead:'CHAT VS. ICH', outroCount:'{a} von {n}', outroAll:'Komplett einer Meinung', outroMost:'Meistens einer Meinung', outroDiff:'Der Chat sieht das anders …',
  defaultTitle:'Tierliste der Woche · KW {w}',
  qSort:'Einsortieren:', qPool:'Pool', qNext:'Weiter ›', keyN:'Taste {n}', qChat:'Chat: {label} {p} % ⏎', qChatNone:'Chat: noch keine Stimmen',
  tStorageFull:'Browser-Speicher ist voll – sicher die Liste über „Vorlage speichern“.', tNothingUndo:'Nichts zum Rückgängigmachen', tUndone:'Rückgängig gemacht',
  tPickFirst:'Erst ein Item wählen – Leertaste oder anklicken', tPoolEmpty:'Pool ist leer – alles einsortiert 🎉', tDeleted:'Gelöscht – Strg+Z holt’s zurück',
  tLoadingImgs:'Lade {n} Bilder …', tNoImgs:'Keine Bilder gefunden', tImgs1:'1 Bild hinzugefügt', tImgsN:'{n} Bilder hinzugefügt', tTexts1:'1 Text-Item hinzugefügt', tTextsN:'{n} Text-Items hinzugefügt',
  tTplLoaded:'Vorlage geladen', tTplBad:'Das ist keine gültige Tierlisten-Vorlage.', tTplSaved:'Vorlage gespeichert', tReset:'Alles zurück im Pool', tShuffled:'Pool gemischt', tPreset:'Tier-Vorlage übernommen',
  tPopupBlocked:'Popup blockiert – bitte Popups für diese Datei erlauben.', tPopupOpen:'Stream-Fenster offen – in OBS als Fensteraufnahme hinzufügen.',
  tExportFail:'Export fehlgeschlagen', tExported:'Bild {f} exportiert', tLogoOk:'Logo übernommen', tLogoFail:'Das Logo konnte nicht geladen werden',
  tEnterChannel:'Bitte erst den Kanal eintragen', tEnterKey:'Bitte erst den SimpleYTH-Key eintragen', tNoVote:'Gerade läuft keine Abstimmung', tVoteStopped:'Abstimmung gestoppt', tVoteResumed:'Abstimmung läuft weiter', tNoVotesYet:'Noch keine Stimmen aus dem Chat', tChatOff:'Chat-Voting ist nicht verbunden',
  advanced:'Erweitert', brandDlgTitle:'Logo ausblenden?',
  brandDlgText:'Die Tierliste ist kostenlos und werbefrei – das kleine „made with kw.media“ ist das Einzige, was wir dafür zurückbekommen. Magst du uns stattdessen mit einem Abo auf YouTube unterstützen? Ausblenden kannst du es so oder so.',
  brandSub:'Abonnieren &amp; ausblenden', brandOffAnyway:'Trotzdem ausblenden', brandKeep:'Doch anlassen',
  confirmNew:'Neue leere Liste anfangen? Tipp: vorher als Vorlage speichern. (Strg+Z geht trotzdem)', promptText:'Text ändern', promptName:'Name (wird mit „Namen auf den Bildern“ angezeigt)', promptTier:'Tier-Name'
},
en:{
  pageTitle:'Tier List · kw.media', appName:'Tier List', tagline:'runs locally, no ads',
  addImages:'+ Images', addText:'+ Text', menuList:'List ▾', resetPlace:'Move everything back to the pool', saveTpl:'Save template <small>.json</small>', loadTpl:'Load template', newList:'New empty list',
  menuExport:'Export ▾', exp11:'Image 1:1 <small>Insta · Threads · X</small>', exp916:'Image 9:16 <small>Story · Shorts</small>', exp169:'Image 16:9 <small>YouTube · Discord</small>', expVideo:'Time-lapse video <small>Shorts · Reels · TikTok</small>',
  popup:'Stream window ↗', popupTitle:'Separate window for OBS window capture', streamView:'Stream view <kbd>F</kbd>', help:'Help', langLabel:'Deutsch', langCode:'DEU',
  pool:'Pool', shuffle:'Shuffle', poolHint:'Drag – or click and press <kbd>1</kbd>–<kbd>9</kbd>', poolCount:'{n} items',
  poolEmpty:'Drop images here, paste them with <kbd>Ctrl</kbd>+<kbd>V</kbd> or use <b>+ Images</b> above – everything stays on your computer.', allPlaced:'All sorted ✓',
  cardList:'List', fTitle:'Title', fHandle:'Channel / handle (optional)', handlePh:'@yourchannel', tierPreset:'Tier preset', presetChoose:'Choose a preset …', presetClassic:'Classic (S–F)', presetMeme:'Meme (S-Tier … Perish)', presetTopflop:'Top &amp; Flop', addTier:'+ Tier',
  aColor:'Color', aName:'Name', mvUp:'Move up', mvDown:'Move down', delTier:'Delete tier', newTier:'New',
  cardLayout:'Layout', fFormat:'Format', camSlots:'Cam slots', none:'None', camFill:'Cam area',
  fillPlaceholder:'Placeholder – put your cam on top in OBS', fillTransparent:'Transparent – for an OBS browser source', fillMagenta:'Magenta – chroma key (recommended)', fillBlue:'Blue – chroma key', fillGreen:'Green – chroma key (also removes green tiers)',
  camRing:'Frame around the cam', queue:'Queue on screen', qShow:'Show', qHidden:'Hidden', off:'Off', names:'Names on images',
  logo:'Logo next to the title (optional)', logoPick:'Choose logo', logoDel:'Remove', showBrand:'Show “made with kw.media”', bgColor:'Background', accentColor:'Accent',
  cardItems:'Items', textItems:'Text items (one per line)', textItemsPh:'e.g. games, snacks, chatters …', addTexts:'Add text items', autoNext:'Continue automatically after sorting',
  cardChat:'Chat voting', chatSource:'Source', srcSyth:'YouTube · SimpleYTH', twitchChannel:'Twitch channel', twitchPh:'yourchannel',
  sythChannel:'Channel in SimpleYTH', sythPh:'channel name or UC…', sythKey:'SimpleYTH API key', sythKeyPh:'syth_…',
  sythHint:'Reads your YouTube chat (and Twitch, if linked) through SimpleYTH. You’ll find the key in the SimpleYTH dashboard under /Api. It’s only stored in this browser and only sent to SimpleYTH. In an OBS browser source, enter it once via “Interact”.', connect:'Connect', disconnect:'Disconnect',
  stOff:'Not connected', stConnecting:'Connecting …', stReconnecting:'Connection lost – retrying …', stOn:'Connected to #{ch} – chat can vote', stOnSyth:'Connected to #{ch} via SimpleYTH – chat can vote', stRetryWhy:'{s} – retrying …', stBadKey:'SimpleYTH rejected the key – check it in the dashboard under /Api', stBadChannel:'#{ch} doesn’t belong to this SimpleYTH key', stError:'Error', stNoAnswer:'#{ch} isn’t responding – is the channel name right?', stImpossible:'Can’t connect', raw:'{s}',
  countdown:'Countdown per item', voteBang:'Only count commands starting with !', chatBadges:'Show “Chat vs. me”',
  chatHint:'Voting is open while an item is in the spotlight. Viewers type the tier number or name, e.g. “1”, “S” or “!cool”. One vote per person, the last one counts. No login needed.',
  cardKeys:'Keys', kSpace:'Space', kSpaceD:'Next item into the spotlight', k19D:'Current item into tier 1–9', k0D:'Back to the pool', kDel:'Del', kDelD:'Delete item', kUndo:'Ctrl+Z', kUndoD:'Undo', kEnterD:'Use the chat result', kVD:'Stop/resume voting', kFD:'Stream view on/off',
  trash:'🗑 Drop here to delete', fileDrop:'Drop images here', streamHint:'<kbd>Esc</kbd> back · <kbd>F11</kbd> full screen · <kbd>Space</kbd> next · <kbd>1–9</kbd> sort',
  vidTitle:'Time-lapse video', vidIntro:'Replays your sorting in the order you placed the items – including the chat result if there was a vote.', vidLength:'Length', vidApprox:'approx. {n} s',
  vidIdle:'Recording runs in real time – keep this window open and in the foreground.', vidInfo:'{n} items · approx. {s} s · Recording runs in real time – keep this window open and in the foreground.',
  vidNothing:'Nothing sorted yet – put a few items into the tiers first.', vidNoRec:'Your browser can’t record video here – please use a current version of Chrome or Edge.',
  vidRecording:'Recording video (approx. {s} s) – please keep this window open and in the foreground.', vidCreate:'Create video', vidCancel:'Cancel', close:'Close', vidCancelled:'Cancelled.',
  vidDoneWebm:'Done – saved as WebM. YouTube takes it as is; for Instagram or TikTok you may need to convert it to MP4.', vidDoneMp4:'Done – saved as MP4.', vidHidden:' Heads-up: the window was in the background at some point, so the video may stutter.', fileTimelapse:'timelapse',
  helpTitle:'How to get the tier list into your stream',
  helpIntro:'Everything runs locally in your browser: no uploads, no ads, no tracking. Your list is saved in the browser automatically – for backups and sharing, use “List ▾ → Save template”.',
  helpObsH:'Setting up OBS',
  helpObs1:'<b>Stream window (recommended):</b> “Stream window ↗” opens the clean view in its own window (“Tierlist · Stream”). Add a <i>Window Capture</i> of it in OBS and put your camera on top of the cam slot as a separate source. You control everything in the main window and it’s mirrored live. Crop the window borders in OBS with <kbd>Alt</kbd> + drag.',
  helpObs2:'<b>Camera behind the list:</b> set the cam area to “Magenta”, add a Chroma Key filter with the key color Magenta to the window capture and place your camera underneath. Magenta isn’t used anywhere else in the tier list – green would also remove the green tiers.',
  helpObs3:'<b>OBS browser source:</b> source “Browser” → “Local file” → this HTML file, size 1920×1080 (or 1080×1920). In OBS the file starts straight in stream view. With the cam area set to “Transparent”, your camera sits underneath. Control it via right-click → “Interact”; <kbd>F</kbd> shows the controls.',
  helpKeys:'<kbd>Space</kbd> next item · <kbd>1</kbd>–<kbd>9</kbd> sort · <kbd>0</kbd> back to the pool · <kbd>Del</kbd> delete · <kbd>Ctrl+Z</kbd> undo · <kbd>F</kbd> stream view · double-click an item or tier to rename it · <kbd>Ctrl+V</kbd> pastes copied images.',
  helpDeck:'Stream Deck: use the “Hotkey” action with these keys – the tier list window has to be in focus.',
  helpFont:'Font: if “Ubuntu” is installed on your computer, the tier list uses it automatically – otherwise your system font.',
  helpTlH:'Time-lapse &amp; “Chat vs. me”',
  helpTl:'“Export ▾ → Time-lapse video” replays your sorting as a video (9:16, 1:1 or 16:9). If chat voted, the tool remembers the result for each item: where you decided differently, a small badge shows where chat would have put it, and below the title you can see how often you agreed.',
  helpChatH:'Chat voting',
  helpChat:'Enter your Twitch channel, hit “Connect” – done, no login needed. YouTube works through SimpleYTH with your key. As soon as an item is in the spotlight, chat votes: tier number (“1”), tier name (“cool”, “S-Tier”) or the first letter if it’s unique (“s”). Everyone gets one vote, the last one counts. <kbd>Enter</kbd> sorts the item where chat is leading, <kbd>1</kbd>–<kbd>9</kbd> lets you decide yourself. <kbd>V</kbd> stops the vote. The connection runs in the main window, and the stream window shows the votes live. Next time you open the file, it reconnects automatically.',
  gotIt:'Got it',
  spotHead:'Up now', spotLeft:'{n} left', spotAllIn:'all in ✓', spotHint:'Space = next item', queueShow:'Up next', queueHidden:'What’s next?',
  chatTip:'Chat: type {r}', chatLead:'Chat: {label} · {p} %', votes1:'{n} vote', votesN:'{n} votes', votesEnded:' · closed',
  statsLine:'Chat & me agreed: {a} of {n}', badgeTitle:'{name} – chat wanted: {tier} ({p} %)',
  outroHead:'CHAT VS. ME', outroCount:'{a} of {n}', outroAll:'Completely on the same page', outroMost:'Mostly on the same page', outroDiff:'Chat sees it differently …',
  defaultTitle:'Tier List of the Week · Week {w}',
  qSort:'Sort into:', qPool:'Pool', qNext:'Next ›', keyN:'Key {n}', qChat:'Chat: {label} {p} % ⏎', qChatNone:'Chat: no votes yet',
  tStorageFull:'Browser storage is full – back up your list with “Save template”.', tNothingUndo:'Nothing to undo', tUndone:'Undone',
  tPickFirst:'Pick an item first – press Space or click one', tPoolEmpty:'Pool is empty – everything’s sorted 🎉', tDeleted:'Deleted – Ctrl+Z brings it back',
  tLoadingImgs:'Loading {n} images …', tNoImgs:'No images found', tImgs1:'1 image added', tImgsN:'{n} images added', tTexts1:'1 text item added', tTextsN:'{n} text items added',
  tTplLoaded:'Template loaded', tTplBad:'That’s not a valid tier list template.', tTplSaved:'Template saved', tReset:'Everything’s back in the pool', tShuffled:'Pool shuffled', tPreset:'Tier preset applied',
  tPopupBlocked:'Pop-up blocked – please allow pop-ups for this file.', tPopupOpen:'Stream window is open – add it in OBS as a window capture.',
  tExportFail:'Export failed', tExported:'Image {f} exported', tLogoOk:'Logo added', tLogoFail:'Couldn’t load the logo',
  tEnterChannel:'Please enter your channel first', tEnterKey:'Please enter your SimpleYTH key first', tNoVote:'No vote is running right now', tVoteStopped:'Voting stopped', tVoteResumed:'Voting resumed', tNoVotesYet:'No votes from chat yet', tChatOff:'Chat voting isn’t connected',
  advanced:'Advanced', brandDlgTitle:'Hide the logo?',
  brandDlgText:'The tier list is free and ad-free – the small “made with kw.media” is all we get in return. Would you like to support us with a YouTube subscription instead? You can hide it either way.',
  brandSub:'Subscribe &amp; hide', brandOffAnyway:'Hide anyway', brandKeep:'Keep it',
  confirmNew:'Start a new empty list? Tip: save it as a template first. (Ctrl+Z still works)', promptText:'Edit text', promptName:'Name (shown with “Names on images”)', promptTier:'Tier name'
}};
const QS=new URLSearchParams(location.search);
/* Sprache: ?lang=de|en (Einbettung auf kw.media) > /de/ bzw. /en/ im Pfad > gespeichert > Browser */
const PATH_LANG=(((QS.get('lang')||'').match(/^(de|en)$/i)||[])[1]||(/\/(de|en)(\/|$)/i.exec(location.pathname)||[])[1]||'').toLowerCase();
/* ?embed=1: läuft im Rahmen einer kw.media-Seite – Logo und Sprachknopf übernimmt die Seite */
if(QS.get('embed')==='1') document.documentElement.classList.add('embedded');
let LANG=(()=>{
  if(PATH_LANG) return PATH_LANG;
  try{const r=JSON.parse(localStorage.getItem(KEY)||'{}');if(r&&(r.lang==='de'||r.lang==='en')) return r.lang;}catch(e){}
  return /^de\b/i.test(navigator.language||'')?'de':'en';
})();
function i18n(k,p){
  let s=I18N[LANG][k]; if(s==null) s=I18N.de[k]; if(s==null) return k;
  return p?s.replace(/\{(\w+)\}/g,(m,n)=>p[n]!=null?String(p[n]):m):s;
}
const defaultTitle=lg=>{const keep=LANG;LANG=lg;const s=i18n('defaultTitle',{w:isoWeek(new Date())});LANG=keep;return s;};
function applyLang(){
  document.documentElement.lang=LANG;
  document.title=IS_STREAM_WIN?'Tierlist · Stream':i18n('pageTitle');
  for(const el of $$('[data-i18n]')) el.innerHTML=i18n(el.dataset.i18n,el.dataset.i18nN?{n:el.dataset.i18nN}:null);
  for(const el of $$('[data-i18n-ph]')) el.placeholder=i18n(el.dataset.i18nPh);
  for(const el of $$('[data-i18n-title]')) el.title=i18n(el.dataset.i18nTitle);
  for(const el of $$('[data-i18n-aria]')) el.setAttribute('aria-label',i18n(el.dataset.i18nAria));
  const lb=$('#btnLang'); lb.innerHTML=''; const a=document.createElement('span'); a.textContent=i18n('langLabel'); const c=document.createElement('small'); c.textContent=i18n('langCode'); lb.append(a,c);
  lb.lang=LANG==='de'?'en':'de';
  paintChatCard(); paintChatStatus();
  if(rec){$('#vidGo').textContent=i18n('vidCancel');}
  else if($('#vidDlg').open) renderVidPreview();
  else $('#vidInfo').textContent=i18n('vidIdle');
}

function defaultState(){
  return {lang:LANG,title:defaultTitle(LANG),handle:'',format:'16:9',cams:1,camFill:'placeholder',camRing:true,queue:'show',names:false,autoNext:false,brand:true,bg:KWM_BG,accent:KWM_COLOR,chatSrc:'twitch',chatChannel:'',chatAuto:false,voteBang:false,voteTimer:0,chatBadges:true,logo:'',logoAR:1,log:[],tiers:makeTiers('classic'),pool:[],items:{},current:null};
}

function normalize(s){
  const o=defaultState();
  if(!s||typeof s!=='object') return o;
  if(s.lang==='de'||s.lang==='en') o.lang=s.lang;
  if(typeof s.title==='string') o.title=s.title.slice(0,120);
  if(typeof s.handle==='string') o.handle=s.handle.slice(0,60);
  if(FORMATS.includes(s.format)) o.format=s.format;
  if([0,1,2].includes(s.cams)) o.cams=s.cams;
  if(FILLS.includes(s.camFill)) o.camFill=s.camFill;
  if(QUEUES.includes(s.queue)) o.queue=s.queue;
  for(const k of ['camRing','names','autoNext','brand','chatAuto','voteBang','chatBadges']) if(typeof s[k]==='boolean') o[k]=s[k];
  if(s.chatSrc==='twitch'||s.chatSrc==='syth') o.chatSrc=s.chatSrc;
  if(typeof s.chatChannel==='string') o.chatChannel=s.chatChannel.slice(0,40);
  if([0,15,30,60].includes(s.voteTimer)) o.voteTimer=s.voteTimer;
  if(typeof s.logo==='string'&&IMG_RE.test(s.logo)){o.logo=s.logo;o.logoAR=Math.max(.2,Math.min(6,+s.logoAR||1));}
  if(Array.isArray(s.log)) o.log=s.log.filter(e=>e&&typeof e.i==='string'&&typeof e.t==='string'&&typeof e.ts==='number').slice(-500).map(e=>({i:e.i,t:e.t,ts:e.ts}));
  if(isHex(s.bg)) o.bg=s.bg;
  if(isHex(s.accent)) o.accent=s.accent;
  const items={};
  if(s.items&&typeof s.items==='object'){
    for(const [id,it] of Object.entries(s.items)){
      if(!it||typeof it!=='object') continue;
      if(it.type==='img'&&typeof it.src==='string'&&IMG_RE.test(it.src)) items[id]={id,type:'img',src:it.src,name:String(it.name||'').slice(0,80),v:+it.v||0};
      else if(it.type==='text'&&typeof it.text==='string') items[id]={id,type:'text',text:it.text.slice(0,80),bg:isHex(it.bg)?it.bg:TEXT_COLORS[0],v:+it.v||0};
      else continue;
      const ch=it.chat; if(ch&&typeof ch==='object'&&typeof ch.t==='string') items[id].chat={t:ch.t,p:Math.round(+ch.p||0),n:Math.round(+ch.n||0)};
    }
  }
  o.items=items;
  const seen=new Set();
  const take=a=>Array.isArray(a)?a.filter(id=>typeof id==='string'&&items[id]&&!seen.has(id)&&seen.add(id)):[];
  if(Array.isArray(s.tiers)){
    const ids=new Set();
    o.tiers=s.tiers.filter(t=>t&&typeof t==='object').slice(0,20).map(t=>{
      let id=typeof t.id==='string'&&t.id?t.id:uid(); if(ids.has(id)) id=uid(); ids.add(id);
      return {id,label:String(t.label??'').slice(0,40),color:isHex(t.color)?t.color:'#888888',items:take(t.items)};
    });
  }
  o.pool=take(s.pool);
  o.current=typeof s.current==='string'&&seen.has(s.current)?s.current:null;
  return o;
}

function serialize(contentOnly){
  const ref=new Set([...state.pool,...state.tiers.flatMap(t=>t.items)]);
  const items={}; for(const id of ref) if(state.items[id]) items[id]=state.items[id];
  if(contentOnly) return {title:state.title,tiers:state.tiers,pool:state.pool,items,log:state.log};
  return {...state,items};
}

let state=(()=>{try{const raw=localStorage.getItem(KEY);if(!raw) return defaultState();const s=normalize(JSON.parse(raw));if(s.accent==='#7c5cff') s.accent=KWM_COLOR;if(s.bg==='#101117') s.bg=KWM_BG;s.lang=LANG;return s;}catch(e){return defaultState();}})();
let history=[];
const cache=new Map();
let lastSpot=null, drag=null, popupRef=null, saveWarned=false;
const peers=new Set();
const stage=$('#stage'), wrap=$('#stageWrap'), mctx=document.createElement('canvas').getContext('2d');

/* ---------- Commit / Speicher / Sync ---------- */
let saveT=0,bcT=0;
function isPlaced(id){return state.pool.includes(id)||state.tiers.some(t=>t.items.includes(id));}
function commit(o={}){
  /* Quelle umgestellt: die alte Verbindung beenden, neu verbinden nur per Klick */
  if(chat.want&&chat.src!==chatSrc()){state.chatAuto=false;chatDisconnect(true);}
  if(state.current&&!isPlaced(state.current)) state.current=null;
  if(state.lang!==LANG){LANG=state.lang;applyLang();}
  syncVoteRound();
  applyTheme();
  if(!o.skipSidebar) renderSidebar();
  renderStage(); renderPool(); renderQuick();
  if(isChatOwner()) pushVotes();
  if(!o.fromPeer){clearTimeout(saveT);saveT=setTimeout(saveNow,250);clearTimeout(bcT);bcT=setTimeout(broadcast,30);}
}
function saveNow(){
  try{localStorage.setItem(KEY,JSON.stringify(serialize()));}
  catch(e){if(!saveWarned){saveWarned=true;toast(i18n('tStorageFull'));}}
}
function broadcast(){
  if(!peers.size) return;
  const data={kwm:'state',state:serialize()};
  for(const p of [...peers]){try{if(p.closed){peers.delete(p);continue;}p.postMessage(data,'*');}catch(e){peers.delete(p);}}
}
function applyIncoming(s){
  if(drag) return;
  state=normalize({...s,items:{...state.items,...(s&&s.items||{})}});
  commit({fromPeer:true});
}
window.addEventListener('message',e=>{
  const d=e.data; if(!d||typeof d!=='object'||typeof d.kwm!=='string') return;
  if(d.kwm==='hello'){ if(popupRef&&e.source===popupRef){peers.add(e.source);e.source.postMessage({kwm:'state',state:serialize()},'*');} return; }
  if(!peers.has(e.source)) return;
  if(d.kwm==='state'&&d.state) applyIncoming(d.state);
  else if(d.kwm==='votes'&&d.view&&typeof d.view==='object'&&!isChatOwner()){voteView=d.view;applyVotes();}
  else if(d.kwm==='cmd'&&d.cmd==='vote-pause') toggleVotePause();
});
window.addEventListener('storage',e=>{ if(e.key!==KEY||!e.newValue) return; try{applyIncoming(JSON.parse(e.newValue));}catch(err){} });

function snap(){return JSON.stringify({tiers:state.tiers,pool:state.pool,current:state.current});}
function pushHistory(){history.push(snap());if(history.length>80) history.shift();}
function undo(){
  const s=history.pop(); if(!s){toast(i18n('tNothingUndo'));return;}
  const o=JSON.parse(s);
  state.tiers=o.tiers.map(t=>({...t,items:t.items.filter(id=>state.items[id])}));
  state.pool=o.pool.filter(id=>state.items[id]);
  state.current=o.current;
  commit(); toast(i18n('tUndone'));
}

function applyTheme(){
  const r=document.documentElement.style;
  r.setProperty('--accent',state.accent); r.setProperty('--accent-glow',rgba(state.accent,.45)); r.setProperty('--accent-text',textOn(state.accent));
  document.documentElement.classList.toggle('see-through',document.body.classList.contains('streaming')&&state.camFill==='transparent');
}

/* ---------- Item-Aktionen ---------- */
function detach(id){
  const i=state.pool.indexOf(id); if(i>=0) state.pool.splice(i,1);
  for(const t of state.tiers){const j=t.items.indexOf(id); if(j>=0) t.items.splice(j,1);}
}
function arrFor(target){ if(target==='pool') return state.pool; const t=state.tiers.find(t=>t.id===target); return t?t.items:null; }
function moveItem(id,target,beforeId){
  const arr=arrFor(target); if(!arr) return false;
  pushHistory(); detach(id);
  const idx=beforeId?arr.indexOf(beforeId):-1;
  if(idx<0) arr.push(id); else arr.splice(idx,0,id);
  return true;
}
function afterPlace(prevPoolIdx){
  state.current=null;
  if(state.autoNext&&state.pool.length) state.current=state.pool[Math.min(Math.max(prevPoolIdx,0),state.pool.length-1)];
}
function tierOf(id){const t=state.tiers.find(t=>t.items.includes(id));return t?t.id:null;}
function recordPlacement(id,tid){
  const it=state.items[id]; if(!it) return;
  const v=effView();
  if(v&&v.round===id&&v.total>0&&v.lead) it.chat={t:v.lead,p:Math.round((v.tally[v.lead]||0)*100/v.total),n:v.total};
  state.log=state.log.filter(e=>e.i!==id); state.log.push({i:id,t:tid,ts:Date.now()});
  if(state.log.length>500) state.log.shift();
}
function placeCurrent(i){
  const id=state.current;
  if(!id){toast(i18n('tPickFirst'));return;}
  const t=state.tiers[i]; if(!t) return;
  const prev=state.pool.indexOf(id), was=tierOf(id);
  pushHistory(); detach(id); t.items.push(id);
  if(was!==t.id) recordPlacement(id,t.id);
  afterPlace(prev); commit();
}
function nextItem(){
  const p=state.pool;
  if(!p.length){toast(i18n('tPoolEmpty'));return;}
  const i=state.current?p.indexOf(state.current):-1;
  state.current=p[(i+1)%p.length]; commit();
}
function currentToPool(){
  const id=state.current; if(!id) return;
  pushHistory(); detach(id); state.pool.push(id); state.current=null; commit();
}
function deleteItem(id){
  if(!id||!state.items[id]) return;
  pushHistory(); detach(id); if(state.current===id) state.current=null; commit();
  toast(i18n('tDeleted'));
}
function clickItem(id){ state.current=state.current===id?null:id; commit(); }

/* ---------- Import ---------- */
function fileToDataURL(file,max=384){
  return new Promise((res,rej)=>{
    const url=URL.createObjectURL(file); const im=new Image();
    im.onload=()=>{try{
      const w0=im.naturalWidth||max,h0=im.naturalHeight||max,k=Math.min(1,max/Math.max(w0,h0));
      const c=document.createElement('canvas'); c.width=Math.max(1,Math.round(w0*k)); c.height=Math.max(1,Math.round(h0*k));
      const g=c.getContext('2d'); g.imageSmoothingQuality='high'; g.drawImage(im,0,0,c.width,c.height);
      let out=c.toDataURL('image/webp',.88); if(!/^data:image\/webp/.test(out)) out=c.toDataURL('image/png');
      URL.revokeObjectURL(url); res(out);
    }catch(err){URL.revokeObjectURL(url);rej(err);}};
    im.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('image unreadable'));};
    im.src=url;
  });
}
const cleanName=n=>n.replace(/\.[a-z0-9]+$/i,'').replace(/[_]+/g,' ').replace(/\s+/g,' ').trim().slice(0,80);
async function importImages(files){
  const imgs=[...files].filter(f=>/^image\//.test(f.type)).slice(0,300);
  if(!imgs.length) return;
  if(imgs.length>8) toast(i18n('tLoadingImgs',{n:imgs.length}));
  const added=[];
  for(const f of imgs){
    try{const src=await fileToDataURL(f);const id=uid();state.items[id]={id,type:'img',src,name:cleanName(f.name||''),v:0};added.push(id);}catch(e){}
  }
  if(!added.length){toast(i18n('tNoImgs'));return;}
  pushHistory(); state.pool.push(...added); commit();
  toast(i18n(added.length===1?'tImgs1':'tImgsN',{n:added.length}));
}
function addTexts(raw){
  const lines=raw.split(/\r?\n/).map(s=>s.trim()).filter(Boolean).slice(0,200);
  if(!lines.length) return;
  pushHistory();
  let n=Object.values(state.items).filter(i=>i.type==='text').length;
  for(const t of lines){const id=uid();state.items[id]={id,type:'text',text:t.slice(0,80),bg:TEXT_COLORS[n++%TEXT_COLORS.length],v:0};state.pool.push(id);}
  commit(); toast(i18n(lines.length===1?'tTexts1':'tTextsN',{n:lines.length}));
}
async function loadTemplateFile(f){
  try{
    const data=JSON.parse(await f.text()); const s=data&&data.state?data.state:data;
    if(!s||!Array.isArray(s.tiers)) throw new Error('kein Tierlist-Format');
    pushHistory();
    const keep=serialize();
    state=normalize({...keep,title:typeof s.title==='string'?s.title:keep.title,tiers:s.tiers,pool:s.pool,log:s.log,current:null,items:{...state.items,...(s.items||{})}});
    commit(); toast(i18n('tTplLoaded'));
  }catch(e){toast(i18n('tTplBad'));}
}
function handleFiles(files){
  const arr=[...files];
  const json=arr.find(f=>/\.json$/i.test(f.name)||f.type==='application/json');
  if(json) loadTemplateFile(json);
  if(arr.some(f=>/^image\//.test(f.type))) importImages(arr);
}
function download(blob,name){
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name;
  document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}

/* ---------- Layout ---------- */
function computeLayout(){
  const f=state.format,n=state.cams,q=state.queue!=='off';
  if(f==='9:16'){
    const W=1080,H=1920,P=44,cams=[];
    if(n===1) cams.push({x:0,y:0,w:1080,h:608,r:0});
    if(n===2){cams.push({x:0,y:0,w:536,h:608,r:0});cams.push({x:544,y:0,w:536,h:608,r:0});}
    let y=n?608+30:P;
    const spot={x:W-P-190,y,w:190,h:190}, title={x:P,y,w:W-2*P-190-24,h:190};
    y+=190+22;
    const brand={x:P,y:H-P-28,w:W-2*P,h:28};
    const queue=q?{x:P,y:brand.y-14-150,w:W-2*P,h:150}:null;
    const tiers={x:P,y,w:W-2*P,h:(queue?queue.y-18:brand.y-14)-y};
    return {W,H,cams,title,spot,queue,brand,tiers,labelW:160,maxS:170,titleFs:66};
  }
  if(f==='1:1'){
    const W=1080,H=1080,P=40,cw=320,ch=180,cams=[];
    for(let i=0;i<n;i++) cams.push({x:W-P-(i+1)*cw-i*16,y:P,w:cw,h:ch,r:16});
    const hh=n?ch:92;
    const title={x:P,y:P,w:W-2*P-n*(cw+20),h:hh};
    const brand={x:P,y:H-P-26,w:W-2*P,h:26};
    const queue=q?{x:P,y:brand.y-12-108,w:W-2*P,h:108}:null;
    const ty=P+hh+18;
    const tiers={x:P,y:ty,w:W-2*P,h:(queue?queue.y-16:brand.y-12)-ty};
    return {W,H,cams,title,spot:null,queue,brand,tiers,labelW:140,maxS:130,titleFs:54};
  }
  const W=1920,H=1080,P=48,RW=540,CH=304,rx=W-P-RW,cams=[];
  let y=P;
  for(let i=0;i<n;i++){cams.push({x:rx,y,w:RW,h:CH,r:18});y+=CH+26;}
  const brand={x:rx,y:H-P-30,w:RW,h:30};
  const spot={x:rx,y,w:RW,h:brand.y-16-y};
  const LW=rx-P-40;
  const title={x:P,y:P,w:LW,h:96};
  const queue=q?{x:P,y:H-P-128,w:LW,h:128}:null;
  const ty=P+96+16;
  const tiers={x:P,y:ty,w:LW,h:(queue?queue.y-18:H-P)-ty};
  return {W,H,cams,title,spot,queue,brand,tiers,labelW:170,maxS:150,titleFs:60};
}
function exportLayout(f){
  if(f==='9:16') return {W:1080,H:1920,title:{x:64,y:72,w:952,h:210},tiers:{x:64,y:310,w:952,h:1500},brand:{x:64,y:1840,w:952,h:34},labelW:180,maxS:210,titleFs:84};
  if(f==='16:9') return {W:1920,H:1080,title:{x:56,y:44,w:1808,h:110},tiers:{x:56,y:170,w:1808,h:836},brand:{x:56,y:1026,w:1808,h:30},labelW:190,maxS:170,titleFs:68};
  return {W:1080,H:1080,title:{x:48,y:40,w:984,h:110},tiers:{x:48,y:164,w:984,h:850},brand:{x:48,y:1030,w:984,h:28},labelW:150,maxS:150,titleFs:60};
}
/* größte Kachelgröße, bei der alle Tiers in die Fläche passen */
function layoutTiers(W,H,counts,labelW,maxS){
  const n=counts.length; if(!n) return {s:maxS,per:1,heights:[]};
  const cw=W-labelW-2*PAD; let best=null;
  for(let s=maxS;s>=16;s--){
    const per=Math.floor((cw+GAP)/(s+GAP)); if(per<1) continue;
    const need=counts.map(c=>{const l=Math.max(1,Math.ceil(c/per));return l*s+(l-1)*GAP+2*PAD;});
    best={s,per,need};
    if(need.reduce((a,b)=>a+b,0)+ROWGAP*(n-1)<=H) break;
  }
  const extra=Math.max(0,H-ROWGAP*(n-1)-best.need.reduce((a,b)=>a+b,0));
  return {s:best.s,per:best.per,heights:best.need.map(h=>h+extra/n)};
}

/* ---------- Rendering: Bühne ---------- */
function div(cls){const e=document.createElement('div');if(cls) e.className=cls;return e;}
function place(el,r){el.style.left=r.x+'px';el.style.top=r.y+'px';el.style.width=r.w+'px';el.style.height=r.h+'px';return el;}
function textFs(t,size){const l=t.length,w=Math.max(1,...t.split(/\s+/).map(x=>x.length));return Math.max(8,Math.min(size*.3,size*.86/(w*.64),size*(l<=8?.3:l<=14?.18:l<=24?.145:.12)));}
function itemEl(id,ctx,size,tid){
  const it=state.items[id], key=ctx+'|'+id;
  let el=cache.get(key);
  if(!el||el._v!==it.v){
    el=div('item'); el.dataset.id=id; el._v=it.v;
    if(it.type==='img'){const im=new Image();im.src=it.src;im.alt='';im.draggable=false;el.append(im);
      if(it.name){const c=document.createElement('span');c.className='cap';c.textContent=it.name;el.append(c);}}
    else{el.classList.add('text');el.style.background=it.bg;const sp=document.createElement('span');sp.textContent=it.text;el.append(sp);}
    el.title=itemName(it);
    cache.set(key,el);
  }
  el.style.width=el.style.height=size+'px';
  el.style.borderRadius=Math.max(4,Math.round(size*.08))+'px';
  if(it.type==='text'){el.style.fontSize=textFs(it.text,size)+'px';el.style.padding=Math.round(size*.06)+'px';}
  else el.style.setProperty('--cap',Math.max(9,size*.12)+'px');
  el.classList.toggle('is-current',state.current===id);
  el.classList.remove('drag-src');
  const cb=ctx==='stage'?chatBadgeInfo(it,tid):null; let bd=el.querySelector('.cbadge');
  if(cb){
    if(!bd){bd=document.createElement('span');bd.className='cbadge';el.append(bd);}
    bd.textContent=cb.label; bd.style.background=cb.color; bd.style.color=textOn(cb.color); bd.style.fontSize=Math.max(9,Math.round(size*.15))+'px';
    el.title=i18n('badgeTitle',{name:itemName(it),tier:cb.full,p:cb.p});
  }else if(bd){bd.remove();el.title=itemName(it);}
  return el;
}
function rrPath(r){
  const {x,y,w,h}=r,k=r.r||0;
  if(!k) return `M${x} ${y}h${w}v${h}h${-w}Z`;
  return `M${x+k} ${y}H${x+w-k}A${k} ${k} 0 0 1 ${x+w} ${y+k}V${y+h-k}A${k} ${k} 0 0 1 ${x+w-k} ${y+h}H${x+k}A${k} ${k} 0 0 1 ${x} ${y+h-k}V${y+k}A${k} ${k} 0 0 1 ${x+k} ${y}Z`;
}
function bgLayer(L){
  const w=document.createElement('div');
  const d=`M0 0H${L.W}V${L.H}H0Z`+L.cams.map(rrPath).join('');
  w.innerHTML=`<svg class="rg" style="left:0;top:0" xmlns="http://www.w3.org/2000/svg" width="${L.W}" height="${L.H}" viewBox="0 0 ${L.W} ${L.H}"><defs><linearGradient id="kwbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lighten(state.bg,.07)}"/><stop offset="1" stop-color="${state.bg}"/></linearGradient><radialGradient id="kwglow" cx="0" cy="0" r=".75"><stop offset="0" stop-color="${state.accent}" stop-opacity=".18"/><stop offset="1" stop-color="${state.accent}" stop-opacity="0"/></radialGradient></defs><path fill="url(#kwbg)" fill-rule="evenodd" d="${d}"/><path fill="url(#kwglow)" fill-rule="evenodd" d="${d}"/></svg>`;
  return w.firstChild;
}
function camBox(r,i){
  const c=div('rg cam fill-'+state.camFill); place(c,r); c.style.borderRadius=r.r+'px';
  const lab=div('cam-ph'+(state.camFill==='placeholder'?'':' editor-only'));
  lab.innerHTML=(['green','magenta','blue'].includes(state.camFill)?'':CAM_SVG)+`<span>CAM ${i+1}</span>`;
  c.append(lab); return c;
}
function titleBox(L){
  const b=div('rg title'); place(b,L.title); b._fs=L.titleFs;
  if(state.logo){
    const lh=Math.round(Math.min(L.title.h,L.titleFs*1.9)), lw=Math.round(Math.min(lh*(state.logoAR||1),lh*2.4));
    const im=new Image(); im.src=state.logo; im.alt=''; im.draggable=false; im.className='t-logo'; im.style.width=lw+'px'; im.style.height=lh+'px'; b.append(im);
  }
  const tx=div('t-text'); b.append(tx);
  const m=div('t-main'); m.textContent=state.title||' '; tx.append(m);
  const st=chatStatsText();
  if(state.handle||st){
    const h=div('t-handle');
    if(state.handle){const a=document.createElement('span');a.textContent=state.handle;h.append(a);}
    if(st){const c=document.createElement('span');c.className='t-stat';c.textContent=(state.handle?' · ':'')+st;h.append(c);}
    tx.append(h);
  }
  return b;
}
function tiersBox(L){
  const box=div('rg tiers'); place(box,L.tiers); box.style.gap=ROWGAP+'px';
  const T=layoutTiers(L.tiers.w,L.tiers.h,state.tiers.map(t=>t.items.length),L.labelW,L.maxS);
  state.tiers.forEach((t,i)=>{
    const row=div('tier'); row.style.height=T.heights[i]+'px'; row.dataset.drop=t.id;
    const lab=div('tlabel'); lab.style.width=L.labelW+'px'; lab.style.background=t.color; lab.style.color=textOn(t.color); lab.dataset.tier=t.id;
    const sp=document.createElement('span'); sp.textContent=t.label; lab.append(sp);
    if(i<9){const k=document.createElement('i');k.className='tkey';k.textContent=i+1;lab.append(k);}
    const vp=document.createElement('i'); vp.className='vpct';
    const vb=document.createElement('b'); vb.className='vbar'; vb.innerHTML='<b class="vfill"></b>';
    lab.append(vp,vb);
    const its=div('titems'); its.style.padding=PAD+'px'; its.style.gap=GAP+'px';
    for(const id of t.items) if(state.items[id]) its.append(itemEl(id,'stage',T.s,t.id));
    row.append(lab,its); box.append(row);
  });
  return box;
}
function spotBox(L){
  const r=L.spot, compact=r.h<240, b=div('rg spot'+(compact?' compact':'')); place(b,r);
  const head=div('spot-head'); const hs=document.createElement('span'); hs.textContent=i18n('spotHead'); head.append(hs);
  if(!compact){const c=document.createElement('b');c.textContent=state.pool.length?i18n('spotLeft',{n:state.pool.length}):i18n('spotAllIn');head.append(c);}
  b.append(head);
  const body=div('spot-body'); b.append(body);
  const vs=!!effView();
  const avail=compact?Math.min(r.w-20,r.h-36-(vs?14:0)):Math.min(r.w-44,r.h-120-(vs?58:0));
  const size=Math.max(40,Math.min(avail,compact?400:340));
  const cur=state.current&&state.items[state.current]?state.current:null;
  if(cur){
    const el=itemEl(cur,'spot',size);
    if(cur!==lastSpot){el.classList.add('pop');el.addEventListener('animationend',()=>el.classList.remove('pop'),{once:true});}
    body.append(el);
  }else{
    const e=div('spot-empty'); e.style.width=e.style.height=size+'px'; e.style.fontSize=Math.round(size*.4)+'px'; e.textContent='?'; body.append(e);
  }
  if(!compact){
    const n=div('spot-name');
    if(cur) n.textContent=itemName(state.items[cur]); else {n.innerHTML='<span class="editor-only"></span>';n.firstChild.textContent=i18n('spotHint');}
    b.append(n);
  }
  const sv=div('spot-votes'); sv.innerHTML='<div class="sv-bar"></div><div class="sv-text"><span class="sv-l"></span><span class="sv-r"></span></div>'; b.append(sv);
  lastSpot=cur; return b;
}
function queueBox(L){
  const r=L.queue, b=div('rg queue'); place(b,r); b.dataset.drop='pool';
  const ids=state.pool.filter(id=>id!==state.current);
  const head=div('q-head');
  const lab=document.createElement('span'); lab.textContent=i18n(state.queue==='hidden'?'queueHidden':'queueShow');
  const cnt=document.createElement('span'); cnt.textContent=ids.length?String(ids.length):'';
  head.append(lab,cnt); b.append(head);
  const row=div('q-items'); b.append(row);
  const size=r.h-24-26, per=Math.max(1,Math.floor((r.w-28+8)/(size+8)));
  const show=ids.length>per?per-1:ids.length;
  for(let i=0;i<show;i++){
    if(state.queue==='hidden'){const e=div('item back');e.style.width=e.style.height=size+'px';e.style.borderRadius=Math.round(size*.12)+'px';e.style.fontSize=Math.round(size*.42)+'px';e.textContent='?';row.append(e);}
    else row.append(itemEl(ids[i],'queue',size));
  }
  if(ids.length>show){const m=div('q-more');m.style.width=m.style.height=size+'px';m.textContent='+'+(ids.length-show);row.append(m);}
  if(!ids.length){const e=div('q-empty');e.textContent=state.pool.length?'':i18n('allPlaced');row.append(e);}
  return b;
}
function brandBox(L){
  const b=div('rg brand-rg'); place(b,L.brand); b.style.fontSize=Math.round(L.brand.h*.6)+'px';
  const src=brandLogoFor(state.bg), t=document.createElement('span'); t.textContent='made with'; b.append(t);
  if(src){const im=new Image();im.src=src;im.alt='kw.media';im.draggable=false;im.style.height=L.brand.h+'px';im.style.width=Math.round(L.brand.h*KWM_LOGO_AR)+'px';b.append(im);}
  else{const w=document.createElement('b');w.textContent='kw.media';b.append(w);}
  b.classList.toggle('on-light',lum(state.bg)>.55);
  return b;
}
function renderStage(){
  const L=computeLayout();
  stage.style.width=L.W+'px'; stage.style.height=L.H+'px';
  stage.classList.toggle('names-on',state.names);
  const out=[bgLayer(L)];
  L.cams.forEach((r,i)=>{
    if(state.camRing){const ring=div('rg cam-ring');place(ring,{x:r.x-7,y:r.y-7,w:r.w+14,h:r.h+14});ring.style.borderRadius=(r.r?r.r+7:0)+'px';out.push(ring);}
    out.push(camBox(r,i));
  });
  out.push(titleBox(L),tiersBox(L));
  if(L.spot) out.push(spotBox(L));
  if(L.queue) out.push(queueBox(L));
  if(state.brand) out.push(brandBox(L));
  stage.dataset.vshow=String(!!effView());
  stage.replaceChildren(...out);
  fitTexts(); fitStage(); applyVotes();
}
function fitTexts(){
  const b=$('.title',stage);
  if(b){
    const m=$('.t-main',b),h=$('.t-handle',b),tx=$('.t-text',b); let fs=b._fs;
    const start=fs, tall=()=>tx.scrollHeight>b.clientHeight+1, apply=()=>{m.style.fontSize=fs+'px';if(h) h.style.fontSize=Math.max(16,Math.round(fs*.42))+'px';};
    m.style.whiteSpace='nowrap'; apply();
    while(fs>start*.72&&m.scrollWidth>m.clientWidth+1){fs-=2;apply();}
    if(m.scrollWidth>m.clientWidth+1){
      m.style.whiteSpace='normal'; fs=start; apply();
      while(fs>20&&(tall()||m.scrollWidth>m.clientWidth+1||m.scrollHeight>fs*1.05*2+4)){fs-=2;apply();}
    }else while(fs>20&&tall()){fs-=2;apply();}
  }
  for(const lab of $$('.tlabel',stage)){
    const sp=lab.querySelector('span'), txt=sp.textContent;
    const fb=fitBlock(mctx,txt,lab.clientWidth-24,lab.clientHeight-(stage.dataset.vshow==='true'?48:10),Math.floor(Math.min(54,lab.clientHeight*.42,lab.clientWidth*.3)),800,1.05,4);
    sp.style.fontSize=fb.fs+'px'; sp.style.whiteSpace='pre'; sp.textContent=fb.lines.join('\n');
  }
}
function fitStage(){
  const W=parseFloat(stage.style.width)||1920,H=parseFloat(stage.style.height)||1080;
  let aw,ah;
  if(document.body.classList.contains('streaming')){aw=innerWidth;ah=innerHeight;}
  else{aw=wrap.clientWidth;const maxH=Math.max(280,innerHeight*.72);const k0=Math.min(aw/W,maxH/H);ah=Math.round(H*k0);wrap.style.height=ah+'px';}
  const k=Math.min(aw/W,ah/H);
  stage.style.transform=`translate(${(aw-W*k)/2}px,${(ah-H*k)/2}px) scale(${k})`;
}

/* ---------- Rendering: Editor ---------- */
function renderPool(){
  const box=$('#pool'); box.classList.toggle('names-on',state.names);
  const els=state.pool.filter(id=>state.items[id]).map(id=>itemEl(id,'pool',78));
  if(!els.length){const e=div('pool-empty');e.innerHTML=i18n(Object.keys(state.items).length&&state.tiers.some(t=>t.items.length)?'allPlaced':'poolEmpty');els.push(e);}
  box.replaceChildren(...els);
  $('#poolCount').textContent=state.pool.length?i18n('poolCount',{n:state.pool.length}):'';
}
function renderSidebar(){
  for(const el of $$('[data-key]')){
    if(el===document.activeElement) continue;
    const k=el.dataset.key; if(el.type==='checkbox') el.checked=!!state[k]; else el.value=state[k];
  }
  $('#btnLogoDel').hidden=!state.logo; const lp=$('#logoPrev'); lp.hidden=!state.logo; if(state.logo&&lp.src!==state.logo) lp.src=state.logo;
  for(const seg of $$('[data-seg]')){const k=seg.dataset.seg;for(const b of seg.children) b.classList.toggle('on',String(state[k])===b.dataset.val);}
  paintChatCard();
  $('#tierList').replaceChildren(...state.tiers.map(t=>{
    const row=div('trow'); row.dataset.tid=t.id;
    row.innerHTML=`<input type="color" aria-label="${i18n('aColor')}"><input type="text" maxlength="40" aria-label="${i18n('aName')}"><button data-tact="up" title="${i18n('mvUp')}">↑</button><button data-tact="down" title="${i18n('mvDown')}">↓</button><button data-tact="del" class="danger" title="${i18n('delTier')}">✕</button>`;
    row.children[0].value=t.color; row.children[1].value=t.label; return row;
  }));
}
function renderQuick(){
  const q=$('#quick'), cur=state.current;
  if(!cur||!state.items[cur]){q.classList.remove('show');q.replaceChildren();return;}
  const mk=(txt,fn,title)=>{const b=document.createElement('button');b.textContent=txt;b.onclick=fn;if(title) b.title=title;return b;};
  const lab=document.createElement('span'); lab.className='q-lab'; lab.textContent=i18n('qSort');
  const btns=state.tiers.map((t,i)=>{const b=mk(t.label||'?',()=>placeCurrent(i),i<9?i18n('keyN',{n:i+1}):'');b.className='tierbtn';b.style.background=t.color;b.style.color=textOn(t.color);return b;});
  const qc=mk('',placeChatWinner,'Enter'); qc.className='qchat';
  q.replaceChildren(lab,qc,...btns,mk(i18n('qPool'),currentToPool,i18n('keyN',{n:0})),mk(i18n('qNext'),nextItem,i18n('kSpace')),mk('🗑',()=>deleteItem(cur),i18n('kDel')),mk('✕',()=>{state.current=null;commit();},'Esc'));
  q.classList.add('show');
  renderQuickChat();
}
function renderQuickChat(){
  const b=$('#quick .qchat'); if(!b) return;
  const v=effView(), lt=v&&v.total?state.tiers.find(t=>t.id===v.lead):null;
  b.hidden=!v; b.disabled=!lt;
  b.textContent=lt?i18n('qChat',{label:lt.label,p:Math.round((v.tally[lt.id]||0)*100/v.total)}):i18n('qChatNone');
}

/* ---------- Drag & Drop (Maus + Touch) ---------- */
const marker=$('#marker');
function dropTarget(x,y){const el=document.elementFromPoint(x,y);return el?el.closest('[data-drop]'):null;}
function insertPos(t,x,y){
  const cont=t.querySelector('.titems,.q-items')||t;
  const kids=[...cont.children].filter(c=>c.matches('.item[data-id]')&&c!==drag.el);
  for(const c of kids){const r=c.getBoundingClientRect(); if(y<r.top-4||(y<=r.bottom+4&&x<r.left+r.width/2)) return {before:c,rect:r};}
  return {before:null,last:kids[kids.length-1],cont};
}
function showMarker(ins){
  let x,y,h;
  if(ins.before){x=ins.rect.left-6;y=ins.rect.top;h=ins.rect.height;}
  else if(ins.last){const r=ins.last.getBoundingClientRect();x=r.right+2;y=r.top;h=r.height;}
  else{const r=ins.cont.getBoundingClientRect();x=r.left+6;y=r.top+6;h=Math.max(20,Math.min(70,r.height-12));}
  Object.assign(marker.style,{display:'block',left:x+'px',top:y+'px',height:h+'px'});
}
function hover(x,y){
  const t=dropTarget(x,y);
  if(t!==drag.hoverEl){drag.hoverEl&&drag.hoverEl.classList.remove('drop-hover');t&&t.classList.add('drop-hover');drag.hoverEl=t;}
  if(t&&t.dataset.drop!=='trash'&&!(t.classList.contains('queue')&&state.queue==='hidden')) showMarker(insertPos(t,x,y)); else marker.style.display='none';
}
function startDrag(){
  const r=drag.el.getBoundingClientRect(), base=parseFloat(drag.el.style.width)||r.width, k=r.width/base;
  drag.ox=drag.sx-r.left; drag.oy=drag.sy-r.top;
  const g=drag.el.cloneNode(true); g.removeAttribute('data-id'); g.classList.remove('is-current','pop'); g.classList.add('ghost');
  g.style.width=r.width+'px'; g.style.height=r.height+'px';
  g.style.borderRadius=(parseFloat(drag.el.style.borderRadius)||6)*k+'px';
  if(drag.el.classList.contains('text')) g.style.fontSize=(parseFloat(drag.el.style.fontSize)||14)*k+'px';
  document.body.append(g); drag.ghost=g; drag.el.classList.add('drag-src');
  document.body.classList.add('dragging'); drag.started=true;
}
function endDrag(){
  if(!drag) return;
  drag.ghost&&drag.ghost.remove(); drag.el.classList.remove('drag-src');
  drag.hoverEl&&drag.hoverEl.classList.remove('drop-hover');
  marker.style.display='none'; document.body.classList.remove('dragging'); drag=null;
}
function finishDrag(x,y){
  const t=dropTarget(x,y), id=drag.id;
  const ins=t&&t.dataset.drop!=='trash'?insertPos(t,x,y):null;
  endDrag();
  if(!t) return;
  if(t.dataset.drop==='trash'){deleteItem(id);return;}
  const target=t.dataset.drop, prev=state.pool.indexOf(id), was=tierOf(id);
  const beforeId=ins&&ins.before?ins.before.dataset.id:null;
  if(moveItem(id,target,beforeId)){
    if(target!=='pool'&&target!==was) recordPlacement(id,target);
    if(id===state.current&&target!=='pool') afterPlace(prev);
    commit();
  }
}
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('input,textarea,select,label,dialog')&&document.activeElement&&document.activeElement!==document.body) document.activeElement.blur();
  if(e.button!==0) return;
  const el=e.target.closest('.item[data-id]'); if(!el||!state.items[el.dataset.id]) return;
  e.preventDefault();
  drag={id:el.dataset.id,el,sx:e.clientX,sy:e.clientY,pid:e.pointerId,started:false,hoverEl:null};
},true);
document.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.pid) return;
  if(!drag.started){if(Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<6) return; startDrag();}
  e.preventDefault();
  drag.ghost.style.left=(e.clientX-drag.ox)+'px'; drag.ghost.style.top=(e.clientY-drag.oy)+'px';
  hover(e.clientX,e.clientY);
},{passive:false});
document.addEventListener('pointerup',e=>{
  if(!drag||e.pointerId!==drag.pid) return;
  if(!drag.started){const id=drag.id;drag=null;clickItem(id);return;}
  finishDrag(e.clientX,e.clientY);
});
document.addEventListener('pointercancel',e=>{if(drag&&e.pointerId===drag.pid) endDrag();});
document.addEventListener('dblclick',e=>{
  if(document.body.classList.contains('streaming')) return;
  const it=e.target.closest('.item[data-id]');
  if(it){const item=state.items[it.dataset.id]; if(!item) return;
    const v=prompt(i18n(item.type==='text'?'promptText':'promptName'),itemName(item)); if(v==null) return;
    if(item.type==='text') item.text=v.slice(0,80); else item.name=v.slice(0,80); item.v=(item.v||0)+1; commit(); return;}
  const lab=e.target.closest('.tlabel');
  if(lab){const t=state.tiers.find(t=>t.id===lab.dataset.tier); if(!t) return; const v=prompt(i18n('promptTier'),t.label); if(v==null) return; t.label=v.slice(0,40); commit();}
});

/* ---------- Datei-Drop & Einfügen ---------- */
let fileDepth=0;
const hasFiles=e=>e.dataTransfer&&[...e.dataTransfer.types].includes('Files');
window.addEventListener('dragenter',e=>{if(!hasFiles(e))return;e.preventDefault();fileDepth++;document.body.classList.add('filedrag');});
window.addEventListener('dragover',e=>{if(!hasFiles(e))return;e.preventDefault();e.dataTransfer.dropEffect='copy';});
window.addEventListener('dragleave',e=>{if(!hasFiles(e))return;fileDepth=Math.max(0,fileDepth-1);if(!fileDepth) document.body.classList.remove('filedrag');});
window.addEventListener('drop',e=>{if(!hasFiles(e))return;e.preventDefault();fileDepth=0;document.body.classList.remove('filedrag');handleFiles(e.dataTransfer.files);});
document.addEventListener('paste',e=>{
  if(/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
  const files=e.clipboardData?[...e.clipboardData.files]:[];
  if(files.length){e.preventDefault();importImages(files);}
});

/* ---------- Tastatur ---------- */
const isTyping=el=>el&&(/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)||el.isContentEditable);
document.addEventListener('keydown',e=>{
  if(isTyping(e.target)){ if(e.key==='Enter'&&e.target.tagName==='INPUT'){ const ch=e.target.dataset.key==='chatChannel'||e.target.id==='chatKey'; e.target.blur(); if(ch&&!chat.want) chatConnect(); } return; }
  if($('#help').open||$('#vidDlg').open||$('#brandDlg').open) return;
  const k=e.key;
  if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='z'){e.preventDefault();undo();return;}
  if(e.ctrlKey||e.metaKey||e.altKey) return;
  const dig=/^(?:Digit|Numpad)([0-9])$/.exec(e.code);
  if(k===' '||k==='n'||k==='N'||k==='ArrowRight'){e.preventDefault();nextItem();}
  else if(dig&&dig[1]!=='0'){e.preventDefault();placeCurrent(+dig[1]-1);}
  else if((dig&&dig[1]==='0')||k==='Backspace'){e.preventDefault();currentToPool();}
  else if(k==='Delete'){e.preventDefault();deleteItem(state.current);}
  else if(k==='f'||k==='F'){e.preventDefault();toggleStream();}
  else if(k==='Enter'){e.preventDefault();placeChatWinner();}
  else if(k==='v'||k==='V'){e.preventDefault();toggleVotePause();}
  else if(k==='?'){$('#help').showModal();}
  else if(k==='Escape'){
    const open=$$('.menu.open'); if(open.length){open.forEach(m=>m.classList.remove('open'));return;}
    if(document.body.classList.contains('streaming')&&!IS_STREAM_WIN) toggleStream(false);
    else if(state.current){state.current=null;commit();}
  }
});

/* ---------- Stream-Ansicht & Fenster ---------- */
let hintT=0;
function toggleStream(on){
  const v=on===undefined?!document.body.classList.contains('streaming'):on;
  document.body.classList.toggle('streaming',v); applyTheme(); fitStage();
  if(v&&!IS_STREAM_WIN){const h=$('#streamHint');h.classList.add('show');clearTimeout(hintT);hintT=setTimeout(()=>h.classList.remove('show'),2600);}
}
$('#btnStream').onclick=()=>toggleStream(true);
$('#btnPopup').onclick=()=>{
  const [w,h]=state.format==='16:9'?[1280,720]:state.format==='9:16'?[540,960]:[800,800];
  popupRef=window.open(location.href.split('#')[0]+'#stream','kwm_stream',`popup=yes,width=${w},height=${h}`);
  if(!popupRef) toast(i18n('tPopupBlocked'));
  else toast(i18n('tPopupOpen'));
};

/* ---------- Export ---------- */
function loadImg(src){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src;});}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function wrapText(g,text,maxW,noBreak){
  const words=String(text).split(/\s+/).filter(Boolean),lines=[]; let cur='';
  for(const w of words){
    const t=cur?cur+' '+w:w;
    if(g.measureText(t).width<=maxW){cur=t;continue;}
    if(cur) lines.push(cur);
    if(!noBreak&&g.measureText(w).width>maxW){let part='';for(const ch of w){if(part&&g.measureText(part+ch).width>maxW){lines.push(part);part=ch;}else part+=ch;}cur=part;}
    else cur=w;
  }
  if(cur) lines.push(cur);
  return lines.length?lines:[''];
}
function fitBlock(g,text,maxW,maxH,start,weight,lh,maxLines){
  for(let fs=start;fs>=Math.max(10,start*.55);fs--){g.font=`${weight} ${fs}px ${FONT}`;if(g.measureText(text).width<=maxW&&fs*lh<=maxH) return {fs,lines:[text]};}
  for(let fs=start;fs>=10;fs--){g.font=`${weight} ${fs}px ${FONT}`;const l=wrapText(g,text,maxW,true);if(l.length<=maxLines&&l.every(x=>g.measureText(x).width<=maxW)&&l.length*fs*lh<=maxH) return {fs,lines:l};}
  g.font=`${weight} 10px ${FONT}`; return {fs:10,lines:wrapText(g,text,maxW)};
}
function ellipsize(g,t,w){if(g.measureText(t).width<=w) return t;while(t&&g.measureText(t+'…').width>w) t=t.slice(0,-1);return t+'…';}
function drawCover(g,im,x,y,s){const iw=im.naturalWidth||s,ih=im.naturalHeight||s,sc=Math.max(s/iw,s/ih),sw=s/sc,sh=s/sc;g.drawImage(im,(iw-sw)/2,(ih-sh)/2,sw,sh,x,y,s,s);}
function drawContain(g,im,x,y,w,h){const iw=im.naturalWidth||w,ih=im.naturalHeight||h,sc=Math.min(w/iw,h/ih),dw=iw*sc,dh=ih*sc;g.drawImage(im,x+(w-dw)/2,y+(h-dh)/2,dw,dh);}
function chatBadgeInfo(it,tid){
  if(!state.chatBadges||!it||!it.chat||!tid||it.chat.t===tid) return null;
  const t=state.tiers.find(x=>x.id===it.chat.t); if(!t) return null;
  return {label:t.label.length>6?t.label.slice(0,5)+'…':t.label,full:t.label,color:t.color,p:it.chat.p};
}
function chatStats(){let n=0,agree=0;for(const t of state.tiers) for(const id of t.items){const it=state.items[id];if(it&&it.chat&&state.tiers.some(x=>x.id===it.chat.t)){n++;if(it.chat.t===t.id) agree++;}}return {n,agree};}
function chatStatsText(){if(!state.chatBadges) return '';const c=chatStats();return c.n?i18n('statsLine',{a:c.agree,n:c.n}):'';}
function drawItem(g,it,x,y,s,im,tid){
  g.save(); rr(g,x,y,s,s,Math.max(4,Math.round(s*.08))); g.clip();
  if(it.type==='img'){g.fillStyle='#222';g.fillRect(x,y,s,s);if(im) drawCover(g,im,x,y,s);
    if(state.names&&it.name){const gh=s*.42,gr=g.createLinearGradient(0,y+s-gh,0,y+s);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.82)');g.fillStyle=gr;g.fillRect(x,y+s-gh,s,gh);
      const fs=Math.max(9,s*.12);g.font=`700 ${fs}px ${FONT}`;g.fillStyle='#fff';g.textAlign='center';g.textBaseline='alphabetic';g.fillText(ellipsize(g,it.name,s*.9),x+s/2,y+s-s*.06);}}
  else{
    g.fillStyle=it.bg;g.fillRect(x,y,s,s);
    let fs=textFs(it.text,s),lines;
    for(;fs>=8;fs--){g.font=`800 ${fs}px ${FONT}`;lines=wrapText(g,it.text,s*.88);if(lines.length*fs*1.08<=s*.88) break;}
    g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';
    const lh=fs*1.08,y0=y+s/2-(lines.length-1)*lh/2; lines.forEach((l,i)=>g.fillText(l,x+s/2,y0+i*lh));
  }
  const cb=chatBadgeInfo(it,tid);
  if(cb){
    const fs=Math.max(9,Math.round(s*.15)); g.font=`800 ${fs}px ${FONT}`;
    const txt=ellipsize(g,cb.label,s*.72), bw=g.measureText(txt).width+fs*.84, bh=fs*1.4, bx=x+s*.95-bw, by=y+s*.05;
    g.fillStyle='rgba(0,0,0,.35)'; rr(g,bx-2,by-2,bw+4,bh+4,bh*.45+2); g.fill();
    g.fillStyle=cb.color; rr(g,bx,by,bw,bh,bh*.45); g.fill();
    g.fillStyle=textOn(cb.color); g.textAlign='center'; g.textBaseline='middle'; g.fillText(txt,bx+bw/2,by+bh/2+1);
  }
  g.restore();
}
async function buildPlan(fmt){
  const L=exportLayout(fmt), lay=layoutTiers(L.tiers.w,L.tiers.h,state.tiers.map(t=>t.items.length),L.labelW,L.maxS);
  const slots=new Map(), rows=[]; let y=L.tiers.y;
  state.tiers.forEach((t,i)=>{
    const h=lay.heights[i], n=t.items.length, ln=Math.max(1,Math.ceil(n/lay.per)), ch=ln*lay.s+(ln-1)*GAP, y0=y+(h-ch)/2;
    t.items.forEach((id,j)=>{if(state.items[id]) slots.set(id,{x:L.tiers.x+L.labelW+PAD+(j%lay.per)*(lay.s+GAP),y:y0+Math.floor(j/lay.per)*(lay.s+GAP),s:lay.s,tid:t.id});});
    rows.push({t,y,h,fb:fitBlock(mctx,t.label,L.labelW-24,h-10,Math.floor(Math.min(54,h*.42,L.labelW*.3)),800,1.05,4)});
    y+=h+ROWGAP;
  });
  const imgs=new Map();
  await Promise.all([...slots.keys()].map(async id=>{const it=state.items[id];if(it.type==='img'){try{imgs.set(id,await loadImg(it.src));}catch(e){}}}));
  let logo=null, brandImg=null;
  if(state.logo){try{logo=await loadImg(state.logo);}catch(e){}}
  const bsrc=brandLogoFor(state.bg); if(state.brand&&bsrc){try{brandImg=await loadImg(bsrc);}catch(e){}}
  return {L,lay,slots,rows,imgs,logo,brandImg};
}
function drawBackground(g,L){
  let gr=g.createLinearGradient(0,0,L.W,L.H); gr.addColorStop(0,lighten(state.bg,.07)); gr.addColorStop(1,state.bg); g.fillStyle=gr; g.fillRect(0,0,L.W,L.H);
  gr=g.createRadialGradient(0,0,0,0,0,Math.max(L.W,L.H)*.75); gr.addColorStop(0,rgba(state.accent,.18)); gr.addColorStop(1,rgba(state.accent,0)); g.fillStyle=gr; g.fillRect(0,0,L.W,L.H);
}
function drawTitle(g,P,withStat){
  const L=P.L,T=L.title; let x=T.x,w=T.w;
  if(P.logo){const lh=Math.min(T.h,L.titleFs*1.9),lw=Math.min(lh*(state.logoAR||1),lh*2.4);drawContain(g,P.logo,x,T.y+(T.h-lh)/2,lw,lh);x+=lw+24;w-=lw+24;}
  const st=withStat?chatStatsText():'', hasH=!!(state.handle||st), hh=f=>hasH?Math.max(16,f*.42)*1.4:0, title=state.title||'';
  let fs=L.titleFs, lines=null;
  for(let f=L.titleFs;f>=L.titleFs*.72;f-=2){g.font=`800 ${f}px ${FONT}`;if(g.measureText(title).width<=w&&f*1.08+hh(f)<=T.h){fs=f;lines=[title];break;}}
  if(!lines) for(;fs>=20;fs-=2){g.font=`800 ${fs}px ${FONT}`;lines=wrapText(g,title,w,fs>28);if(lines.length<=2&&lines.every(l=>g.measureText(l).width<=w)&&lines.length*fs*1.08+hh(fs)<=T.h) break;}
  const hfs=Math.max(16,Math.round(fs*.42)), total=lines.length*fs*1.08+(hasH?hfs*1.4:0), ty=T.y+(T.h-total)/2;
  g.textAlign='left'; g.textBaseline='top'; g.fillStyle='#fff'; g.font=`800 ${fs}px ${FONT}`;
  lines.forEach((l,i)=>g.fillText(l,x,ty+i*fs*1.08));
  if(hasH){
    const hy=ty+lines.length*fs*1.08+hfs*.4; let hx=x; g.font=`700 ${hfs}px ${FONT}`;
    if(state.handle){const h=ellipsize(g,state.handle,w);g.fillStyle=state.accent;g.fillText(h,hx,hy);hx+=g.measureText(h).width;}
    if(st){g.fillStyle='rgba(255,255,255,.62)';g.fillText(ellipsize(g,(state.handle?' · ':'')+st,Math.max(10,x+w-hx)),hx,hy);}
  }
}
function drawRows(g,P){
  const L=P.L,R=L.tiers;
  for(const {t,y,h,fb} of P.rows){
    g.save(); rr(g,R.x,y,R.w,h,12); g.clip();
    g.fillStyle=t.color; g.fillRect(R.x,y,L.labelW,h);
    g.fillStyle='rgba(255,255,255,0.05)'; g.fillRect(R.x+L.labelW,y,R.w-L.labelW,h);
    g.restore();
    g.font=`800 ${fb.fs}px ${FONT}`; g.fillStyle=textOn(t.color); g.textAlign='center'; g.textBaseline='middle';
    fb.lines.forEach((l,j)=>g.fillText(l,R.x+L.labelW/2,y+h/2+(j-(fb.lines.length-1)/2)*fb.fs*1.05));
  }
}
function drawBrand(g,P){
  if(!state.brand) return;
  const B=P.L.brand, light=lum(state.bg)>.55, fs=Math.round(B.h*.6), cy=B.y+B.h/2;
  g.textBaseline='middle'; g.textAlign='left';
  const muted=light?'rgba(0,0,0,.55)':'rgba(255,255,255,.45)';
  if(P.brandImg){
    const lw=B.h*KWM_LOGO_AR, x1=B.x+B.w-lw; g.drawImage(P.brandImg,x1,B.y,lw,B.h);
    g.font=`500 ${fs}px ${FONT}`; const tw=g.measureText('made with').width;
    g.fillStyle=muted; g.fillText('made with',x1-fs-tw,cy);
  }else{
    g.font=`800 ${fs}px ${FONT}`; const w2=g.measureText('kw.media').width;
    g.font=`500 ${fs}px ${FONT}`; const w1=g.measureText('made with ').width, x0=B.x+B.w-w1-w2;
    g.fillStyle=muted; g.fillText('made with ',x0,cy);
    g.font=`800 ${fs}px ${FONT}`; g.fillStyle=light?'rgba(0,0,0,.85)':'rgba(255,255,255,.9)'; g.fillText('kw.media',x0+w1,cy);
  }
}
function drawPlaced(g,P,ids){for(const id of ids){const sl=P.slots.get(id),it=state.items[id];if(sl&&it) drawItem(g,it,sl.x,sl.y,sl.s,P.imgs.get(id),sl.tid);}}
async function exportPNG(fmt){
  try{
    const P=await buildPlan(fmt), c=document.createElement('canvas'); c.width=P.L.W; c.height=P.L.H;
    const g=c.getContext('2d');
    drawBackground(g,P.L); drawTitle(g,P,true); drawRows(g,P); drawPlaced(g,P,P.slots.keys()); drawBrand(g,P);
    c.toBlob(b=>{if(!b){toast(i18n('tExportFail'));return;}download(b,`${slug(state.title)}-${fmt.replace(':','x')}.png`);toast(i18n('tExported',{f:fmt}));},'image/png');
  }catch(e){console.error(e);toast(i18n('tExportFail'));}
}

/* ---------- Zeitraffer-Video ---------- */
const vid={fmt:'9:16',len:30};
let rec=null, vidPrevT=0;
const easeOut=x=>1-Math.pow(1-x,3), easeInOut=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, easeBack=x=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2);}, clamp01=x=>Math.max(0,Math.min(1,x));
function videoOrder(P){
  const seen=new Set(), logged=[], log=state.log||[];
  for(let i=log.length-1;i>=0;i--){const e=log[i];if(!seen.has(e.i)&&P.slots.has(e.i)){seen.add(e.i);logged.unshift(e.i);}}
  return [...[...P.slots.keys()].filter(id=>!seen.has(id)),...logged];
}
function pickMime(){
  if(!window.MediaRecorder||!MediaRecorder.isTypeSupported) return '';
  return ['video/mp4;codecs=avc1.640028','video/mp4;codecs=avc1.4d002a','video/mp4;codecs=avc1.42E01F','video/mp4;codecs=avc1','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'].find(m=>{try{return MediaRecorder.isTypeSupported(m);}catch(e){return false;}})||'';
}
function timeline(n,len,hasStats){
  const intro=1.4, outro=hasStats?5:2.6, per=Math.max(.32,Math.min(1.6,(len-intro-outro)/Math.max(1,n)));
  return {intro,per,outro,hasStats,total:intro+per*n+outro};
}
function drawFrame(g,P,order,TL,t){
  const L=P.L;
  drawBackground(g,L);
  g.save(); g.globalAlpha=easeOut(clamp01(t/.6)); drawTitle(g,P,false); g.restore();
  g.save(); g.globalAlpha=easeOut(clamp01((t-.35)/.6)); drawRows(g,P); g.restore();
  const k=(t-TL.intro)/TL.per, idx=Math.floor(k), ph=k-idx;
  drawPlaced(g,P,order.slice(0,Math.max(0,Math.min(order.length,idx))));
  if(idx>=0&&idx<order.length){
    const id=order[idx], it=state.items[id], sl=P.slots.get(id), im=P.imgs.get(id);
    const S=Math.round(Math.min(L.W,L.H)*.44), cx=L.W/2, cy=L.H*.5-S*.08, x0=cx-S/2, y0=cy-S/2;
    if(ph<.45){
      const sz=S*(.35+.65*easeBack(clamp01(ph/.45)));
      g.fillStyle=`rgba(0,0,0,${.62*clamp01(ph/.12)})`; g.fillRect(0,0,L.W,L.H);
      drawItem(g,it,cx-sz/2,cy-sz/2,sz,im,null);
      g.save(); g.globalAlpha=clamp01((ph-.08)/.15);
      const nfs=Math.max(26,Math.round(S*.11)); let ty=cy+S/2+nfs*.6;
      g.textAlign='center'; g.textBaseline='top';
      if(it.type==='img'&&it.name){g.font=`800 ${nfs}px ${FONT}`;g.fillStyle='#fff';g.fillText(ellipsize(g,it.name,L.W*.86),cx,ty);ty+=nfs*1.5;}
      const ct=it.chat&&state.tiers.find(x=>x.id===it.chat.t);
      if(ct){const cfs=Math.round(nfs*.8),txt=i18n('chatLead',{label:ct.label,p:it.chat.p});g.font=`800 ${cfs}px ${FONT}`;const tw=g.measureText(txt).width+cfs*1.3;g.fillStyle=state.accent;rr(g,cx-tw/2,ty,tw,cfs*1.7,cfs*.85);g.fill();g.fillStyle=textOn(state.accent);g.textBaseline='middle';g.fillText(txt,cx,ty+cfs*.85+1);}
      g.restore();
    }else if(ph<.85){
      const q=easeInOut((ph-.45)/.4);
      g.fillStyle=`rgba(0,0,0,${.62*(1-q)})`; g.fillRect(0,0,L.W,L.H);
      drawItem(g,it,x0+(sl.x-x0)*q,y0+(sl.y-y0)*q,S+(sl.s-S)*q,im,null);
    }else{
      const bo=Math.sin(Math.PI*clamp01((ph-.85)/.15)), sz=sl.s*(1+.1*bo), tier=state.tiers.find(x=>x.id===sl.tid);
      drawItem(g,it,sl.x-(sz-sl.s)/2,sl.y-(sz-sl.s)/2,sz,im,sl.tid);
      g.save(); g.globalAlpha=bo; g.strokeStyle=tier?tier.color:'#fff'; g.lineWidth=Math.max(3,sl.s*.05); rr(g,sl.x-6,sl.y-6,sl.s+12,sl.s+12,sl.s*.12); g.stroke(); g.restore();
    }
  }
  const os=TL.intro+TL.per*order.length;
  if(TL.hasStats&&t>os+.9&&t<TL.total-.7){
    const a=easeOut(clamp01((t-os-.9)/.5))*(1-easeOut(clamp01((t-(TL.total-1.2))/.45))), c=chatStats();
    g.fillStyle=`rgba(0,0,0,${.62*a})`; g.fillRect(0,0,L.W,L.H);
    const cw=Math.min(L.W*.84,900), chh=Math.min(L.H*.34,cw*.6), x=(L.W-cw)/2, y=(L.H-chh)/2+(1-a)*40;
    g.save(); g.globalAlpha=a; g.fillStyle='#262626'; rr(g,x,y,cw,chh,32); g.fill(); g.strokeStyle=state.accent; g.lineWidth=4; g.stroke();
    g.textAlign='center'; g.textBaseline='middle';
    g.fillStyle=state.accent; g.font=`800 ${Math.round(chh*.1)}px ${FONT}`; g.fillText(i18n('outroHead'),L.W/2,y+chh*.2);
    g.fillStyle='#fff'; g.font=`800 ${Math.round(chh*.26)}px ${FONT}`; g.fillText(i18n('outroCount',{a:c.agree,n:c.n}),L.W/2,y+chh*.5);
    g.fillStyle='rgba(255,255,255,.7)'; g.font=`600 ${Math.round(chh*.09)}px ${FONT}`;
    g.fillText(i18n(c.agree===c.n?'outroAll':c.agree*2>=c.n?'outroMost':'outroDiff'),L.W/2,y+chh*.78);
    g.restore();
  }
  drawBrand(g,P);
}
function syncVidSegs(){
  for(const b of $('#vidFmt').children) b.classList.toggle('on',b.dataset.val===vid.fmt);
  for(const b of $('#vidLen').children) b.classList.toggle('on',+b.dataset.val===vid.len);
}
async function renderVidPreview(keepInfo){
  const my=++vidPrevT, P=await buildPlan(vid.fmt); if(my!==vidPrevT||rec) return;
  const cv=$('#vidCanvas'); cv.width=P.L.W; cv.height=P.L.H;
  const order=videoOrder(P), TL=timeline(order.length,vid.len,state.chatBadges&&chatStats().n>0);
  drawFrame(cv.getContext('2d'),P,order,TL,TL.intro+TL.per*order.length+.2);
  if(!keepInfo) $('#vidInfo').textContent=order.length?i18n('vidInfo',{n:order.length,s:Math.round(TL.total)}):i18n('vidNothing');
}
function openVideo(){ syncVidSegs(); $('#vidBar').style.width='0'; $('#vidDlg').showModal(); renderVidPreview(); }
function setVidControls(on){for(const b of $$('#vidFmt button,#vidLen button,#vidClose')) b.disabled=!on;}
async function makeVideo(){
  if(rec){rec.cancel=true;return;}
  const info=$('#vidInfo'), bar=$('#vidBar'), go=$('#vidGo'), cv=$('#vidCanvas'), mime=pickMime();
  if(!mime||!cv.captureStream){info.textContent=i18n('vidNoRec');return;}
  const P=await buildPlan(vid.fmt), order=videoOrder(P);
  if(!order.length){info.textContent=i18n('vidNothing');return;}
  const TL=timeline(order.length,vid.len,state.chatBadges&&chatStats().n>0);
  cv.width=P.L.W; cv.height=P.L.H; const g=cv.getContext('2d');
  drawFrame(g,P,order,TL,0);
  const stream=cv.captureStream(30), mr=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:12e6}), chunks=[];
  mr.ondataavailable=e=>{if(e.data&&e.data.size) chunks.push(e.data);};
  rec={cancel:false,hidden:false};
  const onVis=()=>{if(document.hidden&&rec) rec.hidden=true;};
  document.addEventListener('visibilitychange',onVis);
  go.textContent=i18n('vidCancel'); go.classList.remove('primary'); setVidControls(false);
  info.textContent=i18n('vidRecording',{s:Math.round(TL.total)});
  mr.start(250);
  const t0=performance.now(); let last=-1; rec.frames=0;
  await new Promise(res=>{const step=()=>{
    if(rec.cancel) return res();
    const t=(performance.now()-t0)/1000;
    if(t-last>=1/61||t>=TL.total){drawFrame(g,P,order,TL,Math.min(t,TL.total));last=t;rec.frames++;}
    bar.style.width=Math.min(100,t/TL.total*100)+'%';
    if(t>=TL.total+.25) return res();
    requestAnimationFrame(step);
  };requestAnimationFrame(step);});
  const stopped=new Promise(r=>{mr.onstop=r;}); mr.stop(); await stopped; stream.getTracks().forEach(tr=>tr.stop());
  document.removeEventListener('visibilitychange',onVis);
  const r=rec; rec=null; go.textContent=i18n('vidCreate'); go.classList.add('primary'); setVidControls(true); bar.style.width='0';
  if(r.cancel){info.textContent=i18n('vidCancelled');renderVidPreview(true);return;}
  const ext=mime.includes('mp4')?'mp4':'webm';
  download(new Blob(chunks,{type:mime.split(';')[0]}),`${slug(state.title)}-${i18n('fileTimelapse')}-${vid.fmt.replace(':','x')}.${ext}`);
  info.textContent=i18n(ext==='webm'?'vidDoneWebm':'vidDoneMp4')+(r.hidden?i18n('vidHidden'):'');
}
$('#vidGo').onclick=makeVideo;
$('#vidClose').onclick=()=>$('#vidDlg').close();
$('#vidDlg').addEventListener('close',()=>{if(rec) rec.cancel=true;});
$('#vidDlg').addEventListener('cancel',e=>{if(rec) e.preventDefault();});
$('#vidFmt').onclick=e=>{const b=e.target.closest('button');if(!b||rec) return;vid.fmt=b.dataset.val;syncVidSegs();renderVidPreview();};
$('#vidLen').onclick=e=>{const b=e.target.closest('button');if(!b||rec) return;vid.len=+b.dataset.val;syncVidSegs();renderVidPreview();};

/* ---------- Logo ---------- */
$('#btnLogo').onclick=()=>$('#fileLogo').click();
$('#fileLogo').onchange=async e=>{
  const f=e.target.files[0]; e.target.value=''; if(!f||!/^image\//.test(f.type)) return;
  try{const src=await fileToDataURL(f,512), im=await loadImg(src);state.logo=src;state.logoAR=Math.max(.2,Math.min(6,(im.naturalWidth||1)/(im.naturalHeight||1)));commit();toast(i18n('tLogoOk'));}
  catch(err){toast(i18n('tLogoFail'));}
};
$('#btnLogoDel').onclick=()=>{state.logo='';commit();};

/* ---------- Bedienelemente ---------- */
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-menu]'), open=$$('.menu.open');
  if(t){const m=t.parentElement,was=m.classList.contains('open');open.forEach(x=>x.classList.remove('open'));if(!was) m.classList.add('open');return;}
  if(!e.target.closest('.menu-pop')||e.target.closest('.menu-pop button')) open.forEach(x=>x.classList.remove('open'));
  const btn=e.target.closest('button'); if(btn) setTimeout(()=>btn.blur(),0);
});
document.addEventListener('click',e=>{
  const ex=e.target.closest('[data-export]'); if(ex){exportPNG(ex.dataset.export);return;}
  const a=e.target.closest('[data-act]'); if(!a) return;
  const act=a.dataset.act;
  if(act==='resetPlace'){pushHistory();const all=state.tiers.flatMap(t=>t.items);state.tiers.forEach(t=>t.items=[]);state.pool.push(...all);state.current=null;state.log=[];for(const it of Object.values(state.items)) delete it.chat;commit();toast(i18n('tReset'));}
  else if(act==='video'){openVideo();}
  else if(act==='saveTpl'){const data={app:'kwm-tierlist',v:1,state:serialize(true)};download(new Blob([JSON.stringify(data)],{type:'application/json'}),`${slug(state.title)}.json`);toast(i18n('tTplSaved'));}
  else if(act==='loadTpl'){$('#fileTpl').click();}
  else if(act==='newList'){if(!confirm(i18n('confirmNew'))) return;pushHistory();state.tiers=makeTiers('classic');state.pool=[];state.current=null;state.log=[];state.title=defaultTitle(LANG);commit();}
});
$('#btnHelp').onclick=()=>$('#help').showModal();
const brandOff=()=>{state.brand=false;commit();$('#brandDlg').close();};
$('#brandSub').onclick=()=>{try{window.open(KWM_SUB_URL,'_blank','noopener');}catch(e){}brandOff();};
$('#brandOff').onclick=brandOff;
$('#brandKeep').onclick=()=>$('#brandDlg').close();
$('#btnHelpClose').onclick=()=>$('#help').close();
$('#help').addEventListener('click',e=>{if(e.target===e.currentTarget) e.currentTarget.close();});
$('#btnAddImg').onclick=()=>$('#fileImg').click();
$('#fileImg').onchange=e=>{importImages(e.target.files);e.target.value='';};
$('#fileTpl').onchange=e=>{const f=e.target.files[0];if(f) loadTemplateFile(f);e.target.value='';};
$('#btnAddText').onclick=()=>{const t=$('#textItems');t.scrollIntoView({behavior:'smooth',block:'center'});t.focus();};
$('#btnAddTexts').onclick=()=>{const t=$('#textItems');addTexts(t.value);t.value='';};
$('#textItems').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();addTexts(e.target.value);e.target.value='';}});
$('#btnShuffle').onclick=()=>{const p=state.pool;if(p.length<2) return;pushHistory();for(let i=p.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[p[i],p[j]]=[p[j],p[i]];}commit();toast(i18n('tShuffled'));};
$('#presetSel').onchange=e=>{
  const k=e.target.value; e.target.value=''; e.target.blur(); if(!PRESETS[k]) return;
  pushHistory(); const nt=makeTiers(k);
  state.tiers.forEach((t,i)=>{if(nt[i]) nt[i].items=t.items; else state.pool.push(...t.items);});
  state.tiers=nt; commit(); toast(i18n('tPreset'));
};
$('#btnAddTier').onclick=()=>{pushHistory();state.tiers.push({id:uid(),label:i18n('newTier'),color:TIER_COLORS[state.tiers.length%TIER_COLORS.length],items:[]});commit();};
const side=$('.side');
side.addEventListener('input',e=>{
  const el=e.target,k=el.dataset.key; if(!k||el.type==='checkbox'||el.tagName==='SELECT') return;
  if(el.type==='color'&&!isHex(el.value)) return;
  state[k]=el.value; commit({skipSidebar:true});
});
side.addEventListener('change',e=>{
  const el=e.target,k=el.dataset.key; if(!k) return;
  if(k==='brand'&&!el.checked&&state.brand){el.checked=true;el.blur();$('#brandDlg').showModal();return;}
  if(el.type==='checkbox'){state[k]=el.checked;commit({skipSidebar:true});el.blur();}
  else if(el.tagName==='SELECT'){if(FILLS.includes(el.value)){state[k]=el.value;commit({skipSidebar:true});}el.blur();}
  else if(el.type==='color') el.blur();
});
side.addEventListener('click',e=>{
  const b=e.target.closest('[data-seg] > button'); if(!b) return;
  const k=b.parentElement.dataset.seg; state[k]=(k==='cams'||k==='voteTimer')?+b.dataset.val:b.dataset.val; commit();
});
$('#tierList').addEventListener('input',e=>{
  const row=e.target.closest('.trow'), t=row&&state.tiers.find(t=>t.id===row.dataset.tid); if(!t) return;
  if(e.target.type==='color'){if(isHex(e.target.value)) t.color=e.target.value;} else t.label=e.target.value.slice(0,40);
  commit({skipSidebar:true});
});
$('#tierList').addEventListener('click',e=>{
  const b=e.target.closest('[data-tact]'); if(!b) return;
  const i=state.tiers.findIndex(t=>t.id===b.closest('.trow').dataset.tid); if(i<0) return;
  const a=b.dataset.tact, T=state.tiers;
  if(a==='up'&&i>0){pushHistory();[T[i-1],T[i]]=[T[i],T[i-1]];}
  else if(a==='down'&&i<T.length-1){pushHistory();[T[i+1],T[i]]=[T[i],T[i+1]];}
  else if(a==='del'){pushHistory();const [t]=T.splice(i,1);state.pool.push(...t.items);}
  else return;
  commit();
});

let toastT=0;
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2400);}

let rz=0;
addEventListener('resize',()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(fitStage);});
if(window.ResizeObserver){let last=0;new ResizeObserver(()=>{const w=wrap.clientWidth;if(w!==last){last=w;requestAnimationFrame(fitStage);}}).observe(wrap);}

/* ---------- Chat-Voting (nur lesen): Twitch anonym oder SimpleYTH (YouTube, auch Twitch) ---------- */
const IRC_URL=(()=>{const u=new URLSearchParams(location.search).get('irc');return u&&/^wss?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\/?$/.test(u)?u:'wss://irc-ws.chat.twitch.tv:443';})();
/* SimpleYTH: feste Adresse. Der Key liegt getrennt vom Tool-Zustand im Browser-Speicher und geht nur als PASS-Zeile an SimpleYTH –
   nie in Adresse, Zustand, Stream-Fenster-Sync oder Export. */
const SYTH_URL='wss://syth.games-on-sale.de/kwmedia', SYTH_KEY='kwm-syth-key';
const chat={ws:null,want:false,status:'off',retry:0,timer:0,joinT:0,channel:'',src:'twitch',msg:null,seen:new Set()};
const votes={round:null,by:new Map(),ends:0};
let votePaused=false, voteView={show:false}, vt=0, lastOwner=false;
const isChatOwner=()=>!!(chat.want||chat.ws);
function effView(){const v=voteView;return v&&v.show&&state.current&&v.round===state.current?v:null;}
const chatSrc=()=>state.chatSrc==='syth'?'syth':'twitch';
function sythKey(){try{return localStorage.getItem(SYTH_KEY)||'';}catch(e){return '';}}
function setSythKey(v){try{if(v) localStorage.setItem(SYTH_KEY,v);else localStorage.removeItem(SYTH_KEY);}catch(e){}}
const cleanChannel=(c,src)=>{const s=String(c||'').trim();return src==='syth'
  ?s.replace(/^https?:\/\/(www\.|m\.)?youtube\.com\/(channel\/)?/i,'').replace(/^[#@]/,'').replace(/[^\w.-]/g,'').slice(0,40)
  :s.toLowerCase().replace(/^https?:\/\/(www\.|m\.)?twitch\.tv\//,'').replace(/^[#@]/,'').replace(/[^a-z0-9_]/g,'').slice(0,25);};
const chatReady=()=>!!cleanChannel(state.chatChannel,chatSrc())&&(chatSrc()!=='syth'||!!sythKey());
/* Jede Zeile endet mit \r\n: SimpleYTH wertet Zeilen ohne nicht aus, Twitch nimmt beides. */
function ircSend(ws,line){try{ws.send(line+'\r\n');}catch(e){}}
function setChatStatus(st,key,params){
  chat.status=st; chat.msg=key?[key,params]:null;
  paintChatStatus(); scheduleVotesUI(true);
}
function paintChatStatus(){
  const el=$('#chatStatus'), st=chat.status;
  el.className='chat-status '+({on:'on',connecting:'wait',reconnecting:'wait',error:'err'}[st]||'');
  el.querySelector('span').textContent=chat.msg?i18n(chat.msg[0],chat.msg[1]):i18n({off:'stOff',connecting:'stConnecting',reconnecting:'stReconnecting',on:chat.src==='syth'?'stOnSyth':'stOn',error:'stError'}[st],{ch:chat.channel});
  const b=$('#btnChat'); b.textContent=i18n(chat.want?'disconnect':'connect'); b.classList.toggle('primary',!chat.want);
}
function paintChatCard(){
  const syth=chatSrc()==='syth';
  $('#chatChLabel').textContent=i18n(syth?'sythChannel':'twitchChannel');
  $('[data-key=chatChannel]').placeholder=i18n(syth?'sythPh':'twitchPh');
  for(const x of $$('.syth-only')) x.hidden=!syth;
}
function chatConnect(){
  const src=chatSrc(), ch=cleanChannel(state.chatChannel,src);
  if(!ch){toast(i18n('tEnterChannel'));return;}
  if(src==='syth'&&!sythKey()){toast(i18n('tEnterKey'));$('#chatKey').focus();return;}
  chatDisconnect(true);
  chat.src=src; chat.channel=ch; chat.want=true; chat.retry=0;
  if(!state.chatAuto){state.chatAuto=true;commit({skipSidebar:true});}
  openSocket();
}
function chatDisconnect(silent){
  chat.want=false; clearTimeout(chat.timer); clearTimeout(chat.joinT);
  const ws=chat.ws; chat.ws=null; if(ws){try{ws.close();}catch(e){}}
  if(!silent&&state.chatAuto){state.chatAuto=false;commit({skipSidebar:true});}
  setChatStatus('off');
}
/* Key oder Kanal abgelehnt: nicht weiter probieren, sondern die Ursache stehen lassen */
function chatFail(key,params){
  chat.want=false; clearTimeout(chat.timer); clearTimeout(chat.joinT);
  const ws=chat.ws; chat.ws=null; if(ws){try{ws.close();}catch(e){}}
  setChatStatus('error',key,params);
}
function openSocket(){
  setChatStatus(chat.retry?'reconnecting':'connecting');
  const syth=chat.src==='syth';
  let ws; try{ws=new WebSocket(syth?SYTH_URL:IRC_URL);}catch(e){setChatStatus('error','stImpossible');return;}
  chat.ws=ws;
  ws.onopen=()=>{
    for(const l of ['CAP REQ :twitch.tv/tags twitch.tv/commands','PASS '+(syth?sythKey():'SCHMOOPIIE'),'NICK justinfan'+(10000+Math.floor(Math.random()*80000)),'JOIN #'+chat.channel]) ircSend(ws,l);
    clearTimeout(chat.joinT);
    chat.joinT=setTimeout(()=>{if(chat.ws===ws&&chat.status!=='on') setChatStatus('error','stNoAnswer',{ch:chat.channel});},8000);
  };
  ws.onmessage=e=>{if(chat.ws!==ws) return; for(const line of String(e.data).split('\r\n')) if(line) onIrc(line,ws);};
  ws.onclose=()=>{
    if(chat.ws!==ws) return; chat.ws=null; clearTimeout(chat.joinT);
    if(chat.want){const why=chat.status==='error'&&chat.msg&&chat.msg[0]==='raw'?chat.msg[1].s:'', d=Math.min(30000,1000*2**Math.min(chat.retry++,5));
      setChatStatus('reconnecting',why?'stRetryWhy':null,why?{s:why}:null);chat.timer=setTimeout(()=>{if(chat.want) openSocket();},d);}
    else setChatStatus('off');
  };
}
function onIrc(line,ws){
  if(line.startsWith('PING')){ircSend(ws,'PONG'+line.slice(4));return;}
  let rest=line; const tags={};
  if(rest[0]==='@'){const i=rest.indexOf(' ');for(const kv of rest.slice(1,i).split(';')){const j=kv.indexOf('=');tags[kv.slice(0,j)]=kv.slice(j+1);}rest=rest.slice(i+1);}
  const m=/^(?::(\S+) )?(\S+)(?: (.*?))?(?: :(.*))?$/.exec(rest); if(!m) return;
  const prefix=m[1]||'',cmd=m[2],trail=m[4]||'';
  if(cmd==='ROOMSTATE'||cmd==='366'||(cmd==='JOIN'&&/^justinfan/.test(prefix))){if(chat.status!=='on'){clearTimeout(chat.joinT);chat.retry=0;setChatStatus('on');}return;}
  if(cmd==='RECONNECT'){try{ws.close();}catch(e){}return;}
  if(cmd==='NOTICE'){
    if(chat.src==='syth'&&/authentication failed/i.test(trail)){chatFail('stBadKey');return;}
    if(chat.src==='syth'&&/invalid channel/i.test(trail)){chatFail('stBadChannel',{ch:chat.channel});return;}
    if(/fail|invalid|banned|suspend|unavailable/i.test(trail)){
      clearTimeout(chat.joinT); setChatStatus('error','raw',{s:trail.slice(0,90)});
      /* SimpleYTH lässt den Socket offen; ein neuer Anlauf mit Backoff ist laut Doku robuster */
      if(chat.src==='syth'){try{ws.close();}catch(e){}}
    }
    return;
  }
  if(cmd==='PRIVMSG'){
    const id=tags.id||'';
    if(id){if(chat.seen.has(id)) return;chat.seen.add(id);if(chat.seen.size>500) chat.seen.delete(chat.seen.values().next().value);}
    onChatMessage(tags['user-id']||prefix.split('!')[0],trail);
  }
}
const normV=s=>String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]/g,'');
function voteKeys(){
  const first={}; for(const t of state.tiers){const f=normV(t.label)[0];if(f) first[f]=(first[f]||0)+1;}
  return state.tiers.map((t,i)=>{const n=normV(t.label),k=new Set([String(i+1)]);if(n){k.add(n);if(first[n[0]]===1) k.add(n[0]);}return k;});
}
function parseVote(text){
  let t=String(text).trim(); if(!t||t.length>30) return -1;
  if(state.voteBang&&t[0]!=='!') return -1;
  t=t.replace(/^!+/,'').replace(/^(vote|tier)\s+/i,'');
  const keys=voteKeys();
  for(const cand of [normV(t),normV(t.split(/\s+/)[0]||'')]){if(!cand) continue;const i=keys.findIndex(k=>k.has(cand));if(i>=0) return i;}
  return -1;
}
function onChatMessage(user,text){
  if(!user||!state.current||votePaused||votes.round!==state.current) return;
  if(votes.ends&&Date.now()>=votes.ends) return;
  const i=parseVote(text); if(i<0) return;
  votes.by.set(user,state.tiers[i].id); scheduleVotesUI();
}
function computeView(){
  const show=chat.status==='on'&&!!state.current, tally={}; let total=0;
  if(show) for(const tid of votes.by.values()) if(state.tiers.some(t=>t.id===tid)){tally[tid]=(tally[tid]||0)+1;total++;}
  let lead=null,max=0; for(const t of state.tiers){const n=tally[t.id]||0;if(n>max){max=n;lead=t.id;}}
  return {show,round:state.current,tally,total,lead,paused:votePaused||(!!votes.ends&&Date.now()>=votes.ends),ends:votes.ends};
}
function syncVoteRound(){
  if(!isChatOwner()) return;
  if(votes.round!==state.current){votes.round=state.current;votes.by.clear();votePaused=false;votes.ends=state.current&&state.voteTimer?Date.now()+state.voteTimer*1000:0;}
  voteView=computeView();
}
function pushVotes(){
  if(!peers.size) return; const d={kwm:'votes',view:voteView};
  for(const p of [...peers]){try{if(p.closed){peers.delete(p);continue;}p.postMessage(d,'*');}catch(e){peers.delete(p);}}
}
function scheduleVotesUI(now){
  if(vt&&!now) return;
  clearTimeout(vt);
  vt=setTimeout(()=>{
    vt=0; const own=isChatOwner();
    if(own||lastOwner){voteView=own?computeView():{show:false};pushVotes();}
    lastOwner=own; applyVotes();
  },now?0:150);
}
function applyVotes(){
  const v=effView(), show=!!v;
  if(stage.dataset.vshow!==String(show)){renderStage();return;}
  stage.classList.toggle('voting',show);
  for(const lab of $$('.tlabel',stage)){
    const n=show?(v.tally[lab.dataset.tier]||0):0, pct=show&&v.total?Math.round(n*100/v.total):0;
    const f=lab.querySelector('.vfill'); if(f) f.style.width=pct+'%';
    const pe=lab.querySelector('.vpct'); if(pe) pe.textContent=show&&v.total?pct+'%':'';
    lab.classList.toggle('lead',show&&v.total>0&&v.lead===lab.dataset.tier);
  }
  const sv=$('.spot-votes',stage);
  if(sv&&show){
    sv.querySelector('.sv-bar').replaceChildren(...state.tiers.filter(t=>v.tally[t.id]).map(t=>{const i=document.createElement('i');i.style.width=(v.tally[t.id]*100/v.total)+'%';i.style.background=t.color;return i;}));
    const lt=v.total?state.tiers.find(t=>t.id===v.lead):null;
    sv.querySelector('.sv-l').textContent=lt?i18n('chatLead',{label:lt.label,p:Math.round(v.tally[lt.id]*100/v.total)}):i18n('chatTip',{r:state.tiers.length>1?'1–'+Math.min(9,state.tiers.length):'1'});
  }
  updateCountdown(); renderQuickChat();
}
function updateCountdown(){
  const v=effView(), r=$('.sv-r',stage); if(!r||!v) return;
  let s=i18n(v.total===1?'votes1':'votesN',{n:v.total});
  if(v.paused) s+=i18n('votesEnded');
  else if(v.ends){const left=Math.max(0,Math.ceil((v.ends-Date.now())/1000));s+=` · ${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;}
  r.textContent=s;
}
setInterval(()=>{
  const v=effView(); if(!v||!v.ends) return;
  if(isChatOwner()&&!v.paused&&Date.now()>=v.ends) scheduleVotesUI(true);
  updateCountdown();
},250);
function toggleVotePause(){
  if(!isChatOwner()){for(const p of peers){try{p.postMessage({kwm:'cmd',cmd:'vote-pause'},'*');}catch(e){}}return;}
  if(!state.current||chat.status!=='on'){toast(i18n('tNoVote'));return;}
  if(votes.ends&&Date.now()>=votes.ends){votes.ends=0;votePaused=false;}
  else votePaused=!votePaused;
  toast(i18n(votePaused?'tVoteStopped':'tVoteResumed'));
  scheduleVotesUI(true);
}
function placeChatWinner(){
  const v=effView(); if(!v||!v.total){toast(i18n(v?'tNoVotesYet':'tChatOff'));return;}
  const i=state.tiers.findIndex(t=>t.id===v.lead); if(i>=0) placeCurrent(i);
}
$('#btnChat').onclick=()=>{chat.want?chatDisconnect(false):chatConnect();};
/* Key-Feld ohne data-key: es gehört nicht zum Tool-Zustand (Enter verbindet über den Tastatur-Handler) */
$('#chatKey').value=sythKey(); $('#chatKey').addEventListener('input',e=>setSythKey(e.target.value.trim()));

/* ---------- Start ---------- */
if(IS_STREAM_WIN){document.body.classList.add('streaming');document.title='Tierlist · Stream';}
$('#brandLogo').src=KWM_LOGO_LIGHT; $('#favicon').href=KWM_ICON;
$('#btnLang').onclick=()=>{const nl=LANG==='de'?'en':'de';if(state.title===defaultTitle(LANG)) state.title=defaultTitle(nl);state.lang=nl;commit();};
applyLang();
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>renderStage());
applyTheme(); renderSidebar(); renderStage(); renderPool(); renderQuick();
if(IS_STREAM_WIN&&window.opener){peers.add(window.opener);try{window.opener.postMessage({kwm:'hello'},'*');}catch(e){}}
if(state.chatAuto&&chatReady()&&!(IS_STREAM_WIN&&window.opener)) chatConnect();
window.__kwm={get state(){return state;},get votes(){return voteView;},get chat(){return chat.status;},
  async frame(fmt,len,t){const P=await buildPlan(fmt),o=videoOrder(P),TL=timeline(o.length,len,state.chatBadges&&chatStats().n>0),c=document.createElement('canvas');c.width=P.L.W;c.height=P.L.H;drawFrame(c.getContext('2d'),P,o,TL,t<0?TL.total+t:t);return {url:c.toDataURL('image/jpeg',.8),total:TL.total,per:TL.per};}};
})();
