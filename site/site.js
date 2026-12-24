// Roomier website: the example storage map, the picture rail and the Copy button. No libraries.
{
  // ---------- Example storage map: the made-up Mac in the pictures ----------
  // Folders, sizes and colours as Roomier's own map shows them (DemoMac in the app's code, with the apps
  // of the Mac that took the pictures). Sizes in GB; a folder's size is the sum of its parts.
  // k: v file, p package, a app, m smaller files, y macOS and system data; no k: folder.
  const tree = {n:"This Mac",c:[{n:"Home (alex)",d:"Your home folder: documents, media, projects and the Library where apps keep their data.",c:[{n:"Library",d:"Where apps keep their data, caches and settings. Roomier shows all of it and only offers what apps make again by themselves.",c:[{n:"Developer",d:"Xcode and Simulator data. Build files and old device support can go: Xcode makes them again.",c:[{n:"Xcode",d:"Build files, device support and archives.",c:[{n:"iOS DeviceSupport",d:"Files Xcode copies from each iPhone you connect. Old iOS versions are Safe: Xcode copies them again when needed.",s:10.76},{n:"DerivedData",d:"Build files. Xcode rebuilds them the next time you build, so they're Safe.",s:9.67},{n:"Archives",d:"Builds you archived for the App Store. Your call: you may need them to read crash reports.",s:2.97},{n:"watchOS DeviceSupport",d:"Files Xcode copied from an Apple Watch, last used ten months ago. Safe: Xcode copies them again when needed.",s:1.21}]},{n:"CoreSimulator",d:"Simulated iPhones and iPads with their apps, and Simulator's caches.",c:[{n:"Devices",d:"One folder per simulated device. Unavailable ones go with Xcode's own command.",s:12.07},{n:"Caches",d:"Simulator's caches. Safe: Simulator makes them again.",s:1.86}]}]},{n:"Containers",d:"Data of sandboxed apps. Roomier never touches it, except when you uninstall an app and tick it.",c:[{n:"com.docker.docker",d:"Docker's disk, with your images and containers. Never touched: Roomier can prune unused images and build cache with Docker's own commands.",s:22.6},{n:"31,000 smaller files",k:"m",s:3.4},{n:"com.microsoft.Excel",d:"Excel's data. It goes only if you uninstall Excel and tick it.",s:0.31}]},{n:"Application Support",d:"Apps' own data. Shown so you know; it goes only when you uninstall an app and tick it.",c:[{n:"MobileSync",d:"An iPhone backup. Never touched: manage backups in Finder.",s:18.72},{n:"Google",d:"Chrome's profile: bookmarks, history and extensions.",s:2.64},{n:"com.bohemiancoding.sketch3",d:"Data of Sketch, an app that is no longer installed. Roomier lists it under App Leftovers.",s:1.18},{n:"Code",d:"This app's own data. It goes only if you uninstall the app and tick it.",s:0.94},{n:"12,000 smaller files",k:"m",s:0.9},{n:"Claude",d:"This app's own data. It goes only if you uninstall the app and tick it.",s:0.62},{n:"com.readdle.smartemail-Mac",d:"Data of Spark, an app that is no longer installed. Roomier lists it under App Leftovers.",s:0.61},{n:"Blender",d:"This app's own data. It goes only if you uninstall the app and tick it.",s:0.31},{n:"com.raycast.macos",d:"This app's own data. It goes only if you uninstall the app and tick it.",s:0.16}]},{n:"Caches",d:"Temporary files apps keep to start faster. Apps make them again, so most are Safe.",c:[{n:"Google",d:"Chrome's cache. Safe: Chrome makes it again.",s:2.41},{n:"Homebrew",d:"Downloads Homebrew keeps. Safe: brew cleanup clears them.",s:1.88},{n:"com.apple.dt.Xcode",d:"Xcode's cache. Safe: Xcode makes it again.",s:1.62},{n:"Yarn",d:"Yarn's package cache. Safe: Yarn downloads packages again when needed.",s:1.31},{n:"ms-playwright",d:"Browsers that Playwright downloaded for tests. Your call: they download again when needed.",s:1.12},{n:"org.swift.swiftpm",d:"Swift's package cache. Safe.",s:0.93},{n:"pip",d:"Python's package cache. Safe: pip downloads packages again when needed.",s:0.82},{n:"9,000 smaller files",k:"m",s:0.7},{n:"com.apple.Music",d:"This app's cache. Safe: the app makes it again.",s:0.52},{n:"com.anthropic.claudefordesktop",d:"This app's cache. Safe: the app makes it again.",s:0.21},{n:"org.blenderfoundation.blender",d:"This app's cache. Safe: the app makes it again.",s:0.09},{n:"com.raycast.macos",d:"This app's cache. Safe: the app makes it again.",s:0.04}]},{n:"Mobile Documents",d:"iCloud Drive. Never touched.",c:[{n:"com~apple~CloudDocs",d:"Your iCloud Drive files. Never touched.",s:9.4},{n:"900 smaller files",k:"m",s:0.42}]},{n:"Messages",d:"Your messages and attachments. Never touched.",s:6.38},{n:"Group Containers",d:"Data that apps share. Never touched.",s:5.5},{n:"Mail",d:"Your mail. Never touched.",s:3.14},{n:"18,000 smaller files",k:"m",s:1.9},{n:"Logs",d:"Diagnostic logs. Old ones are Safe to clear.",c:[{n:"CoreSimulator",d:"Simulator logs. Safe to clear.",s:0.418},{n:"DiagnosticReports",d:"Crash and hang reports. Old ones are Safe to clear.",s:0.26},{n:"640 smaller files",k:"m",s:0.12},{n:"Homebrew",d:"Logs. Old ones are Safe to clear.",s:0.096},{n:"Claude",d:"Logs. Old ones are Safe to clear.",s:0.04}]},{n:"WebKit",d:"Website data kept by apps.",c:[{n:"com.loom.desktop",d:"Website data kept by an app.",s:0.41},{n:"2,400 smaller files",k:"m",s:0.31},{n:"com.raycast.macos",d:"Website data kept by an app.",s:0.02}]},{n:"HTTPStorages",d:"Cookies kept by apps.",c:[{n:"120 smaller files",k:"m",s:0.024},{n:"com.loom.desktop",d:"Cookies kept by an app.",s:0.018},{n:"com.bohemiancoding.sketch3",d:"Cookies kept by an app.",s:0.0031},{n:"com.anthropic.claudefordesktop",d:"Cookies kept by an app.",s:0.003},{n:"com.raycast.macos",d:"Cookies kept by an app.",s:0.003}]},{n:"Saved Application State",d:"Window positions that apps restore when they open.",c:[{n:"210 smaller files",k:"m",s:0.009},{n:"com.apple.dt.Xcode.savedState",d:"Where an app's windows were. Safe.",s:0.002},{n:"com.bohemiancoding.sketch3.savedState",d:"Where an app's windows were. Safe.",s:0.0012},{n:"org.blenderfoundation.blender.savedState",d:"Where an app's windows were. Safe.",s:0.001},{n:"com.anthropic.claudefordesktop.savedState",d:"Where an app's windows were. Safe.",s:0.001}]}]},{n:"Movies",d:"Your videos. They show up in Largest Files, but Roomier never picks them for you.",c:[{n:"Fieldnotes Launch.fcpbundle",d:"A Final Cut Pro library. Manage it in Final Cut Pro.",k:"p",s:24.6},{n:"Iceland Trip.fcpbundle",d:"A Final Cut Pro library. Manage it in Final Cut Pro.",k:"p",s:14.2},{n:"Exports",d:"Videos you exported. Two of them have copies elsewhere, so Duplicates lists them.",c:[{n:"Fieldnotes Launch v3.mov",d:"A video. Roomier shows it, but it's your call.",k:"v",s:6.9},{n:"Iceland Trip 4K.mp4",d:"A video. Roomier shows it, but it's your call.",k:"v",s:4.2},{n:"Teaser 15s.mov",d:"A video. Roomier shows it, but it's your call.",k:"v",s:1.1},{n:"30 smaller files",k:"m",s:0.12}]},{n:"Iceland Footage",d:"Video files from a trip.",c:[{n:"DJI_0031.MP4",d:"A video. Roomier shows it, but it's your call.",k:"v",s:3.42},{n:"IMG_4498.MOV",d:"A video. Roomier shows it, but it's your call.",k:"v",s:2.07},{n:"IMG_4512.MOV",d:"A video. Roomier shows it, but it's your call.",k:"v",s:1.24},{n:"IMG_4520.MOV",d:"A video. Roomier shows it, but it's your call.",k:"v",s:0.93},{n:"210 smaller files",k:"m",s:0.58}]},{n:"420 smaller files",k:"m",s:0.31}]},{n:"Pictures",d:"Your photos.",c:[{n:"Photos Library.photoslibrary",d:"Your Photos library. Never touched: manage it in Photos.",k:"p",s:44.2},{n:"2,100 smaller files",k:"m",s:1.6},{n:"Screenshots",d:"Your screenshots.",s:0.9}]},{n:".cache",d:"Caches of command line tools and AI models.",c:[{n:"huggingface",d:"AI models you downloaded. Your call: they download again if a tool needs them, and AI Models shows when you last used each.",c:[{n:"hub",d:"One folder per AI model.",c:[{n:"models--mistralai--Mistral-7B-Instruct-v0.3",d:"A language model, last used five months ago. Your call: it downloads again if a tool needs it.",s:14.48},{n:"models--stabilityai--stable-diffusion-xl-base-1.0",d:"An image model, last used eight months ago. Your call: it downloads again if a tool needs it.",s:6.94},{n:"models--openai--whisper-large-v3",d:"A speech-to-text model you used this month.",s:3.09}]},{n:"xet",d:"The models' download cache. Safe.",s:1.21}]},{n:"uv",d:"Python's package cache. Safe: uv downloads packages again when needed.",s:2.27},{n:"900 smaller files",k:"m",s:0.1}]},{n:"Developer",d:"Code projects. Your files are protected: only build folders in clean projects can go, and only if git ignores them.",c:[{n:"ml-experiments",d:"A Python project with a virtual environment and data.",c:[{n:".venv",d:"A Python virtual environment. Offered only if git ignores it and the project is clean.",s:4.63},{n:"data",d:"Project data. Your files are protected.",c:[{n:"train.parquet",d:"Project data. Your files are protected.",k:"v",s:2.14},{n:"60 smaller files",k:"m",s:0.2}]},{n:"800 smaller files",k:"m",s:0.32}]},{n:"tally-cli",d:"A Rust project, untouched for four months.",c:[{n:"target",d:"Rust build output. Offered only if git ignores it and the project is clean.",s:3.81},{n:"300 smaller files",k:"m",s:0.18}]},{n:"fieldnotes-web",d:"A web project you worked on this week.",c:[{n:"node_modules",d:"Packages npm installed. Offered only if git ignores it and the project has nothing uncommitted.",s:1.42},{n:".next",d:"Next.js build output. Offered only if git ignores it and the project is clean.",s:0.62},{n:"900 smaller files",k:"m",s:0.31}]},{n:"harbor-api",d:"A Python project.",c:[{n:".venv",d:"A Python virtual environment. Offered only if git ignores it and the project is clean.",s:1.88},{n:"600 smaller files",k:"m",s:0.21}]},{n:"fieldnotes-ios",d:"An iPhone app project.",c:[{n:"3,100 smaller files",k:"m",s:1.24},{n:"Pods",d:"CocoaPods packages. Offered only if git ignores it and the project is clean.",s:0.58}]},{n:"design-system",d:"A web project.",c:[{n:"node_modules",d:"Packages npm installed. Offered only if git ignores it and the project has nothing uncommitted.",s:1.12},{n:"700 smaller files",k:"m",s:0.24}]},{n:"swift-markdown-kit",d:"A Swift package.",c:[{n:".build",d:"Swift build output. Offered only if git ignores it and the project is clean.",s:0.94},{n:"260 smaller files",k:"m",s:0.09}]},{n:"old-portfolio-site",d:"A web project, untouched for eleven months.",c:[{n:"node_modules",d:"Packages npm installed. Offered only if git ignores it and the project has nothing uncommitted.",s:0.86},{n:"410 smaller files",k:"m",s:0.11}]},{n:"40 smaller files",k:"m",s:0.05}]},{n:"Documents",d:"Your documents. Roomier shows big files here but never picks them for you.",c:[{n:"Clients",d:"A folder you protected: Roomier never offers anything inside it.",c:[{n:"Halcyon Studio",d:"In a folder you protected: never offered.",s:4.6},{n:"Northwind",d:"In a folder you protected: never offered.",c:[{n:"1,200 smaller files",k:"m",s:2.9},{n:"Brand Guidelines.pdf",d:"In a folder you protected: never offered.",k:"v",s:0.182}]}]},{n:"9,400 smaller files",k:"m",s:6.2},{n:"Archive 2024.zip",d:"An archive in your documents. Your call.",k:"v",s:2.31},{n:"Taxes",d:"Your files.",c:[{n:"310 smaller files",k:"m",s:0.6},{n:"Invoice-2026-114.pdf",d:"Your file.",k:"v",s:0.0014}]},{n:"Fieldnotes Pitch.key",d:"A Keynote presentation.",k:"v",s:0.42}]},{n:"Downloads",d:"Installers, archives you already opened, and old files.",c:[{n:"Xcode_27.2.xip",d:"An Xcode installer. Xcode is installed, so it can usually go.",k:"v",s:3.12},{n:"ubuntu-24.04.3-desktop-arm64.iso",d:"A disk image from seven months ago. Your call.",k:"v",s:2.94},{n:"Screen Recording 2026-03-02 at 10.14.58.mov",d:"A screen recording from March. Your call.",k:"v",s:2.61},{n:"brand-assets-2026",d:"Unpacked from brand-assets-2026.zip, so the zip can usually go.",s:2.06},{n:"brand-assets-2026.zip",d:"An archive you already unpacked: its folder is right next to it.",k:"v",s:1.92},{n:"IMG_4512.MOV",d:"A video that is also in Movies, so Duplicates lists it.",k:"v",s:1.24},{n:"640 smaller files",k:"m",s:0.94},{n:"Docker.dmg",d:"An app installer.",k:"v",s:0.68},{n:"Blender-5.0.1-macos-arm64.dmg",d:"Blender's installer. Blender is installed, so it can usually go.",k:"v",s:0.41},{n:"Brand Guidelines.pdf",d:"A file you downloaded.",k:"v",s:0.182},{n:"Invoice-2026-114.pdf",d:"A file you downloaded.",k:"v",s:0.0014}]},{n:".ollama",d:"Ollama's AI models. Your call: they take a while to download again.",s:9.63},{n:"Desktop",d:"Your desktop.",c:[{n:"Fieldnotes Launch v3.mov",d:"A video that is also in Movies › Exports, so Duplicates lists it.",k:"v",s:6.9},{n:"App Store Assets",d:"Your files.",s:1.6},{n:"120 smaller files",k:"m",s:0.9}]},{n:".Trash",d:"What's already in the Trash, including what Roomier moved there. Put Back works until you empty it.",c:[{n:"Tally-gqyhzlcxfkdbyvxqfcmjhwyapzbn",d:"Moved here by an earlier clean. History can put it back.",s:3.08},{n:"_cacache",d:"Moved here by an earlier clean. History can put it back.",s:1.94},{n:"Microsoft Teams.app",d:"Moved here when you uninstalled Microsoft Teams. History can put it back.",k:"a",s:1.21},{n:"214 smaller files",k:"m",s:1.16},{n:"Google",d:"Moved here by an earlier clean. History can put it back.",s:1.02},{n:"com.microsoft.teams2",d:"Moved here by an earlier clean. History can put it back.",s:0.38},{n:"CoreSimulator",d:"Moved here by an earlier clean. History can put it back.",s:0.31}]},{n:"Music",d:"Your music library. Never touched.",c:[{n:"Music",d:"Your music library. Never touched.",s:6.6},{n:"40 smaller files",k:"m",s:0.2}]},{n:".npm",d:"npm's package cache. Safe: npm downloads packages again when needed.",c:[{n:"_cacache",d:"npm's download cache. Safe: npm downloads packages again when needed.",s:2.58},{n:"_npx",d:"Packages npx ran once. Safe.",s:0.14}]},{n:".rustup",d:"Rust's toolchains.",s:1.8},{n:".cargo",d:"Rust's package cache.",c:[{n:"registry",d:"Downloaded Rust packages. Safe: cargo downloads them again.",s:0.88},{n:"2,000 smaller files",k:"m",s:0.5}]},{n:".vscode",d:"VS Code's extensions.",s:0.52},{n:".docker",d:"Docker's settings.",s:0.2},{n:"14 smaller files",k:"m",s:0.02}]},{n:"macOS and system data",k:"y",s:33.0},{n:"Applications",d:"Your apps, by size and last use. Uninstall moves an app to the Trash with the data you pick.",c:[{n:"Xcode.app",k:"a",s:12.38},{n:"Microsoft Excel.app",k:"a",s:2.41},{n:"Blender.app",k:"a",s:1.94},{n:"Google Chrome.app",k:"a",s:1.62},{n:"Claude.app",k:"a",s:0.58},{n:"WhatsApp.app",k:"a",s:0.47},{n:"Utilities",d:"Apps that come with macOS. Never touched.",s:0.4},{n:"ChatGPT.app",k:"a",s:0.32},{n:"Raycast.app",k:"a",s:0.28},{n:"Speedtest.app",k:"a",s:0.03},{n:"Amphetamine.app",k:"a",s:0.01},{n:"TestFlight.app",k:"a",s:0.01}]},{n:"Library (all users)",d:"Shared by every user of the Mac. Roomier shows it but stays out.",c:[{n:"Audio",d:"Shared by every user of the Mac. Roomier stays out.",s:3.1},{n:"Developer",d:"Shared by every user of the Mac. Roomier stays out.",s:2.4},{n:"Application Support",d:"Shared by every user of the Mac. Roomier stays out.",s:1.9},{n:"8,000 smaller files",k:"m",s:1.2},{n:"Caches",d:"Shared by every user of the Mac. Roomier stays out.",s:0.6}]},{n:"Homebrew",d:"Homebrew's packages. Old versions go with brew cleanup.",c:[{n:"Cellar",d:"Installed packages. Old versions go with brew cleanup.",s:4.3},{n:"12,000 smaller files",k:"m",s:0.9},{n:"Caskroom",d:"Installers of apps that Homebrew installed.",s:0.6}]},{n:"Temporary files",d:"macOS's temporary folder. macOS clears it by itself.",s:1.4}],d:"Everything on this Mac's main disk."};
  const sum = n => n.c ? (n.s = n.c.reduce((a, x) => a + sum(x), 0)) : n.s;
  sum(tree);
  (function link(n, p) { n.p = p; (n.c || []).forEach(x => link(x, n)); })(tree, null);

  // The app's colours: folders take the next colour by size order, apps are green, packages orange,
  // files by kind, macOS and system data dark grey, smaller files light grey.
  const folderColours = ['#3d78f5', '#5c57db', '#219ecc', '#8c5cd9', '#298c9e', '#4d6bbf'];
  const kindColours = { a: '#33ad61', p: '#d99e29', y: '#737373', m: '#9e9e9e' };
  const fileType = name => {
    const ext = (name.split('.').pop() || '').toLowerCase();
    if (['mov', 'mp4', 'm4v', 'mkv', 'avi', 'webm'].includes(ext)) return '#b84dbf';
    if (['jpg', 'jpeg', 'png', 'heic', 'tif', 'tiff', 'raw', 'dng', 'psd', 'gif', 'webp'].includes(ext)) return '#26a8a8';
    if (['mp3', 'wav', 'aiff', 'flac', 'm4a', 'aac'].includes(ext)) return '#e6598c';
    if (['zip', 'dmg', 'pkg', 'iso', 'xip', 'tar', 'gz', '7z', 'rar'].includes(ext)) return '#ed8033';
    return '#808c9e';
  };
  const colour = (n, index) => n.k === 'v' ? fileType(n.n) : kindColours[n.k] || folderColours[index % folderColours.length];
  const kindText = {
    m: 'Files under 1 MB in this folder, added together.',
    y: 'macOS itself, swap, local snapshots and files only macOS can read.',
    a: 'An app. Uninstall it from the Apps list, with the data you pick.'
  };

  // Sizes the way the app writes them: 431.21 GB, 39.9 GB, 726 MB.
  const gb = v => v >= 1 ? +v.toFixed(2) + ' GB' : v >= 0.001 ? +(v * 1000).toFixed(v >= 0.01 ? 0 : 1) + ' MB' : Math.max(1, Math.round(v * 1e6)) + ' KB';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Squarified treemap (Bruls, Huizing, van Wijk): rows of blocks as close to square as possible.
  function squarify(items, x, y, w, h) {
    const out = [], rest = items.filter(i => i.s > 0).sort((a, b) => b.s - a.s);
    const total = rest.reduce((a, i) => a + i.s, 0);
    if (!total || w <= 0 || h <= 0) return out;
    const k = (w * h) / total;
    const worst = (row, side) => {
      const areas = row.map(i => i.s * k), s = areas.reduce((a, b) => a + b, 0);
      return Math.max((side * side * Math.max(...areas)) / (s * s), (s * s) / (side * side * Math.min(...areas)));
    };
    let row = [];
    const place = () => {
      const s = row.reduce((a, i) => a + i.s * k, 0);
      if (w >= h) {
        const cw = s / h; let cy = y;
        for (const i of row) { const ih = (i.s * k) / cw; out.push({ i, x, y: cy, w: cw, h: ih }); cy += ih; }
        x += cw; w -= cw;
      } else {
        const rh = s / w; let cx = x;
        for (const i of row) { const iw = (i.s * k) / rh; out.push({ i, x: cx, y, w: iw, h: rh }); cx += iw; }
        y += rh; h -= rh;
      }
      row = [];
    };
    while (rest.length) {
      const side = Math.min(w, h), next = rest[0];
      if (!row.length || worst(row, side) >= worst([...row, next], side)) { row.push(next); rest.shift(); }
      else place();
    }
    if (row.length) place();
    return out;
  }

  const map = document.getElementById('minimap');
  const info = document.getElementById('mapinfo');
  const crumbs = document.getElementById('crumbs');
  const total = document.getElementById('maptotal');
  // Opens in the home folder, like the picture of the app's map.
  let here = tree.c.find(n => n.n.startsWith('Home')) || tree, nodes = [];
  const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DISK = 494.384795648;   // the made-up Mac's disk, as the Overview shows it (494.38 GB)

  function describe(n) {
    const where = [];
    for (let p = n.p; p && p !== tree; p = p.p) where.unshift(p.n);
    const path = where.length ? esc(where.join(' › ')) + ' › ' : '';
    const text = n.d || kindText[n.k] || '';
    info.innerHTML = `${path}<b>${esc(n.n)}</b> · ${gb(n.s)}. ${esc(text)}${n.c ? ' Click to look inside.' : ''}`;
  }

  function block(n, r, i) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'blk' + (n.c ? '' : ' leaf');
    const c = colour(n, i);
    b.style.backgroundColor = c;
    b.style.backgroundImage = `linear-gradient(color-mix(in srgb, ${c} 76%, #fff), ${c})`;
    const g = 1.5;
    Object.assign(b.style, { left: r.x + g + 'px', top: r.y + g + 'px', width: Math.max(0, r.w - 2 * g) + 'px', height: Math.max(0, r.h - 2 * g) + 'px' });
    if (motion) b.style.transitionDelay = Math.min(i * 40, 800) + 'ms';
    if (r.w > 64 && r.h > 32) b.innerHTML = `<span>${esc(n.n)}</span><small>${gb(n.s)}</small>`; else b.classList.add('tiny');
    b.setAttribute('aria-label', `${n.n}, ${gb(n.s)}${n.c ? ', folder' : ''}`);
    b.addEventListener('mouseenter', () => describe(n));
    b.addEventListener('focus', () => describe(n));
    b.addEventListener('click', e => {
      e.stopPropagation();
      if (n.c) { here = n; draw(true); }
      describe(n);
    });
    map.appendChild(b);
    nodes.push(b);
  }

  function draw(animate) {
    const W = map.clientWidth, H = map.clientHeight;
    if (!W || !H) return;
    nodes.forEach(b => b.remove());
    nodes = [];
    squarify(here.c, 0, 0, W, H).forEach((r, i) => block(r.i, r, i));
    // Crumbs: This Mac › Home (alex) › Library
    const path = [];
    for (let p = here; p; p = p.p) path.unshift(p);
    crumbs.innerHTML = path.map((p, j) => j === path.length - 1 ? `<b>${esc(p.n)}</b>` : `<button type="button" data-j="${j}">${esc(p.n)}</button><span>›</span>`).join('');
    crumbs.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => { here = path[+btn.dataset.j]; draw(true); describe(here); }));
    total.textContent = here === tree ? `${gb(tree.s)} used · ${gb(DISK - tree.s)} free` : gb(here.s);
    if (animate && motion) {
      map.classList.add('pre');
      void map.offsetWidth;
      requestAnimationFrame(() => map.classList.remove('pre'));
    }
  }

  if (map) {
    let shown = false;
    const reveal = () => { if (!shown) { shown = true; draw(true); } };
    const sizer = new ResizeObserver(() => { if (shown) draw(false); });
    sizer.observe(map);
    if (motion && 'IntersectionObserver' in window) {
      map.classList.add('pre');
      const seen = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { seen.disconnect(); reveal(); } }, { threshold: 0.25 });
      seen.observe(map);
    } else reveal();
  }

  // ---------- Top bar shadow once the page scrolls ----------
  const bar = document.getElementById('topbar');
  const onScroll = () => bar && bar.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Picture rail ----------
  const rail = document.getElementById('rail');
  if (rail) {
    const step = dir => {
      const fig = rail.querySelector('figure');
      const w = fig ? fig.getBoundingClientRect().width + 22 : rail.clientWidth * 0.8;
      rail.scrollBy({ left: dir * w, behavior: motion ? 'smooth' : 'auto' });
    };
    document.getElementById('prev').addEventListener('click', () => step(-1));
    document.getElementById('next').addEventListener('click', () => step(1));
    rail.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
  }

  // ---------- Copy the Terminal line ----------
  const copy = document.getElementById('copy');
  if (copy) copy.addEventListener('click', async () => {
    const text = document.getElementById('cmd').textContent;
    try { await navigator.clipboard.writeText(text); copy.textContent = 'Copied'; }
    catch { copy.textContent = 'Select and copy'; }
    setTimeout(() => { copy.textContent = 'Copy'; }, 2000);
  });

  // ---------- Dark pictures follow a theme set on the page, not only the system's ----------
  // The CSS honours data-theme="dark" or "light" on <html>; <picture> sources only see the system setting.
  const darkSources = [...document.querySelectorAll('source[media="(prefers-color-scheme: dark)"]')];
  const followTheme = () => {
    const theme = document.documentElement.dataset.theme;
    const media = theme === 'dark' ? 'all' : theme === 'light' ? 'not all' : '(prefers-color-scheme: dark)';
    darkSources.forEach(s => { if (s.media !== media) s.media = media; });
  };
  const themeWatch = new MutationObserver(followTheme);
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  followTheme();
}
