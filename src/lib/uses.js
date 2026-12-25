// Pagina /uses: attrezzatura e strumenti di lavoro.
// Ogni voce: name (uguale in tutte le lingue) e note per lingua (facoltativa).
export const USES_UI = {
  it: { nav: 'Uses', eye: '// uses', title: 'Cosa uso', lead: 'L’hardware e gli strumenti con cui scrivo codice, faccio test e metto online i progetti. Lo aggiorno quando cambia qualcosa.', updated: 'Aggiornato a dicembre 2026', metaTitle: 'Cosa uso — Luca Tessitore', metaDesc: 'Hardware, editor, linguaggi e strumenti che Luca Tessitore usa per sviluppo, reti e sicurezza.', foot: 'Cosa uso' },
  en: { nav: 'Uses', eye: '// uses', title: 'What I use', lead: 'The hardware and tools I use to write code, test it and ship my projects. I update it when something changes.', updated: 'Updated December 2026', metaTitle: 'What I use — Luca Tessitore', metaDesc: 'Hardware, editors, languages and tools Luca Tessitore uses for development, networking and security.', foot: 'Uses' },
  de: { nav: 'Uses', eye: '// uses', title: 'Was ich benutze', lead: 'Die Hardware und die Werkzeuge, mit denen ich Code schreibe, teste und meine Projekte veröffentliche. Ich aktualisiere die Seite, wenn sich etwas ändert.', updated: 'Stand: Dezember 2026', metaTitle: 'Was ich benutze — Luca Tessitore', metaDesc: 'Hardware, Editoren, Sprachen und Werkzeuge, die Luca Tessitore für Entwicklung, Netzwerke und Sicherheit nutzt.', foot: 'Uses' }
};

export const USES = [
  { id: 'hardware', color: '#6FD3F7',
    title: { it: 'Hardware', en: 'Hardware', de: 'Hardware' },
    items: [
      { name: 'Laptop MSI 17,3″', note: { it: 'Display 1920×1080 a 144 Hz', en: '1920×1080 display at 144 Hz', de: '1920×1080-Display mit 144 Hz' } },
      { name: 'Intel Core i7-12700H' },
      { name: 'NVIDIA GeForce RTX 3080 Ti Laptop GPU' },
      { name: '32 GB DDR4-3200' },
      { name: 'SSD NVMe 1 TB + 8 TB', note: { it: 'Sistema, progetti, macchine virtuali e container', en: 'System, projects, virtual machines and containers', de: 'System, Projekte, virtuelle Maschinen und Container' } },
      { name: 'Samsung Galaxy S23 Ultra', note: { it: 'Per provare le app Android su un dispositivo reale', en: 'For testing Android apps on a real device', de: 'Zum Testen von Android-Apps auf einem echten Gerät' } }
    ] },
  { id: 'system', color: '#7EE0A8',
    title: { it: 'Sistema e terminale', en: 'System and terminal', de: 'System und Terminal' },
    items: [
      { name: 'Windows 11' },
      { name: 'WSL 2', note: { it: 'Linux per script, strumenti di rete e container', en: 'Linux for scripts, network tools and containers', de: 'Linux für Skripte, Netzwerk-Tools und Container' } },
      { name: 'MSYS2 UCRT64 · Git Bash', note: { it: 'Shell di tutti i giorni', en: 'My everyday shells', de: 'Meine Shells für jeden Tag' } }
    ] },
  { id: 'editors', color: '#A78BFA',
    title: { it: 'Editor e IDE', en: 'Editors and IDEs', de: 'Editoren und IDEs' },
    items: [
      { name: 'Visual Studio Code', note: { it: 'Python, web, script e documentazione', en: 'Python, web, scripts and docs', de: 'Python, Web, Skripte und Dokumentation' } },
      { name: 'Visual Studio 2026', note: { it: 'C++ e .NET', en: 'C++ and .NET', de: 'C++ und .NET' } },
      { name: 'Android Studio', note: { it: 'App Android in Kotlin', en: 'Android apps in Kotlin', de: 'Android-Apps in Kotlin' } }
    ] },
  { id: 'languages', color: '#F7B267',
    title: { it: 'Linguaggi e framework', en: 'Languages and frameworks', de: 'Sprachen und Frameworks' },
    items: [
      { name: 'Python', note: { it: 'Con uv; FastAPI per i backend', en: 'With uv; FastAPI for backends', de: 'Mit uv; FastAPI für Backends' } },
      { name: 'Rust' },
      { name: 'C++', note: { it: 'CMake, Ninja e vcpkg', en: 'CMake, Ninja and vcpkg', de: 'CMake, Ninja und vcpkg' } },
      { name: 'Kotlin' },
      { name: 'C# · .NET' },
      { name: 'TypeScript · Node.js', note: { it: 'React per le web app, Astro per i siti statici', en: 'React for web apps, Astro for static sites', de: 'React für Web-Apps, Astro für statische Seiten' } },
      { name: 'SQL', note: { it: 'SQL Server con SSMS', en: 'SQL Server with SSMS', de: 'SQL Server mit SSMS' } }
    ] },
  { id: 'tools', color: '#F78C6C',
    title: { it: 'Strumenti', en: 'Tools', de: 'Werkzeuge' },
    items: [
      { name: 'Git · GitHub CLI' },
      { name: 'Docker Desktop' },
      { name: 'Nmap · Npcap', note: { it: 'Scansioni e cattura del traffico di rete', en: 'Network scanning and packet capture', de: 'Netzwerk-Scans und Paketmitschnitt' } },
      { name: 'mkcert', note: { it: 'HTTPS anche in locale', en: 'HTTPS on localhost too', de: 'HTTPS auch lokal' } },
      { name: 'Inno Setup', note: { it: 'Installer per le app Windows', en: 'Installers for Windows apps', de: 'Installer für Windows-Apps' } }
    ] },
  { id: 'infra', color: '#6FD3F7',
    title: { it: 'Online e automazione', en: 'Hosting and automation', de: 'Hosting und Automatisierung' },
    items: [
      { name: 'Cloudflare', note: { it: 'Pages, DNS con DNSSEC, Email Routing e Web Analytics senza cookie', en: 'Pages, DNS with DNSSEC, Email Routing and cookieless Web Analytics', de: 'Pages, DNS mit DNSSEC, Email Routing und Web Analytics ohne Cookies' } },
      { name: 'GitHub Actions', note: { it: 'Build, controllo dei link e Lighthouse a ogni push', en: 'Build, link check and Lighthouse on every push', de: 'Build, Linkprüfung und Lighthouse bei jedem Push' } },
      { name: 'Dependabot · CodeQL', note: { it: 'Dipendenze aggiornate e analisi del codice', en: 'Dependency updates and code scanning', de: 'Abhängigkeits-Updates und Code-Analyse' } }
    ] },
  { id: 'next', color: '#A78BFA',
    title: { it: 'In arrivo', en: 'Coming soon', de: 'Demnächst' },
    items: [
      { name: 'Raspberry Pi 5', note: { it: 'Per i bot sempre accesi e una pagina di stato', en: 'For always-on bots and a status page', de: 'Für dauerhaft laufende Bots und eine Statusseite' } },
      { name: 'Home server in rack 19″', note: { it: 'Linux, database e cloud personale', en: 'Linux, databases and a personal cloud', de: 'Linux, Datenbanken und eine eigene Cloud' } }
    ] }
];
