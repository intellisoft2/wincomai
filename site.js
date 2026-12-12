/* WincomAI Datacenter — v3.0 renderer + interactions.
 * One file powers both deployments:
 *   - Apps Script web app  (WINCOM_ENV.mode === 'gas')    → client-side router, google.script.run backend
 *   - GitHub Pages         (WINCOM_ENV.mode === 'static') → pre-rendered pages, fetch() to Apps Script endpoint
 * Render functions are pure string builders so the Node build can pre-render static HTML.
 */
(function (root) {
  'use strict';
  var PAGES = root.WINCOM_PAGES || (typeof require === 'function' ? require('./data.js') : []);
  var BY_SLUG = {};
  PAGES.forEach(function (p) { BY_SLUG[p.slug] = p; });

  var SITE = {
    name: 'WincomAI Datacenter',
    domain: 'https://wincom.intellisoft-tech.com',
    phone: '+1 (888) 487-7801',
    tel: '+18884877801',
    email: 'wincom@intellisoft-tech.com',
    linkedin: 'https://www.linkedin.com/company/wincom-datacenter/',
    founded: 1998,
    version: '4.53.0',
    build: '2026-12-11'
  };

  var GROUPS = {
    infrastructure: { label: 'Infrastructure', no: '01' },
    solutions: { label: 'Solutions', no: '02' },
    about: { label: 'Regions', no: '05' }, products: {label:'Accelerator catalog',no:'06'}
  };

  var LAYERS = [
    { n: '05', t: 'AI applications', s: 'Training · Inference · Analytics', d: 'Where business value is realized: model development, retrieval-augmented generation, inference services and analytics pipelines sized against real workloads.', pts: ['Workload profiling and sizing inputs', 'Model serving and evaluation planning', 'Pilot-to-production roadmaps'] },
    { n: '04', t: 'Compute orchestration', s: 'Scheduling · Monitoring · Resources', d: 'The control plane that turns hardware into a shared, governed service — queues, quotas, isolation and observability.', pts: ['Job scheduling and fair-share policy', 'Tenant isolation and usage metering', 'Telemetry, alerting and capacity reporting'] },
    { n: '03', t: 'Accelerated compute', s: 'GPU clusters · CPU · Storage', d: 'Balanced node design: accelerator choice, host CPU, memory and storage throughput matched to training and inference profiles.', pts: ['Accelerator selection by precision and memory', 'Node and cluster topology', 'Parallel and object storage throughput'] },
    { n: '02', t: 'Network fabric', s: 'High-bandwidth · Segmentation', d: 'Low-latency interconnects for multi-GPU communication, plus segmented management and tenant networks.', pts: ['East-west fabric for collective operations', 'Segmentation and management-plane protection', 'Carrier and fiber connectivity planning'] },
    { n: '01', t: 'Physical infrastructure', s: 'Power · Cooling · Facilities', d: 'The foundation: utility capacity, electrical distribution, thermal design and facility resilience for high-density racks.', pts: ['Utility, UPS and backup power architecture', 'Air, rear-door and direct-to-chip liquid cooling', 'Commissioning and operational handover'] }
  ];

  var STEPS = [
    { t: 'Discover', d: 'Define workloads, constraints, timelines and success criteria with your stakeholders.' },
    { t: 'Design', d: 'Evaluate architecture, facility and deployment options against those requirements.' },
    { t: 'Validate', d: 'Review feasibility, benchmarks, risks and acceptance criteria before commitment.' },
    { t: 'Scale', d: 'Plan phased deployment, procurement dependencies and operational readiness.' }
  ];

  var WORKLOADS = ['AI TRAINING', 'LLM INFERENCE', 'GPU COMPUTING', 'HPC SIMULATION', 'DATA ANALYTICS', 'RAG PIPELINES', 'SOVEREIGN AI', 'LIQUID COOLING'];

  /* ---------------- Icons (24×24 stroke) ---------------- */
  var I = {
    'data-center-development': '<path d="M3 21h18M6 21V9l6-4 6 4v12"/><path d="M10 21v-5h4v5M9 11h.01M15 11h.01M12 3v2"/>',
    'equipment-procurement': '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    'operations-maintenance': '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    'gpu-technology-center': '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 4v16M15 4v16M4 9h16M4 15h16"/>',
    'gpu-accelerated-computing': '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    'data-center-engineering': '<rect x="3" y="3" width="18" height="6" rx="1.5"/><rect x="3" y="15" width="18" height="6" rx="1.5"/><path d="M7 6h.01M7 18h.01M11 6h6M11 18h6M12 9v6"/>',
    'high-performance-computing': '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    'energy-cooling': '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    'secure-infrastructure': '<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>',
    'scalable-capacity': '<rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><path d="M13 13h8v8h-8zM3 3h8v8"/>',
    'enterprise-ai': '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="3.5"/>',
    'ai-cloud-gpu-services': '<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18z"/><path d="M10 14h4"/>',
    'sovereign-ai': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    'research-hpc': '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
    'hyperscale-development': '<path d="M12 2 2 7l10 5 10-5z"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/>',
    'public-sector': '<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M2 10l10-6 10 6z"/>',
    'fairfax-virginia': '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    'dubai-uae': '<path d="M12 2v20M8 22h8M12 6l3 4h-6zM10 10h4l1 12H9z"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
    pin: '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    snow: '<path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1 19.1 4.9"/>'
  };
  function icon(name, cls) {
    return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[name] || I.arrow) + '</svg>';
  }
  var LOGO = '<svg aria-hidden="true" viewBox="0 0 100 100"><path d="M50 4 L92 28 V72 L50 96 L8 72 V28 Z" fill="#252b32" stroke="#b9f43d" stroke-width="2.5"/><path d="M21 29 L34 72 L50 44 L66 72 L79 29" fill="none" stroke="#b9f43d" stroke-width="8" stroke-linejoin="bevel"/><path d="M35 23 H65 M50 12 V23 M50 76 V87" stroke="#71d9ff" stroke-width="3"/><circle cx="50" cy="12" r="3" fill="#71d9ff"/></svg>';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function env() { return root.WINCOM_ENV || { mode: 'static' }; }
  function isGas() { return env().mode === 'gas'; }

  /* Link builder: {page:'home'|slug, section, interest} → href for the active deployment. */
  function href(o) {
    o = o || {};
    var page = o.page || 'home';
    if (isGas()) {
      var h = '#/' + (page === 'home' ? 'home' : page);
      if (o.section) h += '/' + o.section;
      if (o.interest) h += '?interest=' + encodeURIComponent(o.interest);
      return h;
    }
    if (page !== 'home') return page + '.html';
    return 'index.html' + (o.interest ? '?interest=' + encodeURIComponent(o.interest) : '') + (o.section ? '#' + o.section : '');
  }
  function ext(url, label, cls, inner) {
    return '<a class="' + (cls || '') + '" href="' + esc(url) + '" target="_blank" rel="noopener">' + (inner || esc(label)) + '</a>';
  }
  function telLink(cls, inner) {
    return '<a class="' + (cls || '') + '" href="tel:' + SITE.tel + '"' + (isGas() ? ' target="_top"' : '') + '>' + inner + '</a>';
  }

  function emailLink(cls, inner) {
    return '<a class="' + (cls || '') + '" href="mailto:' + esc(SITE.email) + '">' + (inner || esc(SITE.email)) + '</a>';
  }
  function inquiryFallback(d) {
    return '<p>' + emailLink('btn-ghost', 'Email WincomAI') + '</p><textarea readonly aria-label="Prepared inquiry">' + esc(draft(d)) + '</textarea>';
  }

  /* ---------------- Shared chrome ---------------- */
  function header() {
    var items = [['infrastructure', 'Infrastructure'], ['solutions', 'Solutions'], ['technology', 'Technology'], ['prototypes', 'Prototypes'], ['delivery', 'Delivery'], ['resources', 'Resources']];
    return '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="site-header" id="top"><div class="wrap">' +
      '<a class="brand" href="' + href({ page: 'home' }) + '" aria-label="WincomAI Datacenter home">' + LOGO + '<span>WINCOM<b>AI</b><small>DATACENTER</small><span class="brand-endorsement">An Intellisoft Technologies company</span></span></a>' +
      '<button class="menu-btn" id="menuBtn" aria-controls="nav" aria-expanded="false" aria-label="Open menu"><span></span><span></span><span></span></button>' +
      '<nav class="nav" id="nav" aria-label="Primary">' +
      items.map(function (it) { return '<a data-sec="' + it[0] + '" href="' + href({ page: it[0] }) + '">' + it[1] + '</a>'; }).join('') +
      '<a data-sec="gpu" href="' + href({page:'gpu-technology-center'}) + '">GPU Center</a>' + '<a data-sec="about" href="'+href({page:'about'})+'">About</a>' + '<a class="btn" href="' + href({ section: 'contact' }) + '">Let’s connect ' + icon('arrow') + '</a>' +
      '</nav></div><div class="progress" id="progress"></div></header>';
  }

  function footer() {
    function list(group) {
      return PAGES.filter(function (p) { return p.group === group; }).map(function (p) {
        return '<li><a href="' + href({ page: p.slug }) + '">' + esc(p.short || p.title) + '</a></li>';
      }).join('');
    }
    return '<footer class="site-footer"><div class="wrap"><div class="foot-grid">' +
      '<div><a class="brand" href="' + href({ page: 'home' }) + '">' + LOGO.replace(/\blg\b/g, 'lg-footer') + '<span>WINCOM<b>AI</b><small>DATACENTER</small><span class="brand-endorsement">An Intellisoft Technologies company</span></span></a>' +
      '<p>Engineering the foundation of artificial intelligence — from silicon to facility.</p>' +
      '<div class="tags">' + telLink('tag', esc(SITE.phone)) + emailLink('tag') + ext(SITE.linkedin, 'LinkedIn', 'tag') + '</div></div>' +
      '<div><h4>Infrastructure</h4><ul>' + list('infrastructure') + '</ul></div>' +
      '<div><h4>Solutions</h4><ul>' + list('solutions') + '</ul></div>' +
      '<div><h4>Company</h4><ul><li><a href="' + href({ page: 'prototypes' }) + '">Data center prototypes</a></li>' + list('about') +
      '<li><a href="'+(isGas()?SITE.domain+'/':'')+'capabilities.txt" download>Corporate capabilities brief</a></li><li><a href="'+(isGas()?SITE.domain+'/':'')+'capabilities.pdf">Corporate capabilities PDF</a></li><li><a href="' + href({ page: 'delivery' }) + '">Delivery capabilities</a></li><li><a href="' + href({ section: 'planner' }) + '">Capacity planner</a></li>' +
      '<li><a href="' + href({ section: 'contact' }) + '">Contact</a></li></ul></div>' +
      '</div><div class="foot-bottom"><span class="micro foot-legal"><span>© <span data-year>2026</span> WincomAI Datacenter. All rights reserved.</span><span class="build-stamp">Build v' + esc(SITE.version) + ' · ' + esc(SITE.build) + '</span></span>' +
      '<span class="micro">NVIDIA is a trademark of its respective owner; no affiliation is implied. Technical content is planning guidance, not confirmed deployed capacity.</span></div></div></footer>' +
      '<a class="to-top" id="toTop" href="#top" aria-label="Back to top">' + icon('up') + '</a>';
  }

  function sectionHead(no, label, title, intro) {
    return '<div class="sec-head reveal"><div><span class="eyebrow">' + no + ' / ' + label + '</span><h2>' + title + '</h2></div>' + (intro ? '<p>' + intro + '</p>' : '') + '</div>';
  }

  // Original inline vector artwork: self-contained in both hosting targets.
  function artwork(p, compact) {
    var n = p.n || 0, colors = ['#b9f43d','#b7c0cd','#c3cbd6','#f4ba75'], c = colors[n % 4], shapes = '', i, j;
    var labels = ['AI infrastructure','Accelerator fabric','Facility systems','Parallel compute','Thermal loop','Security zones','Modular capacity','Enterprise AI','Private cloud','Data sovereignty','Research compute','Campus development','Mission systems','North America','Middle East'];
    if ([0,2,6,11].indexOf(n) >= 0) {
      for(i=0;i<5;i++){var x=105+i*87,y=78+i*9; shapes+='<g transform="translate('+x+' '+y+')"><path d="M0 0 L18 -13 H79 L62 0 V184 L79 171 V-13" fill="#313842" stroke="'+c+'" stroke-opacity=".55"/><rect width="62" height="184" rx="4" fill="#1e2228" stroke="'+c+'" stroke-opacity=".7"/>'; for(j=0;j<9;j++)shapes+='<rect x="7" y="'+(10+j*18)+'" width="48" height="12" rx="2" fill="#3d4653"/><circle cx="13" cy="'+(16+j*18)+'" r="2" fill="'+c+'"/><path d="M22 '+(16+j*18)+'h25" stroke="#7195a5"/>';shapes+='</g>';}
    } else if(n===13 || n===14){
      for(i=0;i<12;i++){var h=40+((i*43+n*17)%130);shapes+='<path d="M'+(60+i*43)+' 265 v-'+h+' h32 v'+h+'" fill="#313842" stroke="'+c+'" stroke-opacity=".6"/>';for(j=0;j<h/14-1;j++)shapes+='<path d="M'+(67+i*43)+' '+(254-j*14)+'h18" stroke="'+c+'" opacity=".45"/>';}
      shapes+='<circle cx="320" cy="90" r="48" fill="none" stroke="'+c+'" stroke-dasharray="4 8"/><path d="M320 62c-20 0-30 20-20 35l20 30 20-30c10-15 0-35-20-35z" fill="'+c+'"/><circle cx="320" cy="83" r="8" fill="#1a1d22"/>';
    } else if(n===4){
      for(i=0;i<4;i++)shapes+='<rect x="'+(95+i*115)+'" y="95" width="90" height="145" rx="12" fill="#292f38" stroke="'+c+'"/><path d="M'+(140+i*115)+' 95 V65 H320 V38 M'+(140+i*115)+' 240 V270 H320 V300" fill="none" stroke="'+c+'" stroke-width="4"/><circle cx="'+(140+i*115)+'" cy="168" r="25" fill="none" stroke="'+c+'" stroke-width="5"/>';
    } else {
      for(i=0;i<8;i++){var a=i*Math.PI/4,x=320+205*Math.cos(a),y=160+104*Math.sin(a);shapes+='<path d="M320 160 L'+x+' '+y+'" stroke="'+c+'" stroke-opacity=".55" stroke-dasharray="5 5"/><rect x="'+(x-29)+'" y="'+(y-22)+'" width="58" height="44" rx="8" fill="#2e343e" stroke="'+c+'"/><circle cx="'+x+'" cy="'+y+'" r="5" fill="'+c+'"/>';}
      shapes+='<rect x="250" y="90" width="140" height="140" rx="22" fill="#22272f" stroke="'+c+'" stroke-width="2"/><g transform="translate(282 122) scale(3.15)" color="'+c+'">'+icon(p.slug || 'gpu-accelerated-computing').replace('<svg','<svg width="24" height="24"')+'</g>';
    }
    return '<svg class="infra-art" viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Engineering '+esc(labels[n] || p.title || 'GPU technology')+' illustration"><rect width="640" height="340" rx="14" fill="#1c2026"/><path d="M0 290H640 M0 310H640 M0 330H640" stroke="#3c4451"/><ellipse cx="320" cy="170" rx="280" ry="138" fill="none" stroke="'+c+'" stroke-opacity=".18"/>'+shapes+'<text x="24" y="28" fill="'+c+'" font-size="12" letter-spacing="2" font-family="monospace">WINCOMAI / '+esc((labels[n] || p.title || 'GPU technology').toUpperCase())+'</text><text x="616" y="326" text-anchor="end" font-size="10" font-family="sans-serif" fill="#ffffff66">© 2026 WincomAI Datacenter. All rights reserved.</text></svg>';
  }

  var gridPhotos = {};
  function capCard(p, i, feature) {
    // Each grid starts at index 0: number cards 01, 02, 03… and never show the same photo twice in one grid.
    if (i === 0) gridPhotos = {};
    var ph = pagePhoto(p.slug);
    if (ph && gridPhotos[ph]) ph = undefined; else if (ph) gridPhotos[ph] = 1;
    return '<a class="card reveal' + (feature ? ' feature' : '') + '" data-tone="' + tone(p.slug) + '" style="--rd:' + (i * 0.06).toFixed(2) + 's" href="' + href({ page: p.slug }) + '">' +
      '<div class="top"><span class="icon">' + icon(p.slug) + '</span><span class="num">' + (i < 9 ? '0' : '') + (i + 1) + '</span></div>' +
      '<div class="card-art' + (ph ? ' card-photo' : '') + '">' + (ph ? projectPhoto(ph) : artwork(p, true)) + '</div><h3>' + esc(p.title) + '</h3><p>' + esc(p.summary) + '</p>' +
      '<span class="more">Explore ' + icon('right') + '</span></a>';
  }

  /* ---------------- Home ---------------- */
  function deliveryDetail(p) { var d=p.delivery; return '<section class="sec delivery-detail"><div class="wrap"><span class="eyebrow">Project delivery scope</span><h2>'+esc(d.title)+'</h2><div class="grid g2"><div class="card"><h3>Scope of services</h3><p>'+esc(d.scope)+'</p></div><div class="card"><h3>Delivery evidence</h3><p>'+esc(d.evidence)+'</p></div></div><p class="micro">Services and delivery responsibilities are agreed for each engagement.</p></div></section>'; }
  /* ---- Photos ----------------------------------------------------------------------------
   * cooling / facility / construction: user-supplied photos in visuals/.
   * px-*: stock photos listed in src/photos.json (sources: PHOTO-SOURCES.md). GitHub Pages serves the copies deploy.sh
   * cached into photos/; the Apps Script site serves the copies cachePhotos() stored on Google Drive
   * (WINCOM_ENV.photos), falling back to the public website copy. Missing photos fall back to artwork. */
  var PHOTOS_BUILT = root.WINCOM_PHOTOS_BUILT || ["px-racks-cables","px-corridor","px-racks-hall","px-patch-panel","px-fiber-panel","px-fiber-switch","px-substation","px-transformers","px-dubai-skyline","px-dubai-desert","px-capitol","px-capitol-panorama","px-circuit","px-solar","px-wind-solar","px-construction-site","px-pipes"];
  var PHOTO_META = root.WINCOM_PHOTO_META || {"px-racks-cables":{"alt":"Data center server room with network racks and cabling","caption":"Server racks and structured cabling"},"px-corridor":{"alt":"Data center corridor lined with server racks","caption":"Data center aisle with server racks"},"px-racks-hall":{"alt":"Data center hall with multiple rows of server racks","caption":"Rows of compute racks in a data hall"},"px-patch-panel":{"alt":"Network cables plugged into a patch panel","caption":"Network patch panel and cabling"},"px-fiber-panel":{"alt":"Fiber optic cables organized in a data center patch panel","caption":"Fiber optic patching"},"px-fiber-switch":{"alt":"Optical fiber cables connected to switch ports in a server room","caption":"Optical fiber connections at a network switch"},"px-substation":{"alt":"High-voltage electrical substation with steel structures and power lines","caption":"High-voltage utility substation"},"px-transformers":{"alt":"Electrical transformers at an outdoor power station","caption":"Power transformers at a utility station"},"px-dubai-skyline":{"alt":"Dubai skyline with the Burj Khalifa under a clear blue sky","caption":"Dubai, United Arab Emirates"},"px-dubai-desert":{"alt":"Dubai skyline seen across the desert","caption":"Dubai skyline from the desert"},"px-capitol":{"alt":"United States Capitol building in Washington, D.C.","caption":"United States Capitol, Washington, D.C."},"px-capitol-panorama":{"alt":"Panoramic view of the United States Capitol in Washington, D.C.","caption":"Washington, D.C."},"px-circuit":{"alt":"Close-up of microchips and components on a circuit board","caption":"Server-grade silicon and circuitry"},"px-solar":{"alt":"Aerial view of a large solar farm","caption":"Utility-scale solar generation"},"px-wind-solar":{"alt":"Renewable energy site with wind turbines and solar panels","caption":"Wind and solar renewable energy"},"px-construction-site":{"alt":"Aerial view of a steel-frame construction site with machinery","caption":"Steel-frame construction"},"px-pipes":{"alt":"Industrial pipe and valve system in a mechanical room","caption":"Mechanical pipework and valves"}};
  var SITE_PHOTOS = {'gd-arch':['Team reviewing an AI factory reference architecture wall',1500,1000,'AI factory architecture'],'gd-platforms':['Aisle of DGX, HGX, NVL72 and AMD Instinct rack platforms',1500,1000,'Server and rack platforms'],'gd-workload':['Engineer monitoring training loss, KV cache and inference latency',1500,1000,'Workload engineering'],'gd-network':['NVSwitch and InfiniBand switches with labeled fabric cabling',1500,1000,'Networking'],'gd-storage':['NVMe and parallel file system storage racks',1500,1000,'Storage'],'gd-power':['Coolant distribution unit beside a direct-to-chip liquid-cooled rack',1500,1000,'Power and cooling'],'gd-software':['Developer workstation with PyTorch, JAX, ROCm, vLLM and Kubernetes',1500,1000,'Software ecosystem'],'gd-bench':['Operations team reviewing benchmark and acceptance dashboards',1500,1000,'Benchmarking and acceptance'],'gd-procure':['Procurement desk with OEM configurations, quotations and purchase orders',1500,1000,'Procurement'],'gd-economics':['Team reviewing campus deployment economics and TCO',1500,1000,'Deployment economics'],'acc-mi210':['AMD Instinct MI210 PCIe card on a workbench',1500,1000,'AMD MI210'],'acc-mi250x':['AMD Instinct MI250X OAM module',1500,1000,'AMD MI250X'],'acc-mi300x':['AMD Instinct MI300X OAM module',1500,1000,'AMD MI300X'],'acc-mi325x':['AMD Instinct MI325X OAM module',1500,1000,'AMD MI325X'],'acc-mi350x':['AMD Instinct MI350X OAM module',1500,1000,'AMD MI350X'],'acc-mi355x':['AMD Instinct MI355X OAM module beside a UBB baseboard',1500,1000,'AMD MI355X'],'acc-mi455x':['Rack-scale system built on AMD Instinct MI455X nodes',1500,1000,'AMD MI455X'],'acc-rubin':['NVIDIA Rubin NVL72 rack-scale system with liquid cooling',1500,1000,'NVIDIA Rubin'],'acc-a100-40':['NVIDIA A100 40GB SXM4 module on a test bench',1500,1000,'NVIDIA A100 40GB'],'acc-a100-80':['NVIDIA A100 80GB SXM4 module on a test bench',1500,1000,'NVIDIA A100 80GB'],'acc-h100sxm':['NVIDIA H100 SXM module with HBM3 stacks',1500,1000,'NVIDIA H100 SXM'],'acc-h100pcie':['NVIDIA H100 PCIe card on an ESD mat',1500,1000,'NVIDIA H100 PCIe'],'acc-h200sxm':['NVIDIA H200 SXM module during an inference test',1500,1000,'NVIDIA H200 SXM'],'acc-h200nvl':['NVIDIA H200 NVL PCIe card with spec sheet',1500,1000,'NVIDIA H200 NVL'],'acc-b200':['NVIDIA B200 Blackwell SXM module',1500,1000,'NVIDIA B200'],'acc-b300':['NVIDIA B300 Blackwell Ultra SXM module',1500,1000,'NVIDIA B300'],'acc-l40s':['NVIDIA L40S PCIe card on a workbench',1500,1000,'NVIDIA L40S'],'acc-l4':['NVIDIA L4 low-profile accelerator with spec card',1500,1000,'NVIDIA L4'],'ws-catalog':['NVIDIA and AMD accelerators compared side by side on a catalog bench',1500,1000,'Accelerator catalog'],'ws-config':['Engineer sizing a GPU cluster in a configurator',1500,1000,'Cluster configurator'],'ws-guidance':['Engineering team reviewing cooling, network and acceptance plans',1500,1000,'Engineering guidance'],'ws-design':['AI factory team planning fabric rails and rack arrangements',1500,1000,'AI factory design'],'ws-twin':['Engineer arranging racks in a digital twin with power and cooling economics',1500,1000,'Digital twin'],'ws-campus':['Campus site model with data halls, UPS plants and substation',1500,1000,'Campus designer'],'ws-procure':['Procurement desk with equipment schedule board and supplier quotations',1500,1000,'Procurement studio'],gpuprocure:['Procurement team comparing GPU server quotations',1500,1000,'GPU procurement'],gpucampus:['Aerial view of a multi-hall data center campus',1500,1000,'Hyperscale GPU campus'],gputwin:['Engineer reviewing a data hall digital twin and thermal map',1500,1000,'Digital twin and thermal modeling'],gpufactory:['AI factory hall with liquid-cooled GPU racks',1500,1000,'Liquid-cooled AI factory hall'],gpureview:['Engineering team reviewing cooling, network and acceptance plans',1500,1000,'Engineering design reviews'],gpuconfig:['Engineer configuring a GPU cluster topology and power budget',1500,1000,'Cluster configuration'],gpubench:['NVIDIA and AMD accelerators on an evaluation bench with spec sheets',1500,1000,'Accelerator evaluation'],gpumanifold:['Liquid cooling manifold connected to GPU node cold plates',1500,1000,'Direct-to-chip cooling manifolds'],'rb-visualizer':['Engineer pointing at a 3D data hall model on a facility visualizer screen',960,640,'Facility visualizer'],'rb-portfolio':['Executive presenting a data center portfolio dashboard in a boardroom',960,640,'Portfolio reporting'],'rb-diligence':['Analyst working through an investor due-diligence checklist and data room',960,640,'Investor diligence'],'rb-lifecycle':['Project lifecycle board with construction phases and milestones',960,640,'Project lifecycle'],'rb-pipeline':['Sales team updating an opportunity pipeline board and map',960,640,'Opportunity workspace'],'rb-proposal':['Proposal scope document with data hall drawings and cost plan',960,640,'Proposal studio'],'rb-advisor':['Two consultants planning workload placement on a whiteboard',960,640,'Infrastructure advisor'],'rb-projects':['Planner comparing project scenarios, timelines and budgets',960,640,'Project workspace'],'rb-knowledge':['Engineering reference books, standards binders and a floor-plan laptop on a desk',960,640,'Engineering knowledge center'],'rb-request':['GPU racks tagged available, reserved and in maintenance in a high-density aisle',960,640,'GPU capacity allocation'],'rb-architecture':['Engineer reviewing a 3D rack layout and network topology on a wide monitor',960,640,'Architecture and topology design'],'rb-site':['Surveyor with a total station beneath high-voltage transmission lines',960,640,'Site and utility survey'],'rb-tco':['Team reviewing a five-year total cost of ownership model',960,640,'Total cost of ownership review'],'rb-tour':['Facilities technician with a tablet walking past power, cooling and server zones',960,640,'Facility systems walkthrough'],'rb-compare':['Two PCIe GPU accelerators side by side on a workbench',960,640,'Accelerator comparison'],'rb-memory':['Engineer reviewing an AI model memory estimator dashboard',960,640,'AI model memory sizing'],'rb-catalog':['Two accelerator cards with a side-by-side specification sheet',960,640,'Accelerator catalog'],'rb-layout':['Overhead view of rack rows, cold aisles and cooling units in a data hall',960,640,'Rack layout from above'],'rb-renewables':['Data center beside solar arrays and wind turbines',960,640,'Renewable energy planning'],'rb-scenarios':['Aerial comparison of small, medium and large data center sites',960,640,'Capacity scenarios'],'rb-returns':['Investment team reviewing ROI, NPV and IRR charts',960,640,'Project returns review'],'rb-ownership':['Split view comparing cloud-rented and owned GPU racks',960,640,'Cloud versus ownership'],'rb-construction':['Data center under construction with cranes and steel frame',960,640,'Facility construction'],'rb-electrical':['Electrician thermal-scanning switchgear in a power room',960,640,'Electrical capacity check'],'rb-cashflow':['Analyst reviewing a discounted cash flow model on a laptop',960,640,'Investment cash flow model'],'rb-economics':['GPU hall with an occupancy and unit-economics dashboard overlay',960,640,'Hosting economics'],techhall:['AI data hall with GPU racks, network spine, storage rows, power distribution and liquid cooling',1600,1067,'Integrated AI data hall'],techcdu:['Technician checking a coolant distribution unit beside a liquid-cooled GPU rack',1000,667,'Direct-to-chip liquid cooling'],techpower:['Electrical room with UPS modules, overhead busway and power distribution units',1000,1250,'UPS and power distribution'],techstorage:['Aisle of parallel file system and object storage racks',1000,667,'Parallel and object storage'],technet:['Network racks with InfiniBand and Ethernet spine switches and structured fiber',1000,667,'Spine-leaf network fabric'],technode:['Open eight-GPU accelerated compute server on a workbench',1000,667,'Accelerated compute node'],cooling:['Aerial view of closed-loop liquid cooling equipment and pipework',1403,934,'Closed-loop liquid cooling infrastructure'],facility:['Aerial view of a data center building with rooftop mechanical equipment',2000,795,'Data center facility and rooftop mechanical systems'],construction:['Large data center campus under construction with site works and storage tanks',1236,696,'Large-scale data center campus construction'],podsite:['Illustration of two modular AI pod containers on a desert pad with dry coolers, a UPS skid, a standby generator, a transformer and solar canopies',1600,1067,'Modular AI Pod site'],thermal:['Data center engineer using a thermal imaging camera to inspect a server rack',1280,853,'Thermal imaging inspection of a server rack'],mmr:['Meet-me room with rows of fiber patch panels and labeled carrier cross-connects',1280,853,'Meet-me room with carrier fiber cross-connects'],fitout:['Data hall under fit-out with new server racks, overhead cable trays and crews installing power and cabling',1600,1067,'Data hall fit-out: racks, cable trays and power distribution'],gate:['Secured data center entrance with a guard booth, badge reader, vehicle barrier and perimeter fencing',1600,1067,'Secured campus entrance with badge check and vehicle barriers'],chillers:['Rooftop air-cooled chillers, air handling units and insulated chilled-water piping with a technician servicing equipment',1600,1067,'Rooftop chillers, air handlers and chilled-water piping'],dock:['Loading dock with a forklift moving crated GPU servers from a trailer while a technician unpacks and inspects a server',1600,1067,'Receiving and inspecting GPU servers at the loading dock'],genyard:['Fenced generator yard with five diesel gensets, fuel tanks and switchgear beside a data center building',1600,1067,'Standby generator yard with fuel storage and switchgear'],manifold:['Liquid-cooling manifold with labeled inlet and outlet quick-disconnects feeding GPU nodes in a rack',1408,939,'Rack liquid-cooling manifold and quick-disconnects'],aisleops:['Data center technician with a crash cart working in an aisle between enclosed server racks',1280,853,'Technician servicing racks in a contained data hall aisle'],dcbuilding:['Data center building at dusk with rooftop cooling, a substation, a gated entrance and staff parking',1600,1067,'Data center facility with substation and secure perimeter'],hgx:['Gloved hands holding an open 8-GPU server with copper heat sinks on each accelerator module',1408,939,'8-GPU accelerator server during assembly and inspection'],coldaisle:['Contained cold aisle between liquid-cooled GPU racks with overhead pipework and blue lighting',1280,853,'Contained cold aisle with liquid-cooled GPU racks'],upsroom:['UPS battery room with battery strings, a main distribution panel and a technician at the switchgear',1280,853,'UPS battery strings and main power distribution'],fiber:['Core network rack with fiber patch panels and switches, neatly bundled yellow and blue cabling',1280,853,'Core fiber distribution and network switching'],sxm:['Tray of GPU accelerator modules on an anti-static work surface in an inspection lab',1600,1067,'GPU accelerator modules at incoming inspection'],gpuops:['Two technicians in hard hats and safety vests checking a liquid-cooled GPU rack, one reading live node temperatures on a rugged tablet',1280,853,'Field engineers servicing a liquid-cooled GPU rack'],noc:['Network operations center with a video wall and operator desks showing power, cooling, temperature maps and network status',1600,1067,'Network operations center monitoring power, cooling and network'],cdu:['Liquid-cooling plant room with a coolant distribution unit control panel, plate heat exchanger, pumps and insulated pipework',1280,853,'Coolant distribution unit and plate heat exchanger plant'],gpuaisle:['Aisle between rows of GPU compute racks with overhead cable trays and liquid-cooling manifolds',1280,853,'GPU compute aisle with liquid-cooled racks'],aicampus:['Illustration of an aerial view of a multi-building AI campus with a utility substation, cooling towers, a building under construction and staff parking',1600,1067,'Hyperscale AI Campus'],orbconst:['Illustration of a constellation of orbital compute satellites linked by laser crosslinks above a sunrise on Earth',1600,1067,'Orbital compute constellation with optical crosslinks'],orbatlas:['Illustration of an orbital compute satellite with deployed solar arrays above a hurricane',1040,1300,'Orbital compute node over a storm system'],orbnight:['Illustration of an orbital compute satellite above city lights on the night side of Earth',1040,1300,'Orbital compute node on the night side'],orbclose:['Close-up illustration of GPU compute modules, radiator panels and a high-gain antenna on an orbital compute node',1040,1300,'GPU modules, radiators and high-gain antenna'],orbhelios:['Illustration of an orbital compute platform with wide solar wings above Earth',1600,1067,'Orbital GPU compute platform'],orbital2:['Illustration of an orbital compute satellite with solar arrays, radiator panels and an optical link terminal, lit by the sun above Earth',1040,1297,'Orbital Compute Node'],orbital3:['Illustration of the orbital compute node from a second angle, with GPU compute modules, radiator panels and communication dishes above Earth',1040,1297,'Orbital Compute Node'],aihall:['Illustration of a liquid-cooled AI factory hall aisle with rack manifolds, overhead chilled-water pipes and busways',1280,533,'AI Factory Hall'],tacticalpod:['Illustration of a tactical mobile data center container on a trailer with a satellite dish, cable connections and a field generator',1408,587,'Tactical Mobile Pod'],floatingdc:['Illustration of a floating data center barge moored at a container port with shore power connections',1600,1067,'Floating Data Center'],orbitalnode:['Illustration of an orbital compute satellite with solar arrays, radiator panels and an optical link terminal above Earth',1408,587,'Orbital Compute Node']};
  function drivePhotos() { return (isGas() && env().photos) || {}; }
  function photoAvailable(key) {
    if (!key) return false;
    if (SITE_PHOTOS[key]) return true;
    return PHOTOS_BUILT.indexOf(key) > -1 || !!drivePhotos()[key];
  }
  function photoWebPath(key) { return SITE_PHOTOS[key] ? 'visuals/' + key + '-photo.webp' : 'photos/' + key + '.jpg'; }
  function projectPhoto(key, eager) {
    var site = SITE_PHOTOS[key], m = PHOTO_META[key] || {}, drive = drivePhotos()[key];
    var web = (isGas() ? SITE.domain + '/' : '') + photoWebPath(key);
    var src = drive ? 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(drive) + '&sz=w1600' : web;
    var alt = site ? site[0] : m.alt, w = site ? site[1] : 1600, h = site ? site[2] : 1067;
    return '<img class="project-photo" src="' + esc(src) + '"' + (drive ? ' data-fallback="' + esc(web) + '" onerror="if(this.dataset.fallback){this.src=this.dataset.fallback;this.removeAttribute(\'data-fallback\')}"' : '') +
      ' alt="' + esc(alt || '') + '" width="' + w + '" height="' + h + '" loading="' + (eager ? 'eager' : 'lazy') + '"' + (eager ? ' fetchpriority="high"' : '') + ' decoding="async" referrerpolicy="no-referrer">';
  }
  function photoCaption(key) {
    if (SITE_PHOTOS[key]) return esc(SITE_PHOTOS[key][3]);
    var m = PHOTO_META[key] || {};
    return esc(m.caption || '');  // source/license kept in src/photos.json, PHOTO-SOURCES.md and the Drive file descriptions
  }
  function pagePhoto(slug) {
    var k = {'energy-cooling':'cdu','gpu-technology-center':'manifold','data-center-development':'dcbuilding','equipment-procurement':'dock','operations-maintenance':'noc','data-center-engineering':'upsroom','hyperscale-development':'genyard','scalable-capacity':'fitout','gpu-accelerated-computing':'gpuops','high-performance-computing':'coldaisle','research-hpc':'gpuaisle','secure-infrastructure':'gate','enterprise-ai':'aisleops','ai-cloud-gpu-services':'hgx','public-sector':'px-capitol','sovereign-ai':'mmr','fairfax-virginia':'px-capitol-panorama','dubai-uae':'px-dubai-skyline'}[slug];
    if (!k && /^gpu-(nvidia|amd)-/.test(slug)) { var g = GPU49.find(function (x) { return gpuSlug(x) === slug; }); k = g && ACC_PHOTO[g[0]]; }
    return photoAvailable(k) ? k : undefined;
  }
  var GALLERY_CARD = {'noc':['Operations center','operations-maintenance'],'cdu':['Coolant distribution','energy-cooling'],'gpuops':['GPU field service','gpu-accelerated-computing'],'coldaisle':['Liquid-cooled cold aisle','high-performance-computing'],'hgx':['8-GPU server assembly','ai-cloud-gpu-services'],'upsroom':['UPS and power distribution','data-center-engineering'],'dcbuilding':['Facility and substation','data-center-development'],'genyard':['Standby generation','hyperscale-development'],'manifold':['Rack cooling manifolds','gpu-technology-center'],'fitout':['Data hall fit-out','scalable-capacity'],'thermal':['Thermal inspection','energy-cooling'],'chillers':['Heat rejection plant','energy-cooling'],'gate':['Secure campus entry','secure-infrastructure'],'mmr':['Meet-me room','sovereign-ai'],'fiber':['Fiber and switching','gpu-accelerated-computing'],'dock':['Receiving and inspection','equipment-procurement'],'aisleops':['Data hall operations','enterprise-ai'],'sxm':['Accelerator inspection','gpu-technology-center']};
  function photoGallery() {
    var keys = ['noc', 'cdu', 'gpuops', 'coldaisle', 'hgx', 'upsroom', 'dcbuilding', 'genyard', 'manifold', 'fitout', 'thermal', 'chillers', 'gate', 'mmr', 'fiber', 'dock', 'aisleops', 'sxm', 'gpuaisle', 'facility', 'construction', 'cooling', 'px-racks-hall', 'px-substation', 'px-solar', 'px-pipes', 'px-construction-site', 'px-fiber-switch', 'px-wind-solar', 'px-transformers', 'px-circuit'].filter(photoAvailable);
    if (keys.length < 3) return '';
    keys = keys.slice(0, Math.min(18, keys.length - keys.length % 3));  // at most 18 (six full rows); supplied photos come first  // the wide first item fills 4 cells: a multiple of 3 always ends on a full row
    return '<section class="sec photo-gallery" id="gallery" aria-label="Infrastructure photography"><div class="wrap">' +
      '<div class="sec-head reveal"><div><span class="eyebrow">Infrastructure in focus</span><h2>Power, cooling, compute <span class="grad">and connectivity.</span></h2></div><p>Explore the physical infrastructure behind AI computing, from campus development and mechanical systems to network connectivity.</p></div>' +
      '<div class="grid g3 gallery-cards">' + keys.map(function (k, i) { var c = GALLERY_CARD[k] || [photoCaption(k), 'data-center-engineering'];
        return '<a class="card reveal gallery-card" data-tone="' + tone(c[1]) + '" style="--rd:' + ((i % 6) * 0.05).toFixed(2) + 's" href="' + href({ page: c[1] }) + '"><div class="top"><span class="icon">' + icon(c[1]) + '</span><span class="num">' + String(i + 1).padStart(2, '0') + '</span></div><div class="card-art card-photo">' + projectPhoto(k) + '</div><h3>' + esc(c[0]) + '</h3><p>' + photoCaption(k) + '.</p><span class="more">Explore ' + icon('right') + '</span></a>';
      }).join('') + '</div></div></section>';
  }
  function deliveryShowcase() {
    var stages=[['01','Site & utility development','campus','Land screening, zoning, utility capacity, fiber routes, environmental constraints and phased campus planning.','Site feasibility, utility requirements and development schedule.','data-center-development'],['02','Facility design & construction','hall','Civil, structural, electrical and mechanical coordination; equipment packages, construction sequencing and quality oversight.','Basis of design, procurement scope and commissioning plan.','data-center-engineering'],['03','Power & thermal systems','cooling','Electrical distribution, UPS and backup power requirements; direct-to-chip liquid cooling, heat rejection and monitoring.','Power schedules, cooling requirements and integrated test criteria.','energy-cooling'],['04','GPU infrastructure integration','compute','Accelerator selection, rack integration, high-speed network fabric, storage, orchestration and workload validation.','Cluster architecture, equipment specifications and acceptance benchmarks.','gpu-accelerated-computing']];
    return '<section class="sec delivery-showcase" id="showcase"><div class="wrap">'+sectionHead('01','Project delivery','From site selection to <span class="grad">operational readiness.</span>','A coordinated delivery framework for AI data center developments, from initial feasibility through facility and compute integration.')+'<div class="delivery-grid">'+stages.map(function(x){return  '<article class="delivery-card"><figure>'+ (x[2]==='compute'?(photoAvailable('px-racks-hall')?projectPhoto('px-racks-hall')+'<figcaption>'+photoCaption('px-racks-hall')+'</figcaption>':'<img src="'+(isGas()?SITE.domain+'/':'')+'visuals/compute.svg" alt="GPU integration engineering illustration" width="1200" height="680" loading="lazy"><figcaption>Engineering illustration</figcaption>'):projectPhoto({campus:'construction',hall:'facility',cooling:'cooling'}[x[2]])+'<figcaption>'+photoCaption({campus:'construction',hall:'facility',cooling:'cooling'}[x[2]])+'</figcaption>')+'</figure><div class="delivery-copy"><span class="eyebrow">'+x[0]+' / DELIVERY WORKSTREAM</span><h3>'+esc(x[1])+'</h3><p>'+esc(x[3])+'</p><p class="delivery-evidence"><strong>Delivery outputs</strong><br>'+esc(x[4])+'</p><a class="more" href="'+href({page:x[5]})+'">Explore services '+icon('right')+'</a></div></article>';}).join('')+'</div><div class="service-links">'+['data-center-development','equipment-procurement','operations-maintenance'].map(function(k){var p=BY_SLUG[k];return '<a class="card" href="'+href({page:k})+'"><h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p><span class="more">Explore services →</span></a>';}).join('')+'</div><div class="delivery-note"><h3>Commissioning & operational handover</h3><p>Define equipment inspections, integrated systems testing, workload acceptance, as-built documentation, training and operational readiness before handover. Construction and regulated engineering services are subject to agreed scope and qualified delivery partners.</p><a class="btn" href="'+href({section:'contact',interest:'hyperscale-development'})+'">Discuss a development project '+icon('arrow')+'</a></div><p class="micro">Project delivery responsibilities are established in the agreed scope of work.</p></div></section>';
  }
  function homeSections() {
    var infra = PAGES.filter(function (p) { return p.group === 'infrastructure'; });
    var sol = PAGES.filter(function (p) { return p.group === 'solutions'; });
    var regions = PAGES.filter(function (p) { return p.group === 'about'; });
    var slots = '';
    for (var r = 0; r < 6; r++) {
      var s = '';
      for (var j = 0; j < 12; j++) s += '<div class="slot' + ((r * 7 + j * 3) % 11 === 0 ? ' hot' : '') + '" style="--d:' + ((r + j) * 0.17).toFixed(2) + 's"></div>';
      slots += '<div class="rack">' + s + '</div>';
    }
    var interestOpts = '<option value="">Select an area…</option>' +
      ['AI infrastructure', 'GPU capacity', 'Data center development', 'Partnership / investment'].map(function (o) { return '<option>' + o + '</option>'; }).join('') +
      '<optgroup label="Capabilities">' + PAGES.filter(function (p) { return p.group !== 'about'; }).map(function (p) { return '<option value="' + esc(p.title) + '" data-slug="' + p.slug + '">' + esc(p.title) + '</option>'; }).join('') + '</optgroup><optgroup label="Prototypes">' + PROTOS.map(function (p) { return '<option value="' + esc('Prototype: ' + p.name + ' (' + p.code + ')') + '" data-slug="pr-' + p.id + '">' + esc(p.name + ' (' + p.code + ')') + '</option>'; }).join('') + '</optgroup><optgroup label="Regions">' + PAGES.filter(function (p) { return p.group === 'about'; }).map(function (p) { return '<option value="' + esc(p.title) + '" data-slug="' + p.slug + '">' + esc(p.title) + '</option>'; }).join('') + '</optgroup><option>Other</option>';

    return '<section class="hero" id="home"><canvas id="net" aria-hidden="true"></canvas><div class="wrap">' +
      '<div><span class="eyebrow reveal"><span class="dot"></span>The infrastructure of intelligence</span>' +
      '<h1 class="reveal" style="--rd:.08s"><span class="line">Building AI data centers</span><span class="line grad">for demanding workloads.</span></h1>' +
      '<p class="lead reveal" style="--rd:.16s">Data center development, engineering and infrastructure integration for GPU-intensive AI, high-performance computing and enterprise workloads. From site and utility evaluation to commissioning and operational handover.</p>' +
      '<div class="actions reveal" style="--rd:.24s"><a class="btn" href="' + href({ section: 'contact' }) + '">Discuss your project ' + icon('arrow') + '</a><a class="btn-ghost" href="' + href({ page: 'delivery' }) + '">Explore delivery capabilities</a></div>' +
      '<div class="hero-meta reveal" style="--rd:.32s"><span class="chip"><i></i>FAIRFAX, VIRGINIA</span><span class="chip"><i></i>DUBAI, UAE</span></div></div>' +
            '<div class="hero-visual reveal" style="--rd:.18s"><figure class="hero-photo">'+projectPhoto('facility',true)+'<figcaption>'+photoCaption('facility')+'</figcaption></figure>' +
            '<div class="hero-chip c1"><span>Power paths</span><b>N+1 · 2N</b></div>' +
            '<div class="hero-chip c2"><span>Accelerator profiles</span><b>' + GPU49.length + ' NVIDIA &amp; AMD</b></div>' +
            '<div class="hero-chip c3"><span>Thermal</span><b>Liquid-cooling ready</b></div></div>' +
      '</div></section>' + deliveryShowcase() + photoGallery() +

      '<div class="marquee" aria-hidden="true"><div class="track">' + WORKLOADS.concat(WORKLOADS).map(function (w) { return '<span>' + w + '</span>'; }).join('') + '</div></div>' +

      '<section class="sec" style="padding-bottom:0"><div class="wrap"><div class="stats reveal">' +
      (function () { var caps = PAGES.filter(function (q) { return q.group === 'infrastructure' || q.group === 'solutions'; }).length;
        return '<div class="stat"><b data-count="' + caps + '">' + caps + '</b><span>Capability tracks</span></div>' +
          '<div class="stat"><b data-count="' + GPU49.length + '">' + GPU49.length + '</b><span>Accelerator profiles</span></div>' +
          '<div class="stat"><b data-count="2">2</b><span>Regional hubs</span></div>'; })() +
      '<div class="stat"><b data-count="' + SITE.founded + '" data-plain="1">' + SITE.founded + '</b><span>Founded</span></div>' +
      '</div></div></section>' +

      '<section class="sec" id="infrastructure"><div class="wrap">' +
      sectionHead('02', 'Infrastructure', 'Built for the <span class="grad">next era</span> of compute.', 'From silicon to facility design, we plan scalable infrastructure for demanding AI and high-performance workloads.') +
      '<div class="grid g3">' + infra.map(function (p, i) { return capCard(p, i, i === 0); }).join('') + '</div>' + '<p class="micro art-note">Explore facility systems, computing infrastructure and engineering services.</p>' + '</div></section>' +

      '<section class="sec band" id="solutions"><div class="wrap">' +
      sectionHead('03', 'Solutions', 'Infrastructure for every <span class="grad">AI ambition.</span>', 'Deployment models and engagement paths for enterprises, researchers, developers and public institutions.') +
      '<div class="grid g3">' + sol.map(function (p, i) { return capCard(p, i, false); }).join('') + '</div></div></section>' +

      '<section class="sec" id="technology"><div class="wrap">' +
      sectionHead('04', 'Technology', 'Designed as an <span class="grad">integrated system.</span>', 'Select a layer to see how each part of the reference architecture is planned. Final specifications depend on project requirements.') +
      '<p><a class="btn" href="'+href({page:'gpu-technology-center'})+'">Explore GPU Technology Center →</a></p>' + '<div class="stack"><div class="layers reveal" role="tablist" aria-label="Reference architecture layers">' +
      LAYERS.map(function (l, i) { return '<button class="layer" role="tab" id="tab' + i + '" aria-controls="layerPanel" aria-selected="' + (i === 2) + '" data-layer="' + i + '"><b>' + l.n + '</b><strong>' + l.t + '</strong><small>' + l.s + '</small></button>'; }).join('') +
      '</div><div class="layer-panel reveal" id="layerPanel" role="tabpanel" aria-live="polite">' + layerPanel(2) + '</div></div></div></section>' +

      '<section class="sec band" id="planner"><div class="wrap">' +
      sectionHead('05', 'Interactive planner', 'Estimate your <span class="grad">compute footprint.</span>', 'Model facility power, annual energy, rack count and cooling considerations in seconds. Illustrative only — not a quote or engineering specification.') +
      plannerHtml() + '</div></section>' +

      '<section class="sec" id="process"><div class="wrap">' +
      sectionHead('06', 'How we engage', 'Plan. Design. <span class="grad">Validate. Scale.</span>', 'A disciplined path from first conversation to operational readiness.') +
      '<div class="steps">' + STEPS.map(function (s, i) { return '<div class="step reveal" style="--rd:' + (i * 0.08) + 's"><h3>' + s.t + '</h3><p>' + s.d + '</p></div>'; }).join('') + '</div></div></section>' +

      '<section class="sec band" id="about"><div class="wrap">' +
      sectionHead('07', 'About WincomAI', 'Global vision. <span class="grad">Local expertise.</span>', 'Founded in ' + SITE.founded + ', WincomAI Datacenter focuses on AI, data center and infrastructure solutions — helping organizations harness accelerated computing through scalable, secure and energy-conscious infrastructure.') +
      '<div class="grid g2">' + regions.map(function (p, i) {
        var pos = p.slug === 'dubai-uae' ? '--px:68%;--py:42%' : '--px:30%;--py:38%';
        return '<a class="card region reveal" style="--rd:' + (i * 0.08) + 's;' + pos + '" href="' + href({ page: p.slug }) + '">' + (photoAvailable((p.slug === 'dubai-uae' ? 'px-dubai-desert' : 'px-capitol-panorama')) ? '<div class="card-art card-photo">' + projectPhoto((p.slug === 'dubai-uae' ? 'px-dubai-desert' : 'px-capitol-panorama')) + '</div>' : '<div class="card-art">' + artwork(p) + '</div>') + '<span class="eyebrow">' + esc(p.region || '') + '</span><h3 style="margin:14px 0 8px">' + esc(p.title) + '</h3><p>' + esc(p.summary) + '</p><span class="more">View region ' + icon('right') + '</span></a>';
      }).join('') + '</div></div></section>' +

      '<section class="sec" id="partners"><div class="wrap"><div class="cta reveal"><div><span class="eyebrow">08 / Collaboration</span><h2 style="margin-top:16px">Build the future <span class="grad">with us.</span></h2><p>We welcome conversations with technology providers, energy partners, infrastructure developers, research institutions and strategic investors.</p></div>' +
      '<div class="actions"><a class="btn" href="' + href({ section: 'contact', interest: 'partnership' }) + '" data-interest="Partnership / investment">Explore collaboration ' + icon('arrow') + '</a></div></div></div></section>' +

      engineeringHtml() +
      '<section class="sec band" id="contact"><div class="wrap">' +
      sectionHead('10', 'Contact', 'Let’s engineer <span class="grad">what’s next.</span>', 'Tell us about your infrastructure requirements. A member of our team will follow up.') +
      '<div class="contact"><div class="contact-info reveal">' +
      telLink('info-row', '<span class="icon">' + icon('phone') + '</span><span><small>Call</small>' + esc(SITE.phone) + '</span>') +
      emailLink('info-row', '<span class="icon" aria-hidden="true">@</span><span><small>Email</small>' + esc(SITE.email) + '</span>') +
      ext(SITE.linkedin, '', 'info-row', '<span class="icon">' + icon('linkedin') + '</span><span><small>Connect</small>WincomAI on LinkedIn</span>') +
      '<div class="info-row"><span class="icon">' + icon('pin') + '</span><span><small>Locations</small>Fairfax, Virginia · Dubai, UAE</span></div>' +
      '<p class="micro" style="margin-top:8px">We use your details only to respond to this inquiry.</p></div>' +
      '<form class="form reveal" id="inquiry" novalidate>' +
      '<div><label for="f_name">Name</label><input type="text" id="f_name" name="name" autocomplete="name" required maxlength="120"></div>' +
      '<div><label for="f_email">Business email</label><input id="f_email" name="email" type="email" autocomplete="email" required maxlength="160"></div>' +
      '<div><label for="f_company">Organization <em>(optional)</em></label><input type="text" id="f_company" name="company" autocomplete="organization" maxlength="160"></div>' +
      '<div><label for="f_phone">Phone <em>(optional)</em></label><input id="f_phone" name="phone" type="tel" autocomplete="tel" maxlength="40"></div>' +
      '<div><label for="f_interest">Area of interest</label><select id="f_interest" name="interest">' + interestOpts + '</select></div>' +
      '<div><label for="f_timeline">Timeline</label><select id="f_timeline" name="timeline"><option value="">Select…</option><option>Exploring</option><option>0–6 months</option><option>6–12 months</option><option>12+ months</option></select></div>' +
      '<div><label for="f_location">Project location (optional)</label><input type="text" id="f_location" maxlength="160" placeholder="City, region or country"></div>' +
      '<div><label for="f_capacity">Target IT capacity (optional)</label><input type="text" id="f_capacity" maxlength="80" placeholder="MW, kW or GPU count"></div>' +
      '<div class="full"><label for="f_stage">Development stage</label><select id="f_stage"><option value="">Select…</option><option>Site selection</option><option>Feasibility</option><option>Design</option><option>Procurement</option><option>Construction</option><option>Operations</option></select></div>' +
      '<div class="full"><label for="f_message">Project requirements</label><textarea id="f_message" name="message" required maxlength="5000" placeholder="Workloads, scale, location preferences, timelines…"></textarea></div>' +
      '<div class="full estimate-pill" id="estPill"><span id="estText"></span><button type="button" id="estClear" aria-label="Remove planner estimate">×</button></div>' +
      '<div class="hp" aria-hidden="true"><label for="f_website">Website</label><input type="text" id="f_website" name="website" tabindex="-1" autocomplete="off"></div>' +
      '<div class="full"><label class="check"><input type="checkbox" id="f_consent" name="consent" required> I agree that WincomAI may contact me about this inquiry.</label></div>' +
      '<div class="notice" id="formNotice" role="status" aria-live="polite"></div>' +
      '<div class="full form-foot"><span class="micro" id="formMode"></span><button class="btn" type="submit" id="submitBtn"><span class="spinner"></span>Send inquiry <span class="btn-arrow">' + icon('arrow') + '</span></button></div>' +
      '</form></div></div></section>';
  }

  function layerPanel(i) {
    var l = LAYERS[i];
    return '<div class="fade-swap"><span class="eyebrow">Layer ' + l.n + '</span><h3>' + l.t + '</h3><p>' + l.d + '</p><ul>' + l.pts.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
      '<p class="micro" style="margin-top:28px">Illustrative reference architecture.</p>';
  }

  function plannerHtml() {
    function range(id, label, min, max, step, val, unit) {
      return '<div class="field"><label for="' + id + '">' + label + ' <output for="' + id + '" id="' + id + 'Out"></output></label><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '" data-unit="' + unit + '"></div>';
    }
    return '<div class="planner reveal"><div class="inputs">' +
      '<div class="field"><label for="gpu">Number of GPUs <span>count</span></label><input type="number" id="gpu" min="1" max="1000000" step="1" value="512" inputmode="numeric">' +
      '<div class="presets" role="group" aria-label="GPU count presets">' + [8, 64, 512, 4096, 16384].map(function (n) { return '<button type="button" data-gpu="' + n + '">' + n.toLocaleString('en-US') + '</button>'; }).join('') + '</div></div>' +
      range('watts', 'Power per GPU', 300, 1500, 50, 700, 'W') +
      range('overhead', 'Additional IT power (CPU, storage, network)', 0, 100, 5, 30, '%') +
      range('pue', 'Power usage effectiveness (PUE)', 1.05, 2, 0.05, 1.25, '') +
      range('density', 'Target rack density', 10, 150, 5, 40, 'kW') +
      range('price', 'Electricity price', 0.03, 0.30, 0.01, 0.08, '$/kWh') +
      '</div><div class="outputs" aria-live="polite">' +
      '<div><span class="eyebrow">Estimated facility power</span><div class="big" id="oPower">—</div></div>' +
      '<div><div class="splitbar"><i class="it" id="barIt"></i><i class="ov" id="barOv"></i></div><div class="legend"><span><i style="background:var(--accent)"></i>IT load <b id="oIt"></b></span><span><i style="background:var(--accent-3)"></i>Facility overhead <b id="oOv"></b></span></div></div>' +
      '<div class="kpis"><div class="kpi"><span>Annual energy</span><b id="oEnergy">—</b></div><div class="kpi"><span>Annual energy cost</span><b id="oCost">—</b></div><div class="kpi"><span>Racks (approx.)</span><b id="oRacks">—</b></div><div class="kpi"><span>GPUs per rack</span><b id="oPerRack">—</b></div></div>' +
      '<div class="cooling">' + icon('snow') + '<div><b id="oCoolT">—</b><span id="oCoolD"></span></div></div>' +
      '<p class="proto-match" id="oProto" aria-live="polite"></p>' +
      '<p class="micro" style="margin:0">Assumes continuous full load; excludes reserve and redundancy capacity. Cooling notes are typical considerations, not a design recommendation.</p>' +
      '<div><button class="btn" type="button" id="useEstimate">Discuss this configuration ' + icon('arrow') + '</button></div>' +
      '</div></div>';
  }

  /* ---------------- Detail page ---------------- */
  // GPU technology center: reference data and independent planning model.
  var GPU49 = [
    ['A100 40GB','NVIDIA','Ampere',40,'HBM2',1.555,400,'SXM','Established AI/HPC'],['A100 80GB','NVIDIA','Ampere',80,'HBM2e',2,400,'SXM','Training and HPC'],['H100 SXM','NVIDIA','Hopper',80,'HBM3',3.35,700,'SXM','Distributed training'],['H100 PCIe','NVIDIA','Hopper',80,'HBM2e',2,350,'PCIe','Enterprise inference'],['H200 SXM','NVIDIA','Hopper',141,'HBM3e',4.8,700,'SXM','Memory-intensive inference'],['H200 NVL','NVIDIA','Hopper',141,'HBM3e',4.8,600,'PCIe','Inference'],['B200','NVIDIA','Blackwell',180,'HBM3e',8,1000,'SXM','Foundation models'],['B300','NVIDIA','Blackwell Ultra',288,'HBM3e',8,1100,'SXM','Large-model inference'],['L40S','NVIDIA','Ada',48,'GDDR6',0.864,350,'PCIe','Vision and inference'],['L4','NVIDIA','Ada',24,'GDDR6',0.3,72,'PCIe','Video and inference'],['MI210','AMD','CDNA 2',64,'HBM2e',1.6,300,'PCIe','Scientific computing'],['MI250X','AMD','CDNA 2',128,'HBM2e',3.2,560,'OAM','HPC'],['MI300X','AMD','CDNA 3',192,'HBM3',5.3,750,'OAM','Large models'],['MI325X','AMD','CDNA 3',256,'HBM3e',6,1000,'OAM','Memory-intensive AI'],['MI350X','AMD','CDNA 4',288,'HBM3e',8,1000,'OAM','AI training and inference'],['MI355X','AMD','CDNA 4',288,'HBM3e',8,1400,'OAM','Dense AI systems'],
    ['Rubin','NVIDIA','Rubin',288,'HBM4',19.2,1800,'NVL72','Rack-scale training and inference'],['MI455X','AMD','CDNA 5',432,'HBM4',23.3,1800,'OAM','Rack-scale AI (Helios)']
  ];
  // v4.10: product references and independent design workspace.
  // Values that need context on the product page and in the calculator (Dec 2026).
  var GPU_NOTES = {
    'B300': 'HGX B300 GPUs are rated up to 1,100 W; the 1,400 W figure applies to GB300 NVL72 rack-scale systems.',
    'Rubin': 'Shipping specification lists 288 GB HBM4 at 19.2 TB/s (revised from the preliminary 22 TB/s). NVIDIA has not published an official GPU TDP; 1,800 W is a planning assumption based on reported figures.',
    'MI455X': 'AMD lists 432 GB HBM4 at up to 23.3 TB/s. AMD has not published GPU power; 1,800 W is a planning assumption (Helios racks are reported above 245 kW).'
  };
  var GUIDE_ART = {'AI factory architecture':['gd-arch','hyperscale-development'],'Server and rack platforms':['gd-platforms','gpu-technology-center'],'Workload engineering':['gd-workload','high-performance-computing'],'Networking':['gd-network','gpu-accelerated-computing'],'Storage':['gd-storage','research-hpc'],'Power and cooling':['gd-power','energy-cooling'],'Software ecosystem':['gd-software','enterprise-ai'],'Benchmarking and acceptance':['gd-bench','operations-maintenance'],'Procurement':['gd-procure','equipment-procurement'],'Deployment economics':['gd-economics','scalable-capacity']};
  function gpuSlug(g){return 'gpu-'+g[1].toLowerCase()+'-'+g[0].toLowerCase().replace(/[^a-z0-9]+/g,'-');}
  function twinModel(x){
    function n(k,min,max,integer){var v=Number(x[k]);if(x[k]===''||x[k]==null||!Number.isFinite(v)||v<min||v>max||(integer&&!Number.isInteger(v)))throw Error('Check '+k+' ('+min+'–'+max+').');return v;}
    var racks=n('racks',1,96,true),cols=n('cols',1,12,true),kw=n('kw',1,300),pue=n('pue',1,3),liquid=n('liquid',0,100)/100,delta=n('delta',1,30),ups=n('ups',10,5000),cdu=n('cdu',10,5000),rate=n('rate',0,2),load=n('load',0,100)/100,cost=n('cost',0,10000000),gpu=n('gpu',1,144,true),price=n('price',0,100),bill=n('bill',0,100)/100,opex=n('opex',0,100000000);
    var it=racks*kw, facility=it*pue, heat=it*liquid, energy=facility*8760*load, revenue=racks*gpu*8760*bill*price;
    return {racks:racks,cols:cols,rows:Math.ceil(racks/cols),it:it,facility:facility,liquidHeat:heat,airHeat:it-heat,flow:heat*60/(4.186*delta),upsUnits:Math.ceil(it/ups),cduUnits:Math.ceil(heat/cdu),energy:energy,energyCost:energy*rate,capex:racks*cost,gpus:racks*gpu,revenue:revenue,margin:revenue-energy*rate-opex};
  }
  var EQUIPMENT415=[['Compute','GPU server / rack-scale system','Confirm GPU SKU, fabric and OEM support'],['Electrical','UPS module','Confirm derating and redundancy'],['Electrical','Transformer','Confirm voltage, impedance and utility requirements'],['Electrical','Switchgear','Confirm fault rating and protection coordination'],['Cooling','Coolant distribution unit','Confirm flow, pressure and coolant compatibility'],['Cooling','Chiller / heat rejection','Confirm ambient design conditions'],['Network','Fabric switch','Confirm ports, optics and topology'],['Storage','Storage node','Confirm usable capacity and throughput']];
  function procurementModel(rows){if(!Array.isArray(rows)||rows.length>200)throw Error('Invalid equipment list');var total=0,quoted=0,ordered=0;var items=rows.map(function(r){var q=Number(r.quantity),p=Number(r.price);if(!Number.isInteger(q)||q<1||q>1000000||r.price===''||!Number.isFinite(p)||p<0||p>1e9||!EQUIPMENT415.some(function(e){return e[1]===r.item;})||!['Planning','Quoted','PO draft'].includes(r.status))throw Error('Invalid equipment row');var supplier=String(r.supplier||'').trim().slice(0,120),reference=String(r.reference||'').trim().slice(0,120);if(r.status!=='Planning'&&(!supplier||!reference))throw Error('Supplier and reference required for quote or PO draft');var amount=Math.round(q*p*100)/100;total+=amount;if(r.status==='Quoted')quoted+=amount;if(r.status==='PO draft')ordered+=amount;return {item:r.item,quantity:q,price:p,supplier:supplier,reference:reference,status:r.status,amount:amount};});return {items:items,total:Math.round(total*100)/100,quoted:Math.round(quoted*100)/100,ordered:Math.round(ordered*100)/100};}
  function procurementCsv(rows){var m=procurementModel(rows);function cell(v){var s=String(v);if(typeof v==='string'&&/^[\s]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}return [['Equipment','Quantity','Unit USD','Supplier','Reference','Status','Extended USD']].concat(m.items.map(function(r){return [r.item,r.quantity,r.price,r.supplier,r.reference,r.status,r.amount];})).map(function(r){return r.map(cell).join(',');}).join('\r\n');}
  function procurementHtml(){return '<section class="sec band" id="procurement-studio"><div class="wrap"><span class="eyebrow">AI FACTORY / PROCUREMENT</span><h2>Equipment and procurement studio</h2><p>Build a preliminary equipment schedule, record supplier quote references and prepare internal purchase order drafts. No orders are transmitted.</p><div class="card"><ul>'+EQUIPMENT415.map(function(e){return '<li><strong>'+esc(e[0]+' — '+e[1])+'</strong>: '+esc(e[2])+'</li>';}).join('')+'</ul><form id="proc415-form"><div class="gpu49-fields"><label>Equipment<select name="item">'+EQUIPMENT415.map(function(e){return '<option>'+esc(e[1])+'</option>';}).join('')+'</select></label><label>Quantity<input name="quantity" type="number" min="1" max="1000000" value="1" required></label><label>Unit price (USD)<input name="price" type="number" min="0" max="1000000000" step="0.01" required></label><label>Supplier<input name="supplier" maxlength="120"></label><label>Quote / PO reference<input name="reference" maxlength="120"></label><label>Status<select name="status"><option>Planning</option><option>Quoted</option><option>PO draft</option></select></label></div><button type="submit">Add equipment</button></form><p id="proc415-status" role="status"></p><div id="proc415-result"></div><button type="button" id="proc415-export">Export CSV</button> <button type="button" id="proc415-json">Export JSON</button> <button type="button" id="proc415-print">Print assessment / PDF</button><p>Records remain in this browser only. Prices are user-entered allowances, not verified offers. Taxes, freight and installation excluded.</p></div></div></section>';}
  function initProcurement(){var f=$('proc415-form');if(!f)return;var key='wincom-procurement-v1',rows=[],status=$('proc415-status'),out=$('proc415-result');try{rows=procurementModel(JSON.parse(localStorage.getItem(key)||'[]')).items;}catch(e){status.textContent='Saved records could not be loaded.';}function draw(){var m=procurementModel(rows);out.innerHTML='<h3>Equipment schedule — $'+fmt(m.total,2)+'</h3><p>Quoted: $'+fmt(m.quoted,2)+' · PO drafts: $'+fmt(m.ordered,2)+'</p><ol>'+m.items.map(function(r,i){return '<li>'+esc(r.item)+' · '+r.quantity+' × $'+fmt(r.price,2)+' · '+esc(r.status)+' · '+esc(r.supplier)+' '+esc(r.reference)+' <button type="button" data-remove="'+i+'">Remove</button></li>';}).join('')+'</ol>';out.querySelectorAll('[data-remove]').forEach(function(b){on(b,'click',function(){rows.splice(Number(b.dataset.remove),1);save();draw();});});}function save(){try{localStorage.setItem(key,JSON.stringify(rows));status.textContent='Saved locally.';}catch(e){status.textContent='Browser storage unavailable; export to retain records.';}}function download(name,data,type){var u=URL.createObjectURL(new Blob([data],{type:type})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(u);},1000);}on(f,'submit',function(e){e.preventDefault();try{var r={};new FormData(f).forEach(function(v,k){r[k]=v;});rows=procurementModel(rows.concat([r])).items;save();draw();f.reset();}catch(e){status.textContent=e.message;}});on($('proc415-export'),'click',function(){download('wincom-equipment.csv',procurementCsv(rows),'text/csv');});on($('proc415-json'),'click',function(){download('wincom-equipment.json',JSON.stringify(procurementModel(rows),null,2),'application/json');});on($('proc415-print'),'click',function(){window.print();});draw();}

  function campusModel(x){function n(k,a,b,integer){var v=Number(x[k]);if(x[k]===''||x[k]==null||!Number.isFinite(v)||v<a||v>b||(integer&&!Number.isInteger(v)))throw Error('Invalid '+k);return v;}var halls=n('halls',1,8,true),racks=n('racks',1,96,true),kw=n('kw',1,300),pue=n('pue',1,2.5),ups=n('ups',1,5000),gpu=n('gpu',1,72,true),mode=x.mode;if(!['N','N+1','2N'].includes(mode))throw Error('Invalid redundancy');var it=racks*kw,base=Math.ceil(it/ups),units=mode==='2N'?base*2:base+(mode==='N+1'?1:0);return {halls:halls,racks:halls*racks,gpus:halls*racks*gpu,it:halls*it,facility:halls*it*pue,ups:halls*units,upsPerHall:units,installedUPS:halls*units*ups,mode:mode};}
  function campusHtml(){return '<section class="sec band" id="campus-design"><div class="wrap"><span class="eyebrow">AI FACTORY / CAMPUS DESIGN</span><h2>Multi-hall infrastructure planner</h2><p>Explore a uniform multi-hall campus and preliminary UPS redundancy. Independent halls, capacity-only assumptions; not a certified electrical design.</p><div class="card"><form id="campus-form"><div class="gpu49-fields">'+[['halls','Data halls',2],['racks','Racks per hall',32],['kw','IT kW per rack',40],['pue','PUE',1.25],['ups','UPS module kW',500],['gpu','GPUs per rack',32]].map(function(a){return '<label>'+a[1]+'<input name="'+a[0]+'" type="number" step="any" required value="'+a[2]+'"></label>';}).join('')+'<label>UPS redundancy<select name="mode"><option>N</option><option selected>N+1</option><option>2N</option></select></label></div><button class="btn" type="submit">Calculate campus</button></form><p id="campus-status" role="status"></p><div id="campus-result"></div><label>View rotation <input id="campus-angle" type="range" min="-180" max="180" value="-25"></label><label>Zoom <input id="campus-zoom" type="range" min="50" max="150" value="85"></label><div class="campus-view"><div id="campus-scene"></div></div><button class="btn" id="campus-export">Export equipment CSV</button><button class="btn" id="campus-print">Print assessment / PDF</button><p>Equipment reference platforms: NVIDIA HGX, DGX and GB200 NVL72; AMD Instinct server platforms. Confirm exact OEM configuration, power and availability before purchase.</p></div></div></section>';}
  function initCampus(){var f=$('campus-form');if(!f)return;var model=null,scene=$('campus-scene'),result=$('campus-result'),status=$('campus-status');function rotate(){scene.style.transform='rotateX(35deg) rotateZ('+Number($('campus-angle').value)+'deg) scale('+Number($('campus-zoom').value)/100+')';}function calc(){try{var x={};new FormData(f).forEach(function(v,k){x[k]=v;});model=campusModel(x);result.innerHTML='<h3>Campus assessment</h3><dl class="gpu49-results">'+[['Halls',model.halls],['Compute racks',model.racks],['GPU positions',model.gpus],['IT kW',model.it],['Facility kW',model.facility],['UPS modules',model.ups],['Installed UPS kW',model.installedUPS]].map(function(a){return '<div><dt>'+a[0]+'</dt><dd>'+Number(a[1]).toLocaleString('en-US',{maximumFractionDigits:2})+'</dd></div>';}).join('')+'</dl>';scene.innerHTML=Array.from({length:model.halls},function(_,i){return '<div class="campus-hall"><strong>Hall '+(i+1)+'</strong><div class="campus-racks">'+Array.from({length:model.racks/model.halls},function(){return '<i></i>';}).join('')+'</div></div>';}).join('');rotate();status.textContent='Preliminary campus calculated.';return true;}catch(e){model=null;scene.textContent='';result.textContent='';status.textContent=e.message;return false;}}on(f,'submit',function(e){e.preventDefault();calc();});on(f,'input',function(){model=null;result.textContent='Recalculate to update.';scene.textContent='';});on($('campus-angle'),'input',rotate);on($('campus-zoom'),'input',rotate);on($('campus-print'),'click',function(){if(calc())window.print();});on($('campus-export'),'click',function(){if(!calc())return;var csv='Equipment,Quantity\nCompute racks,'+model.racks+'\nGPU positions,'+model.gpus+'\nUPS modules,'+model.ups+'\n';var u=URL.createObjectURL(new Blob([csv],{type:'text/csv'})),a=document.createElement('a');a.href=u;a.download='wincom-campus-equipment.csv';a.click();setTimeout(function(){URL.revokeObjectURL(u);},1000);});calc();}
  function twinHtml(){return '<section class="sec band" id="factory-twin"><div class="wrap"><span class="eyebrow">INFRASTRUCTURE DESIGN</span><h2>AI factory digital twin planning studio</h2><p>Build a schematic rack layout, explore electrical and thermal capacity, and prepare an indicative equipment schedule. No live telemetry or CAD certification.</p><div class="card"><form id="twin-form"><div class="gpu49-fields">'+[['racks','Compute racks',32],['cols','Positions per row',8],['kw','IT kW per rack',40],['pue','Planning PUE',1.25],['liquid','Liquid heat capture (%)',80],['delta','Water temperature rise (°C)',10],['ups','UPS module usable kW',500],['cdu','CDU usable thermal kW',500],['rate','Electricity $/kWh',0.12],['load','Average facility load (%)',75],['cost','Compute rack equipment allowance ($)',250000],['gpu','GPUs per rack',32],['price','Hosting $/GPU-hour',2],['bill','Billable GPU utilization (%)',60],['opex','Other annual operating costs ($)',1000000]].map(function(a){return '<label>'+a[1]+'<input required type="number" step="any" name="'+a[0]+'" value="'+a[2]+'"></label>';}).join('')+'</div><div class="actions"><button class="btn" type="submit">Update factory</button><button type="button" class="btn-ghost" id="twin-save">Save design locally</button><button type="button" class="btn-ghost" id="twin-load">Restore design</button><button type="button" class="btn-ghost" id="twin-export">Export design JSON</button><button type="button" class="btn-ghost" id="twin-csv">Export equipment CSV</button><button type="button" class="btn-ghost" id="twin-print">Print assessment / PDF</button></div></form><p id="twin-status" role="status"></p><div id="twin-result" aria-live="polite"></div><p class="micro">Water flow assumes water at 4.186 kJ/kg·K and 1 kg/L. UPS and CDU counts are capacity-only, without redundancy, derating or distribution losses. Hosting margin excludes financing, taxes and depreciation. Equipment allowance excludes facility construction. <a href="https://www.energy.gov/cmei/femp/articles/best-practices-guide-energy-efficient-data-center-design" target="_blank" rel="noopener">DOE design guidance</a>.</p></div></div></section>';}
  function initTwin(){var f=$('twin-form');if(!f)return;var result=$('twin-result'),status=$('twin-status'),order=[],selected=-1,model=null,inputs={};
    function draw(){var r=model,fmt=function(v){return Number(v).toLocaleString('en-US',{maximumFractionDigits:2});};result.innerHTML='<h3>Factory capacity assessment</h3><dl class="gpu49-results">'+[['IT load (kW)',r.it],['Facility load (kW)',r.facility],['Liquid heat (kW)',r.liquidHeat],['Air heat (kW)',r.airHeat],['Water flow (L/min)',r.flow],['UPS modules',r.upsUnits],['CDUs',r.cduUnits],['Annual energy (kWh)',r.energy],['Annual energy cost ($)',r.energyCost],['Compute allowance ($)',r.capex],['GPU count',r.gpus],['Annual hosting revenue ($)',r.revenue],['Operating contribution ($)',r.margin]].map(function(a){return '<div><dt>'+a[0]+'</dt><dd>'+fmt(a[1])+'</dd></div>';}).join('')+'</dl><h4>Interactive isometric rack arrangement</h4><p>Drag a rack onto another to swap positions, or select two racks using keyboard or touch.</p><div class="twin-hall" style="grid-template-columns:repeat('+r.cols+',minmax(0,1fr))">'+order.map(function(id,i){return '<button type="button" draggable="true" data-twin="'+i+'" aria-pressed="'+(selected===i)+'" class="twin-rack">R'+id+'</button>';}).join('')+'</div><h4>Capacity paths</h4><div class="twin-path"><span>Facility '+fmt(r.facility)+' kW</span><span>UPS '+r.upsUnits+' modules</span><span>IT '+fmt(r.it)+' kW</span></div><div class="twin-path"><span>IT heat</span><span>CDU '+r.cduUnits+' units / '+fmt(r.liquidHeat)+' kW</span><span>Air '+fmt(r.airHeat)+' kW</span></div>';}
    function calc(){try{inputs={};new FormData(f).forEach(function(v,k){inputs[k]=v;});model=twinModel(inputs);if(order.length!==model.racks)order=Array.from({length:model.racks},function(_,i){return i+1;});selected=-1;status.textContent='Design updated.';draw();return true;}catch(e){model=null;result.textContent='';status.textContent=e.message;return false;}}
    function swap(a,b){if(!model||!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a>=order.length||b>=order.length)return;var t=order[a];order[a]=order[b];order[b]=t;selected=-1;draw();}
    on(result,'click',function(e){var b=e.target.closest('[data-twin]');if(!b)return;var i=Number(b.dataset.twin);if(selected<0){selected=i;draw();var next=result.querySelector('[data-twin="'+i+'"]');if(next)next.focus();}else{swap(selected,i);var next=result.querySelector('[data-twin="'+i+'"]');if(next)next.focus();}});
    on(result,'dragstart',function(e){var b=e.target.closest('[data-twin]');if(b)e.dataTransfer.setData('text/plain',b.dataset.twin);});on(result,'dragover',function(e){if(e.target.closest('[data-twin]'))e.preventDefault();});on(result,'drop',function(e){var b=e.target.closest('[data-twin]');if(b){e.preventDefault();var a=e.dataTransfer.getData('text/plain');if(/^\d+$/.test(a))swap(Number(a),Number(b.dataset.twin));}});
    function snapshot(){return {version:1,inputs:inputs,order:order,assessment:model,status:'Preliminary planning only'};}
    function download(name,data,type){var u=URL.createObjectURL(new Blob([data],{type:type})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(u);},1000);}
    on(f,'submit',function(e){e.preventDefault();calc();});on(f,'input',function(){model=null;result.textContent='Update factory to recalculate.';});on($('twin-save'),'click',function(){if(calc())try{localStorage.setItem('wincom-twin-v1',JSON.stringify(snapshot()));status.textContent='Saved on this browser.';}catch(e){status.textContent='Local storage unavailable.';}});on($('twin-load'),'click',function(){try{var s=JSON.parse(localStorage.getItem('wincom-twin-v1')||'null');if(!s||s.version!==1)throw Error('No saved design.');var m=twinModel(s.inputs);if(!Array.isArray(s.order)||s.order.length!==m.racks||new Set(s.order).size!==m.racks||s.order.some(function(i){return !Number.isInteger(i)||i<1||i>m.racks;}))throw Error('Invalid saved layout.');Object.keys(s.inputs).forEach(function(k){if(f.elements.namedItem(k))f.elements.namedItem(k).value=s.inputs[k];});order=s.order;calc();status.textContent='Design restored.';}catch(e){status.textContent=e.message;}});on($('twin-export'),'click',function(){if(calc())download('wincom-factory-twin.json',JSON.stringify(snapshot(),null,2),'application/json');});on($('twin-csv'),'click',function(){if(calc())download('wincom-equipment.csv','Item,Quantity,Unit\nCompute racks,'+model.racks+',each\nAccelerators,'+model.gpus+',each\nUPS modules,'+model.upsUnits+',each\nCDUs,'+model.cduUnits+',each\nCompute allowance,'+model.capex+',USD\n','text/csv');});on($('twin-print'),'click',function(){if(calc()){document.body.classList.add('twin-print');try{window.print();}finally{document.body.classList.remove('twin-print');}}});try{var pin=JSON.parse(sessionStorage.getItem('wincom-proto')||'null');if(pin){sessionStorage.removeItem('wincom-proto');Object.keys(pin).forEach(function(n){var el=f.elements.namedItem(n);if(el)el.value=pin[n];});}}catch(e){}calc();if(pin)status.textContent='Prototype loaded into the digital twin.';}

  function gpu410Model(x){
    function n(k,min,max){var v=Number(x[k]);if(x[k]===''||x[k]==null||!Number.isInteger(v)||v<min||v>max)throw Error('Check '+k+' ('+min+'–'+max+').');return v;}
    var endpoints=n('endpoints',1,100000), ports=n('ports',4,256), down=n('down',1,255), rails=n('rails',1,4), racks=n('racks',1,100000), row=n('row',1,40), spare=n('spare',0,100), speed=n('speed',1,1600);
    if(down>=ports)throw Error('Reserve switch ports for uplinks.');
    var up=ports-down, leaves=Math.ceil(endpoints/down), spines=Math.max(1,Math.ceil(leaves*up/ports));
    var slots=Math.ceil(racks*(1+spare/100));
    return {endpoints:endpoints,rails:rails,leafPerRail:leaves,spinePerRail:spines,leafTotal:leaves*rails,spineTotal:spines*rails,hostLinks:endpoints*rails,uplinkLinks:leaves*up*rails,oversubscription:down/up,portGbps:speed,racks:racks,slots:slots,rows:Math.ceil(slots/row),perRow:row};
  }
  function gpu410Html(){return '<section class="sec band" id="gpu-design"><div class="wrap"><span class="eyebrow">DESIGN LAB / AI FACTORY</span><h2>AI factory design workspace</h2><p>Compare reference accelerators, plan independent fabric rails and arrange compute racks. All outputs are preliminary and require OEM and engineering validation.</p><div class="card"><h3>Accelerator comparison</h3><label>Metric <select id="gpu410metric"><option value="3">Memory (GB)</option><option value="5">Bandwidth (TB/s)</option><option value="6">Planning power (W)</option></select></label><div id="gpu410chart" aria-live="polite"></div></div><div class="card"><h3>Network topology and data hall</h3><form id="gpu410form"><div class="gpu49-fields">'+[['endpoints','Endpoints per rail',128],['ports','Switch ports',64],['down','Host ports per leaf',32],['rails','Independent rails',2],['speed','Link speed (Gb/s)',400],['racks','Compute racks',32],['row','Rack positions per row',8],['spare','Reserved capacity (%)',20]].map(function(f){return '<label>'+f[1]+'<input required type="number" min="0" step="1" name="'+f[0]+'" value="'+f[2]+'"></label>';}).join('')+'</div><div class="actions"><button class="btn" type="submit">Update design</button><button type="button" class="btn-ghost" id="gpu410json">Export design JSON</button><button type="button" class="btn-ghost" id="gpu410print">Print / Save PDF</button></div></form><p id="gpu410error" role="alert"></p><div id="gpu410result" aria-live="polite"></div><p class="micro">Uplinks may be parallel links; counts are aggregate port-capacity lower bounds, not a validated port map or redundancy design. Rack rows exclude aisles, service racks, egress and mechanical clearance. No redundancy or availability certification.</p></div><div class="card"><h3>Equipment sourcing checklist</h3><p>Request exact SKU, server compatibility, lead time, warranty, support terms, rack power, coolant specifications, optics and acceptance criteria. Manufacturer names identify technology options, not partnerships.</p><p>'+ext('https://www.nvidia.com/en-us/data-center/','NVIDIA product references','more')+' · '+ext('https://www.amd.com/en/products/accelerators/instinct.html','AMD Instinct references','more')+' · '+ext('https://mlcommons.org/benchmarks/','MLCommons benchmark results','more')+'</p></div></div></section>';}
  function initGpu410(){var f=$('gpu410form');if(!f)return;var out=$('gpu410result'),err=$('gpu410error'),r;
    function chart(){var k=Number($('gpu410metric').value),max=Math.max.apply(null,GPU49.map(function(g){return g[k]||0;}));$('gpu410chart').innerHTML=GPU49.map(function(g){return '<div class="gpu410-bar"><a href="'+href({page:gpuSlug(g)})+'">'+esc(g[1]+' '+g[0])+'</a><div><i style="width:'+((g[k]||0)/max*100)+'%"></i></div><b>'+esc(g[k]==null?'Not listed':String(g[k]))+'</b></div>';}).join('');}
    function calculate(){try{var x={};new FormData(f).forEach(function(v,k){x[k]=v;});r=gpu410Model(x);err.textContent='';var blocks=function(n,label){return Array.from({length:Math.min(n,16)},function(_,i){return '<span>'+label+' '+(i+1)+'</span>';}).join('')+(n>16?'<span>+'+(n-16)+' more</span>':'');};out.innerHTML='<h3>Preliminary design assessment</h3><dl class="gpu49-results">'+Object.keys(r).map(function(k){return '<div><dt>'+esc(k.replace(/([a-z])([A-Z])/g,'$1 $2'))+'</dt><dd>'+Number(r[k]).toLocaleString('en-US',{maximumFractionDigits:2})+'</dd></div>';}).join('')+'</dl><h4>Fabric per rail (schematic tiers)</h4><div class="gpu410-tier">'+blocks(r.spinePerRail,'Spine')+'</div><div class="gpu410-connector">↕ Uplink fabric ↕</div><div class="gpu410-tier">'+blocks(r.leafPerRail,'Leaf')+'</div><div class="gpu410-connector">↕ Host links ↕</div><div class="gpu410-tier">'+blocks(r.endpoints,'Host')+'</div><h4>Data hall rack positions (first 160)</h4><div class="gpu410-hall" style="grid-template-columns:repeat('+Math.min(r.perRow,40)+',minmax(0,1fr))">'+Array.from({length:Math.min(r.slots,160)},function(_,i){return '<span class="'+(i<r.racks?'occupied':'reserved')+'" title="'+(i<r.racks?'Compute':'Reserved')+' position '+(i+1)+'">'+(i+1)+'</span>';}).join('')+'</div><p>Filled = compute; dashed = reserved. '+r.slots+' total positions.</p>';return true;}catch(e){r=null;out.textContent='';err.textContent=e.message;return false;}}
    on($('gpu410metric'),'change',chart);on(f,'submit',function(e){e.preventDefault();calculate();});on(f,'input',function(){r=null;out.textContent='Update design to recalculate.';});on($('gpu410print'),'click',function(){if(calculate())window.print();});on($('gpu410json'),'click',function(){if(!calculate())return;var u=URL.createObjectURL(new Blob([JSON.stringify({status:'Preliminary',design:r},null,2)],{type:'application/json'}));var a=document.createElement('a');a.href=u;a.download='wincomai-factory-design.json';a.click();setTimeout(function(){URL.revokeObjectURL(u);},1000);});chart();calculate();}
  // Separate product pages reuse the existing renderer and routing.
  GPU49.forEach(function(g,i){var p=JSON.parse(JSON.stringify(BY_SLUG['gpu-technology-center']));p.n=19+i;p.slug=gpuSlug(g);p.group='products';p.title=g[1]+' '+g[0];p.short=p.title;p.summary=g[2]+' accelerator reference: '+g[3]+' GB '+g[4]+', '+g[7]+' form factor.';p.lead=p.summary+' Evaluate '+g[8].toLowerCase()+' against actual workload benchmarks.';p.tags=[g[2],g[4],g[7]];p.overview=p.lead+' The reference configuration is intended for preliminary selection, not a binding quotation. Confirm exact OEM SKU, memory bandwidth, power envelope, host platform, cooling and software support before ordering. Benchmark representative models and validate the complete server and rack configuration.'+(GPU_NOTES[g[0]]?' '+GPU_NOTES[g[0]]:'');p.related=['gpu-technology-center','gpu-accelerated-computing','equipment-procurement'];p.considerations=[['Memory',g[3]+' GB '+g[4]],['Bandwidth',g[5]==null?'Not listed':g[5]+' TB/s reference peak'],['Power',g[6]+' W editable planning assumption'+(GPU_NOTES[g[0]]?' — '+GPU_NOTES[g[0]]:'')],['Form factor',g[7]+' — confirm OEM compatibility'],['Workload',g[8]]];PAGES.push(p);BY_SLUG[p.slug]=p;});
  function gpu49Model(x) {
    function n(k,min,max,integer){var v=Number(x[k]);if(x[k]===null||x[k]===undefined||x[k]===''||!Number.isFinite(v)||v<min||v>max||(integer&&!Number.isInteger(v)))throw Error('Check '+k+' (range '+min+'–'+max+').');return v;}
    var gpu=GPU49[n('gpu',0,GPU49.length-1,true)], qty=n('quantity',1,1000000,true), mode=x.mode;
    if(['server','rack'].indexOf(mode)<0)throw Error('Invalid architecture');
    var perNode=n('perNode',1,8,true), perRack=n('perRack',1,48,true), watts=n('watts',1,5000,false), overhead=n('overhead',0,200,false), pue=n('pue',1,3,false), load=n('load',0,100,false), rate=n('rate',0,10,false), rackLimit=n('rackLimit',1,1000,false), ports=n('ports',1,8,true), switchPorts=n('switchPorts',4,256,true), storage=n('storage',0,1000000,false), copies=n('copies',1,5,true), throughput=n('throughput',0,1000,false), parameters=n('parameters',0,100000,false), bits=n('bits',4,32,true), runtime=n('runtime',0,1000000,false), usable=n('usable',1,100,false), unitCost=n('unitCost',0,10000000,false);
    if([4,8,16,32].indexOf(bits)<0)throw Error('Invalid precision');
    if(mode==='rack' && ['B200','B300','Rubin','MI455X'].indexOf(gpu[0])<0)throw Error('Select B200, B300, Rubin or MI455X for the illustrative 72-GPU rack model.');
    var nodes=mode==='server'?Math.ceil(qty/perNode):null, racks=mode==='rack'?Math.ceil(qty/72):Math.ceil(nodes/perRack), installed=mode==='rack'?racks*72:nodes*perNode;
    var it=installed*watts/1000*(1+overhead/100), facility=it*pue, energy=facility*8760*load/100, peakRack=(mode==='rack'?72:Math.min(nodes,perRack)*perNode)*watts/1000*(1+overhead/100), endpoints=(mode==='rack'?racks:nodes)*ports, downlinks=Math.floor(switchPorts/2), leaf=Math.ceil(endpoints/downlinks), spine=Math.ceil(leaf*downlinks/switchPorts), modelGB=parameters*bits/8+runtime;
    return {accelerator:gpu[0],mode:mode,requested:qty,installed:installed,servers:nodes,racks:racks,memoryGB:installed*gpu[3],itKW:it,facilityKW:facility,peakRackKW:peakRack,rackLimitExceeded:peakRack>rackLimit,annualKWh:energy,annualEnergyCost:energy*rate,heatKW:it,waterFlowLPM:it*60/(4.186*10),fabricEndpoints:endpoints,leafSwitches:leaf,spineSwitches:spine,storageRawTB:storage*copies,storageGBps:throughput,modelMemoryGB:modelGB,minimumInferenceGPUs:Math.ceil(modelGB/(gpu[3]*usable/100)),acceleratorEstimate:installed*unitCost};
  }
  function gpu49Html(){
    var fields=[['quantity','Required GPUs',1024,1,1000000],['perNode','GPUs per server',8,1,8],['perRack','Servers per rack',4,1,48],['watts','Planning watts per GPU',700,1,5000],['overhead','Additional IT overhead (%)',30,0,200],['pue','Facility PUE',1.25,1,3],['load','Average facility load (%)',75,0,100],['rate','Electricity ($/kWh)',0.12,0,10],['rackLimit','Rack power limit (kW)',100,1,1000],['ports','Fabric ports per server / rack',2,1,8],['switchPorts','Ports per switch',64,4,256],['storage','Usable storage (TB)',500,0,1000000],['copies','Storage replication factor',2,1,5],['throughput','Storage throughput target (GB/s)',20,0,1000],['parameters','Model parameters (billions)',70,0,100000],['bits','Weight precision (4/8/16/32 bits)',16,4,32],['runtime','Runtime and KV cache (GB)',40,0,1000000],['usable','Usable GPU memory (%)',90,1,100],['unitCost','Indicative accelerator unit cost ($)',0,0,10000000]];
    var topics=[['AI factory architecture','Applications → inference and training runtimes → Kubernetes or Slurm → compute → scale-out fabric → storage → power and thermal systems. Separate management, tenant and storage traffic.'],['Server and rack platforms','Evaluate DGX, HGX, MGX and AMD Instinct OEM platforms. NVL72 is a rack-scale architecture, not a collection of conventional eight-GPU servers. Validate OEM rack power and cooling.'],['Workload engineering','Training requires collective communication and checkpoint throughput; inference requires KV cache, concurrency and latency testing. HPC may prioritize FP64 and MPI. RAG adds retrieval and embedding capacity.'],['Networking','NVLink/NVSwitch provide scale-up; InfiniBand or RDMA Ethernet provide scale-out. Validate topology, rail design, oversubscription, optics and failure domains.'],['Storage','Size dataset, checkpoint retention, replication and concurrent read throughput. Validate NVMe, parallel file systems and object storage against workload traces.'],['Power and cooling','Compare direct-to-chip cooling, rear-door exchangers and air cooling. Verify CDU capacity, fluid chemistry, pressure, redundancy, heat rejection and electrical protection with qualified engineers.'],['Software ecosystem','CUDA or ROCm; PyTorch, JAX, vLLM, TensorRT-LLM, Slurm, Kubernetes, DCGM or AMD SMI. Validate versions, licenses and hardware compatibility.'],['Benchmarking and acceptance','Measure tokens/s, time to first token, inter-token latency, training time, collective bandwidth, storage throughput, energy per token and job reliability. Record model, precision, batch, software and hardware.'],['Procurement','Confirm OEM configuration, warranty, lead time, export eligibility, support, factory and site acceptance. Manufacturer names do not imply partnerships.'],['Deployment economics','Evaluate equipment, construction, utility tariffs, maintenance, staffing, utilization and refresh. The configurator estimates accelerator cost and energy only, not full TCO.']];
    return '<section class="sec gpu49" id="gpu-center"><div class="wrap">'+sectionHead('GPU','Technology center','Engineering the <span class="grad">AI factory.</span>','Compare accelerator configurations, plan clusters and prepare a preliminary infrastructure assessment.')+'<div class="gpu49-links"><a href="'+(isGas()?'#/gpu-technology-center/gpu-catalog':'#gpu-catalog')+'">Accelerator catalog</a><a href="'+(isGas()?'#/gpu-technology-center/gpu-config':'#gpu-config')+'">Cluster configurator</a><a href="'+(isGas()?'#/gpu-technology-center/gpu-guidance':'#gpu-guidance')+'">Engineering guidance</a></div><h3 id="gpu-catalog">Accelerator catalog & comparison</h3><p class="micro">Reference configurations and indicative power assumptions; not independently reverified for this release. Confirm exact SKU and current OEM specifications. Missing values are shown as —. No availability or partnership claim.</p><label for="gpu49vendor">Filter manufacturer</label><select id="gpu49vendor"><option>All</option><option>NVIDIA</option><option>AMD</option></select><div class="gpu49-table"><table><thead><tr>'+['Accelerator','Vendor','Architecture','Memory (GB)','Memory type','Bandwidth (TB/s)','Planning W','Form','Workload'].map(function(t){return '<th scope="col">'+t+'</th>';}).join('')+'</tr></thead><tbody>'+GPU49.map(function(g){return '<tr data-vendor="'+g[1]+'">'+g.map(function(v,i){return '<td>'+(i===0?'<a href="'+href({page:gpuSlug(g)})+'">'+esc(String(v))+'</a>':esc(v===null?'—':String(v)))+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div><p>'+ext('https://www.nvidia.com/en-us/data-center/','NVIDIA data center specifications','more')+' · '+ext('https://www.amd.com/en/products/accelerators/instinct.html','AMD Instinct specifications','more')+' · '+ext('https://mlcommons.org/benchmarks/','MLCommons benchmarks','more')+'</p><h3 id="gpu-config">GPU cluster & rack-scale configurator</h3><form id="gpu49form" class="card"><div class="gpu49-fields"><label>Accelerator<select name="gpu">'+GPU49.map(function(g,i){return '<option value="'+i+'" '+(i===4?'selected':'')+'>'+esc(g[1]+' '+g[0])+'</option>';}).join('')+'</select></label><label>Architecture<select name="mode"><option value="server">Conventional GPU servers</option><option value="rack">72-GPU rack (illustrative)</option></select></label>'+fields.map(function(f){return '<label>'+f[1]+'<input required type="number" name="'+f[0]+'" value="'+f[2]+'" min="'+f[3]+'" max="'+f[4]+'" step="any"></label>';}).join('')+'</div><div class="actions"><button class="btn" type="submit">Calculate infrastructure</button><button class="btn-ghost" type="button" id="gpu49export">Export BOM (CSV)</button><button class="btn-ghost" type="button" id="gpu49print">Print assessment</button><button class="btn-ghost" type="button" id="gpu49inquiry">Use in project inquiry</button></div><p id="gpu49error" role="alert"></p><div id="gpu49result" aria-live="polite"></div></form><p class="micro">Fabric estimates assume half the switch ports are downlinks and one uplink per downlink; not a validated topology. Water flow assumes all IT heat transfers to water at 10°C rise, with no redundancy. Storage excludes filesystem overhead. Rack model uses editable GPU power plus overhead, not OEM rack ratings. Inference memory is a lower bound, not a performance guarantee.</p><h3 id="gpu-guidance">Engineering guidance</h3><div class="grid g2">'+topics.map(function(t,i){var a=GUIDE_ART[t[0]]||[];return '<article class="card guide-card" data-tone="'+['lime','ice','violet','amber'][i%4]+'"><div class="top"><span class="icon">'+icon(a[1]||'data-center-engineering')+'</span><span class="num">'+String(i+1).padStart(2,'0')+'</span></div>'+(a[0]&&photoAvailable(a[0])?'<div class="card-art card-photo">'+projectPhoto(a[0])+'</div>':'')+'<h3>'+esc(t[0])+'</h3><p>'+esc(t[1])+'</p></article>';}).join('')+'</div><figure class="gpu49-photo">'+projectPhoto('cooling')+'<figcaption>'+photoCaption('cooling')+'</figcaption></figure></div></section>';
  }
  function initGpu49(){var f=$('gpu49form');if(!f)return;var result=null, out=$('gpu49result'), error=$('gpu49error');function calculate(){try{var x={};new FormData(f).forEach(function(v,k){x[k]=v;});result=gpu49Model(x);error.textContent='';out.innerHTML='<h3>Preliminary infrastructure assessment</h3><dl class="gpu49-results">'+Object.keys(result).map(function(k){var v=result[k];return '<div><dt>'+esc(k.replace(/([a-z])([A-Z])/g,'$1 $2'))+'</dt><dd>'+esc(v===null?'Not applicable':typeof v==='number'?v.toLocaleString('en-US',{maximumFractionDigits:2}):String(v))+'</dd></div>';}).join('')+'</dl>'+(result.rackLimitExceeded?'<p class="gpu49-warning">Peak compute rack exceeds your planning power limit. Revise the configuration.</p>':'');return true;}catch(e){result=null;out.textContent='';error.textContent=e.message;return false;}}
    on(f,'submit',function(e){e.preventDefault();calculate();});on(f.elements.gpu,'change',function(){f.elements.watts.value=GPU49[Number(f.elements.gpu.value)][6];calculate();});on(f,'input',function(){result=null;out.textContent='Recalculate to update the assessment.';});on($('gpu49vendor'),'change',function(e){document.querySelectorAll('[data-vendor]').forEach(function(r){r.hidden=e.target.value!=='All'&&r.dataset.vendor!==e.target.value;});});
    on($('gpu49export'),'click',function(){if(!calculate())return;var rows=[['Item','Quantity','Unit'],['Accelerators',result.installed,'each'],['Compute servers',result.servers===null?'N/A':result.servers,'each'],['Compute racks',result.racks,'each'],['Leaf switches (estimate)',result.leafSwitches,'each'],['Spine switches (estimate)',result.spineSwitches,'each'],['Raw storage',result.storageRawTB,'TB']];var u=URL.createObjectURL(new Blob([rows.map(function(r){return r.join(',');}).join('\n')],{type:'text/csv'}));var a=document.createElement('a');a.href=u;a.download='wincomai-gpu-bom.csv';a.click();setTimeout(function(){URL.revokeObjectURL(u);},1000);});on($('gpu49print'),'click',function(){if(calculate())window.print();});on($('gpu49inquiry'),'click',function(){if(!calculate())return;try{sessionStorage.setItem('wincom-gpu49-inquiry',JSON.stringify(result));}catch(e){error.textContent='Browser storage unavailable; export the BOM or print the assessment.';return;}location.href=href({section:'contact',interest:'gpu-technology-center'});});calculate();}

  function detail(slug) {
    var p = BY_SLUG[slug];
    if (!p) return notFound();
    var g = GROUPS[p.group];
    var idx = PAGES.indexOf(p), prev = PAGES[(idx - 1 + PAGES.length) % PAGES.length], next = PAGES[(idx + 1) % PAGES.length];
    var kind = p.group === 'about' ? 'Region' : 'Capability';
    if (isGpuPage(p.slug)) kind = 'GPU Center';
    return '<section class="d-hero"><div class="wrap"><div>' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="' + href({ page: 'home' }) + '">Home</a><span>/</span><a href="' + href({ page: p.group === 'products' ? 'gpu-technology-center' : (BY_SLUG[p.group] ? p.group : 'home') }) + '">' + g.label + '</a><span>/</span><span aria-current="page">' + esc(p.short || p.title) + '</span></nav>' +
      '<span class="eyebrow reveal"><span class="dot"></span>' + (kind === 'GPU Center' ? 'GPU Center / ' + (p.group === 'products' ? 'Accelerator profile' : 'Overview') : kind + ' ' + (p.n < 10 ? '0' : '') + p.n + ' / ' + g.label) + '</span>' +
      '<h1 class="reveal" style="--rd:.06s">' + esc(p.title) + '</h1>' +
      '<p class="lead reveal" style="--rd:.12s">' + esc(p.lead) + '</p>' +
      '<div class="tags reveal" style="--rd:.16s">' + p.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<div class="actions reveal" style="--rd:.2s"><a class="btn" href="' + href({ section: 'contact', interest: p.slug }) + '">Discuss your requirements ' + icon('arrow') + '</a><a class="btn-ghost" href="' + href({ section: 'planner' }) + '">Open capacity planner</a></div></div>' +
      '<figure class="d-art reveal">' + (pagePhoto(slug)?projectPhoto(pagePhoto(slug),true)+'<figcaption>'+photoCaption(pagePhoto(slug))+'</figcaption>':artwork(p)+'<figcaption>Engineering illustration / '+esc(p.title)+'</figcaption>') + '</figure>' +
      '</div></section>' +

      (slug === 'gpu-technology-center' ? gpuHub() + gpuPhotos() : '') + deliveryDetail(p) + '<nav class="subnav" aria-label="On this page"><div class="wrap">' +
      [['d-overview', 'Overview'], ['d-focus', 'Focus areas'], ['d-usecases', 'Use cases']].concat(protosFor(slug).length ? [['d-prototypes', 'Prototypes']] : []).concat([['d-design', 'Design decisions'], ['d-roadmap', 'Roadmap'], ['d-deliverables', 'Deliverables'], ['d-faq', 'FAQ']]).map(function (x) { return '<a href="#' + x[0] + '" data-sub="' + x[0] + '">' + x[1] + '</a>'; }).join('') +
      '</div></nav>' +

      '<section class="sec" id="d-overview"><div class="wrap"><div class="overview">' +
      '<div class="reveal"><span class="eyebrow">A / Overview</span><p class="ov-text">' + esc(p.overview) + '</p>' +
      '<div class="actions" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:30px"><a class="btn-ghost" href="#d-deliverables">What you receive</a><a class="btn-ghost" href="#d-faq">Common questions</a></div></div>' +
      '<div class="consider reveal" style="--rd:.08s"><h3>Planning considerations</h3><dl>' +
      p.considerations.map(function (c, i) { return '<div><dt><b>0' + (i + 1) + '</b>' + esc(c[0]) + '</dt><dd>' + esc(c[1]) + '</dd></div>'; }).join('') +
      '</dl><p class="micro">Typical considerations for planning; final values depend on project assessment.</p></div>' +
      '</div></div></section>' +

      '<section class="sec band" id="d-focus"><div class="wrap">' +
      sectionHead('B', p.group === 'about' ? 'Regional engagement' : 'Engineering approach', 'From requirements <span class="grad">to architecture.</span>', 'The questions we work through together before any capacity is committed.') +
      '<div class="grid g2">' + p.focus.map(function (f, i) {
        return '<article class="card focus-card reveal" style="--rd:' + (i * 0.06) + 's"><span class="k">0' + (i + 1) + ' / FOCUS</span><h3>' + esc(f.t) + '</h3><p>' + esc(f.d) + '</p></article>';
      }).join('') + '</div></div></section>' +

      '<section class="sec" id="d-usecases"><div class="wrap">' +
      sectionHead('C', 'Use cases', 'Where this <span class="grad">delivers value.</span>', 'Typical situations where organizations engage WincomAI for ' + esc((p.short || p.title).toLowerCase()) + '.') +
      '<div class="grid g4">' + p.usecases.map(function (u, i) {
        return '<article class="card usecase reveal" style="--rd:' + (i * 0.06) + 's"><span class="uc-n">' + String.fromCharCode(65 + i) + '</span><h3>' + esc(u[0]) + '</h3><p>' + esc(u[1]) + '</p></article>';
      }).join('') + '</div></div></section>' +

      (protosFor(slug).length ? '<section class="sec band proto-strip" id="d-prototypes"><div class="wrap">' + sectionHead('D', 'Reference prototypes', 'See it in a <span class="grad">reference design.</span>', 'Interactive prototypes where ' + esc((p.short || p.title).toLowerCase()) + ' plays a central role. Explore their compute, power, cooling and network layers.') + '<div class="pcards n3">' + protosFor(slug).map(protoCard).join('') + '</div></div></section>' : '') +
      '<section class="sec" id="d-design"><div class="wrap">' +
      sectionHead(protosFor(slug).length ? 'E' : 'D', 'Design decisions', 'Make the trade-offs <span class="grad">explicit.</span>', 'Illustrative evaluation criteria to agree before procurement or deployment.') +
      '<div class="decision-grid">' + p.decisions.map(function(d,i){return '<article class="decision"><span class="eyebrow">0'+(i+1)+' / DECISION</span><h3>'+esc(d[0])+'</h3><p>'+esc(d[1])+'</p><strong>Validation evidence</strong><p>'+esc(d[2])+'</p></article>';}).join('')+'</div></div></section>' +

      '<section class="sec band" id="d-roadmap"><div class="wrap">' +
      sectionHead(protosFor(slug).length ? 'F' : 'E', 'Project roadmap', 'Plan. Design. <span class="grad">Validate. Scale.</span>', 'How an engagement typically progresses. Final scope, availability and specifications are subject to project assessment.') +
      '<div class="steps">' + STEPS.map(function (s, i) { return '<div class="step reveal" style="--rd:' + (i * 0.08) + 's"><h3>' + s.t + '</h3><p>' + esc(p.phases[i]) + '</p></div>'; }).join('') + '</div></div></section>' +

      '<section class="sec" id="d-deliverables"><div class="wrap"><div class="deliv">' +
      '<div class="reveal"><span class="eyebrow">' + (protosFor(slug).length ? 'G' : 'F') + ' / Deliverables</span><h2 style="margin:18px 0 28px">What you <span class="grad">receive.</span></h2><ul class="checks">' +
      p.deliverables.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul></div>' +
      '<aside class="deliv-card reveal" style="--rd:.08s"><span class="eyebrow">Start here</span><h3>Scope your ' + esc((p.short || p.title)) + ' project</h3><p>Share your workloads, timeline and constraints. We’ll respond with the right questions and a proposed planning path.</p>' +
      '<a class="btn" href="' + href({ section: 'contact', interest: p.slug }) + '">Request a consultation ' + icon('arrow') + '</a>' +
      '<a class="btn-ghost" href="' + href({ section: 'planner' }) + '">Estimate power &amp; racks</a></aside>' +
      '</div></div></section>' +

      '<section class="sec band" id="d-faq"><div class="wrap">' +
      sectionHead(protosFor(slug).length ? 'H' : 'G', 'FAQ', 'Common <span class="grad">questions.</span>', '') +
      '<div class="faq reveal">' + p.faqs.map(function (f, i) {
        return '<details' + (i === 0 ? ' open' : '') + '><summary>' + esc(f[0]) + '<i aria-hidden="true"></i></summary><p>' + esc(f[1]) + '</p></details>';
      }).join('') + '</div></div></section>' +

      '<section class="sec"><div class="wrap">' +
      sectionHead(protosFor(slug).length ? 'I' : 'H', 'Related', 'Explore <span class="grad">related capabilities.</span>', '') +
      '<div class="grid g3">' + p.related.map(function (s, i) { return capCard(BY_SLUG[s], i, false); }).join('') + '</div>' +
      '<div class="pager"><a href="' + href({ page: prev.slug }) + '"><small>← Previous</small><strong>' + esc(prev.title) + '</strong></a><a class="next" href="' + href({ page: next.slug }) + '"><small>Next →</small><strong>' + esc(next.title) + '</strong></a></div>' +
      '</div></section>' +

      '<section class="sec" style="padding-top:0"><div class="wrap"><div class="cta reveal"><div><span class="eyebrow">Next step</span><h2 style="margin-top:16px">Ready to scope <span class="grad">' + esc(p.short || p.title) + '?</span></h2><p>Share your workload, timeline and constraints. We’ll come back with the right questions and a planning path.</p></div>' +
      '<div class="actions"><a class="btn" href="' + href({ section: 'contact', interest: p.slug }) + '">Contact WincomAI ' + icon('arrow') + '</a>' + telLink('btn-ghost', 'Call ' + esc(SITE.phone)) + '</div></div></div></section>';
  }

  function notFound() {
    return '<section class="nf"><div class="wrap"><div class="code grad">404</div><h2>This rack is empty.</h2><p>The page you were looking for doesn’t exist or has moved.</p><div class="actions" style="justify-content:center;display:flex;gap:12px;margin-top:28px"><a class="btn" href="' + href({ page: 'home' }) + '">Back to home ' + icon('arrow') + '</a><a class="btn-ghost" href="' + href({ section: 'contact' }) + '">Contact us</a></div></div></section>';
  }

  var GPU_WORKSPACES = [
    ['gpu-catalog','Accelerator catalog','Compare NVIDIA and AMD reference accelerators and open individual product profiles.'],
    ['gpu-config','Cluster configurator','Size compute, memory, storage, power and preliminary equipment quantities.'],
    ['gpu-guidance','Engineering guidance','Review architecture, software, cooling, networking and acceptance requirements.'],
    ['gpu-design','AI factory design','Compare accelerator metrics and plan independent fabric rails and rack arrangements.'],
    ['factory-twin','Digital twin','Arrange racks and evaluate power, cooling and operating economics.'],
    ['campus-design','Campus designer','Model multiple halls, rack capacity and UPS redundancy.'],
    ['procurement-studio','Procurement studio','Build equipment schedules and track supplier quotations and purchase order drafts.']
  ];
  GPU_WORKSPACES.forEach(function(w){BY_SLUG[w[0]]={slug:w[0],title:w[1],overview:w[2],group:'technology',faqs:[]};});
  function isGpuPage(page) { return /^gpu-/.test(page) || (BY_SLUG[page] && BY_SLUG[page].group === 'products') || GPU_WORKSPACES.some(function (w) { return w[0] === page; }); }
  var GPU_WS_ART = {'gpu-catalog':['ws-catalog','gpu-technology-center'],'gpu-config':['ws-config','gpu-accelerated-computing'],'gpu-guidance':['ws-guidance','data-center-engineering'],'gpu-design':['ws-design','high-performance-computing'],'factory-twin':['ws-twin','operations-maintenance'],'campus-design':['ws-campus','hyperscale-development'],'procurement-studio':['ws-procure','equipment-procurement']};
  function gpuNav(page){return '<nav class="gpu-workspace-nav" aria-label="GPU Center workspaces"><div class="wrap"><a '+(page==='gpu-technology-center'?'aria-current="page" ':'')+'href="'+href({page:'gpu-technology-center'})+'">GPU Center overview</a>'+GPU_WORKSPACES.map(function(w){return '<a '+(page===w[0]?'aria-current="page" ':'')+'href="'+href({page:w[0]})+'">'+esc(w[1])+'</a>';}).join('')+'</div></nav>';}
  function gpuHub(){return gpuNav('gpu-technology-center')+'<section class="sec" id="gpu-center"><div class="wrap"><span class="eyebrow">AI FACTORY / TECHNOLOGY CENTER</span><h1>GPU Technology Center</h1><p class="lead">Explore accelerator platforms and engineer your AI infrastructure from cluster sizing to campus delivery.</p><div class="grid g4 gpu-cards gpu-ws">'+GPU_WORKSPACES.map(function(w,i){var a=GPU_WS_ART[w[0]]||[];return '<a class="card reveal" id="'+w[0]+'" data-tone="'+tone(a[1]||w[0])+'" style="--rd:'+(i*0.05).toFixed(2)+'s" href="'+href({page:w[0]})+'"><div class="top"><span class="icon">'+icon(a[1]||'gpu-technology-center')+'</span><span class="num">0'+(i+1)+'</span></div>'+(a[0]&&photoAvailable(a[0])?'<div class="card-art card-photo">'+projectPhoto(a[0])+'</div>':'')+'<h3>'+esc(w[1])+'</h3><p>'+esc(w[2])+'</p><span class="more">Open workspace '+icon('right')+'</span></a>';}).join('')+'<a class="card reveal proto-hub-card" data-tone="violet" href="'+href({page:'prototypes'})+'"><div class="top"><span class="icon">'+icon('scalable-capacity')+'</span><span class="num">08</span></div>'+(photoAvailable('podsite')?'<div class="card-art card-photo">'+projectPhoto('podsite')+'</div>':'')+'<h3>Data center prototypes</h3><p>See accelerators in context: '+PROTOS.length+' interactive facility prototypes, from a 120 kW tactical pod to a 50 MW AI campus, with power, cooling and network layers.</p><span class="more">Explore prototypes '+icon('right')+'</span></a></div></div></section>';}
  /* v4.51: accelerator photos for the catalog and product profiles. */
  var ACC_PHOTO = {'MI210':'acc-mi210','MI250X':'acc-mi250x','MI300X':'acc-mi300x','MI325X':'acc-mi325x','MI350X':'acc-mi350x','MI355X':'acc-mi355x','MI455X':'acc-mi455x','Rubin':'acc-rubin','A100 40GB':'acc-a100-40','A100 80GB':'acc-a100-80','H100 SXM':'acc-h100sxm','H100 PCIe':'acc-h100pcie','H200 SXM':'acc-h200sxm','H200 NVL':'acc-h200nvl','B200':'acc-b200','B300':'acc-b300','L40S':'acc-l40s','L4':'acc-l4'};
  function accPhotoCards() {
    var list = GPU49.filter(function (g) { return photoAvailable(ACC_PHOTO[g[0]]); });
    if (!list.length) return '';
    return '<div class="grid g4 gpu-cards acc-cards">' + list.map(function (g, i) {
      return '<a class="card reveal" data-tone="' + ['lime', 'ice', 'violet', 'amber'][i % 4] + '" style="--rd:' + (i * 0.04).toFixed(2) + 's" href="' + href({ page: gpuSlug(g) }) + '"><div class="top"><span class="icon">' + icon('gpu-technology-center') + '</span><span class="num">' + esc(g[2]) + '</span></div><div class="card-art card-photo">' + projectPhoto(ACC_PHOTO[g[0]]) + '</div><h3>' + esc(g[1] + ' ' + g[0]) + '</h3><p>' + g[3] + ' GB ' + esc(g[4]) + (g[5] == null ? '' : ' · ' + g[5] + ' TB/s') + ' · ' + g[6] + ' W · ' + esc(g[7]) + '</p><span class="more">View profile ' + icon('right') + '</span></a>';
    }).join('') + '</div>';
  }
  function gpuWorkspace(page){var w=GPU_WORKSPACES.find(function(x){return x[0]===page;});if(!w)return null;var html; if(page==='gpu-catalog'||page==='gpu-config'||page==='gpu-guidance'){var all=gpu49Html(),a=all.indexOf('<h3 id="gpu-catalog">'),b=all.indexOf('<h3 id="gpu-config">'),c=all.indexOf('<h3 id="gpu-guidance">');html='<section class="sec gpu49"><div class="wrap">'+(page==='gpu-catalog'?accPhotoCards()+all.slice(a,b)+'</div></section>':page==='gpu-config'?all.slice(b,c)+'</div></section>':all.slice(c));}else{html=({'gpu-design':gpu410Html,'factory-twin':twinHtml,'campus-design':campusHtml,'procurement-studio':procurementHtml})[page]();}return gpuNav(page)+'<section class="sec gpu-workspace-intro"><div class="wrap"><span class="eyebrow">GPU CENTER / ENGINEERING</span><h1>'+esc(w[1])+'</h1><p class="lead">'+esc(w[2])+'</p></div></section>'+html;}
  /* ======================================================================
   * 4.20 — Data center prototypes: isometric reference designs drawn as SVG.
   * Pure string renderers (Node pre-render + browser). Numbers come from twinModel().
   * ====================================================================== */
  var PROTO_BASE = { delta: 10, rate: 0.1, load: 75, cost: 0, price: 0, bill: 0, opex: 0 };
  var PROTOS = [
    { id: 'pod', code: 'WAI-PR-01', name: 'Modular AI Pod', tag: 'Prefabricated · enterprise and edge', tone: 'lime',
      summary: 'Factory-built compute, power and cooling modules on a prepared pad, for organizations that need private AI capacity quickly.',
      photo: 'podsite', halls: 1, inputs: { racks: 12, cols: 6, kw: 80, pue: 1.25, liquid: 75, ups: 500, cdu: 400, gpu: 32 },
      facts: ['Two prefabricated compute modules, six racks each', 'Direct-to-chip liquid cooling with rear-door heat exchangers', 'Skid-mounted UPS, switchgear and standby generator', 'Expands module by module on the same pad'],
      fit: 'Enterprise AI, inference at the edge, secure on-premises training' },
    { id: 'hall', code: 'WAI-PR-02', name: 'AI Factory Hall', tag: 'Rack-scale liquid-cooled hall', tone: 'ice',
      summary: 'A single high-density hall built around 72-GPU rack-scale systems, with a CDU gallery, dedicated power room and heat-rejection yard.',
      photo: 'aihall', halls: 1, inputs: { racks: 64, cols: 8, kw: 132, pue: 1.2, liquid: 85, ups: 1500, cdu: 1500, gpu: 72 },
      facts: ['Eight rows of eight rack-scale systems in contained aisles', 'CDU gallery on the secondary liquid loop', 'Power room with UPS lineup and medium-voltage switchgear', 'Dry coolers and chillers in an adjacent mechanical yard'],
      fit: 'GPU cloud, foundation-model training, national research compute' },
    { id: 'campus', code: 'WAI-PR-03', name: 'Hyperscale AI Campus', tag: 'Multi-hall, utility-scale', tone: 'violet',
      summary: 'Four identical AI factory halls on one site, sharing a utility substation, central cooling plant and diverse fiber routes, delivered in phases.',
      photo: 'aicampus', halls: 4, inputs: { racks: 96, cols: 12, kw: 132, pue: 1.2, liquid: 85, ups: 2500, cdu: 1500, gpu: 72 },
      facts: ['Four halls built in phases against utility capacity', 'On-site substation with redundant utility feeds', 'Central plant with shared heat rejection', 'Two diverse fiber entries into a campus network core'],
      fit: 'Hyperscale and sovereign AI programs, multi-tenant GPU campuses' },
    { id: 'tactical', code: 'WAI-PR-04', name: 'Tactical Mobile Pod', tag: 'Containerized · transportable', tone: 'amber', status: 'Deployable now', frontier: true,
      summary: 'A two-trailer AI compute node (compute container, power trailer, cooling skid and SATCOM terminal) that sets up in hours for defense, disaster response and remote industrial sites.',
      photo: 'tacticalpod', halls: 1, inputs: { racks: 4, cols: 4, kw: 30, pue: 1.3, liquid: 60, ups: 100, cdu: 100, gpu: 16 },
      facts: ['Compute container with liquid-cooled GPU racks and an in-container CDU', 'Power trailer with generator, UPS and distribution; runs on shore power or fuel', 'Self-contained cooling skid rated for hot, dusty climates', 'SATCOM and fiber options for disconnected, intermittent or limited networks'],
      fit: 'Defense and the tactical edge, disaster recovery, remote mining and energy sites, temporary or surge capacity' },
    { id: 'floating', code: 'WAI-PR-05', name: 'Floating Data Center', tag: 'Port-side barge · water-cooled', tone: 'ice', status: 'Proven niche', frontier: true,
      summary: 'An AI data hall built on a moored barge, cooled by the water beneath it and fed by shore power and fiber, for ports and waterfront cities short on land and grid-ready sites.',
      photo: 'floatingdc', halls: 1, inputs: { racks: 40, cols: 8, kw: 132, pue: 1.15, liquid: 90, ups: 1500, cdu: 1500, gpu: 72 },
      facts: ['Barge-mounted AI data hall with contained rack rows', 'Closed-loop heat exchangers rejecting heat to seawater or river water', 'Shore power substation and standby generation on the quay', 'Built in a shipyard in parallel with port works; relocatable'],
      fit: 'Port cities, island economies, Gulf and coastal sites with limited land',
      note: 'Discharge temperature limits and marine permits govern the design.' },
    { id: 'orbital', code: 'WAI-PR-06', name: 'Orbital Compute Node', tag: 'Satellite with a ground station link', tone: 'violet', status: 'In development · target 2030', frontier: true,
      summary: 'A satellite that runs GPUs on solar power, sheds its heat into space and sends results to a ground station over laser and radio links. WincomAI is preparing it now for first delivery in 2030, starting with processing satellite data in orbit and scaling to larger AI workloads as launch costs fall.',
      facts: ['Solar arrays in a sun-synchronous orbit for near-continuous power', 'Radiator panels reject heat to space, with no water or air cooling', 'Optical inter-satellite links and an RF/optical ground link', 'Ground station with an edge pod for downlink processing and operations'],
      fit: 'Earth-observation and satellite data processing first; larger AI workloads only if launch costs fall substantially',
      photo: 'orbconst', gallery: ['orbitalnode', 'orbital2', 'orbital3', 'orbnight', 'orbatlas', 'orbclose', 'orbhelios'], line: '32 GPUs per satellite · ~40 kW of solar power',
      specs: [['Node power', '~40 kW solar'], ['GPUs per node', '32'], ['Heat rejection', 'Radiative'], ['Ground edge pod', '0.16 MW IT'], ['Readiness', 'In development · target 2030']],
      basis: 'Each satellite carries 32 GPUs on about 40 kW of solar power, paired with a 160 kW ground edge pod (8 racks at 20 kW) that receives and serves the results. Final specifications will be set through launch, radiation and thermal qualification on the path to 2030 delivery.' }
  ];
  PROTOS.forEach(function (p) { if (!p.status) p.status = p.id === 'campus' ? 'Phased program' : 'Deployable now'; });
  function protoModel(p) {
    if (!p.inputs) return null;
    var x = {}; Object.keys(PROTO_BASE).forEach(function (k) { x[k] = PROTO_BASE[k]; }); Object.keys(p.inputs).forEach(function (k) { x[k] = p.inputs[k]; });
    var m = twinModel(x), h = p.halls;
    return { halls: h, racks: m.racks * h, kw: m.racks ? x.kw : 0, gpus: m.gpus * h, it: m.it * h, facility: m.facility * h, liquid: m.liquidHeat * h, flow: m.flow * h, ups: m.upsUnits * h, cdu: m.cduUnits * h, energy: m.energy * h, perHall: m };
  }
  function protoSpecs(p) {
    if (p.specs) return p.specs;
    var m = protoModel(p), mw = function (kw) { return kw < 1000 ? Math.round(kw).toLocaleString('en-US') + ' k' : (kw / 1000).toLocaleString('en-US', { maximumFractionDigits: kw < 10000 ? 2 : 1 }) + ' M'; };
    return [['IT load', mw(m.it) + 'W'], ['Facility load', mw(m.facility) + 'W'], ['GPU positions', m.gpus.toLocaleString('en-US')], ['Compute racks', m.racks.toLocaleString('en-US')],
      ['Rack density', m.kw + ' kW'], ['Liquid heat capture', mw(m.liquid) + 'W'], ['Coolant flow', Math.round(m.flow / 60).toLocaleString('en-US') + ' L/s'], ['UPS modules (N)', m.ups.toLocaleString('en-US')],
      ['CDUs (N)', m.cdu.toLocaleString('en-US')], ['Annual energy', (m.energy / 1e6).toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' GWh']];
  }

  /* Isometric scene builder. x → right-down, y → left-down, z → up. */
  function isoScene(S) {
    var items = [], top = [], minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    function P(x, y, z) { var a = (x - y) * 0.866 * S, b = (x + y) * 0.5 * S - z * S; if (a < minX) minX = a; if (a > maxX) maxX = a; if (b < minY) minY = b; if (b > maxY) maxY = b; return a.toFixed(1) + ' ' + b.toFixed(1); }
    function poly(pts, cls) { return '<path class="' + cls + '" d="M' + pts.map(function (q) { return P(q[0], q[1], q[2]); }).join('L') + 'Z"/>'; }
    var api = {
      slab: function (x, y, w, d, cls) { items.push({ k: -1e6 + items.length, s: poly([[x, y, 0], [x + w, y, 0], [x + w, y + d, 0], [x, y + d, 0]], cls || 'slab') }); },
      box: function (o) {
        var x = o.x, y = o.y, z = o.z || 0, w = o.w, d = o.d, h = o.h, s = '<g class="k-' + o.kind + '" data-l="' + o.layer + '">' +
          poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], 'l') +
          poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], 'r') +
          poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], 't');
        var i;
        if (o.units > 1) { s += '<path class="sep" d="'; for (i = 1; i < o.units; i++) { var sx = x + w * i / o.units; s += 'M' + P(sx, y + d, z + h * 0.06) + 'L' + P(sx, y + d, z + h * 0.94); } s += '"/>'; }
        if (o.leds) { for (i = 0; i < o.units; i++) { var lx = x + w * (i + 0.5) / o.units, q = P(lx, y + d, z + h * 0.72).split(' '), q2 = P(lx, y + d, z + h * 0.45).split(' '); s += '<circle class="led d' + (i % 4) + '" cx="' + q[0] + '" cy="' + q[1] + '" r="' + (S * 0.13).toFixed(1) + '"/><circle class="led d' + ((i + 2) % 4) + '" cx="' + q2[0] + '" cy="' + q2[1] + '" r="' + (S * 0.13).toFixed(1) + '"/>'; } }
        if (o.fans) { for (i = 0; i < o.fans; i++) { var fq = P(x + w * (i + 0.5) / o.fans, y + d / 2, z + h).split(' '); s += '<ellipse class="fan" cx="' + fq[0] + '" cy="' + fq[1] + '" rx="' + (Math.min(w / o.fans, d) * 0.36 * S).toFixed(1) + '" ry="' + (Math.min(w / o.fans, d) * 0.21 * S).toFixed(1) + '"/>'; } }
        items.push({ k: (o.key != null ? o.key : x + w / 2 + y + d / 2 + z * 0.5), s: s + '</g>' });
      },
      shell: function (x, y, w, d, h, roofLift, z0) {
        var b = z0 || 0; if (b) { var P0 = P; P = function (a, c, e) { return P0(a, c, e + b); }; }
        items.push({ k: -5e5 + items.length, s: poly([[x, y, 0], [x + w, y, 0], [x + w, y + d, 0], [x, y + d, 0]], 'floor') + '<path class="wall" d="M' + P(x, y + d, 0) + 'L' + P(x, y, 0) + 'L' + P(x + w, y, 0) + 'M' + P(x, y, 0) + 'L' + P(x, y, h) + 'M' + P(x, y + d, 0) + 'L' + P(x, y + d, h) + 'M' + P(x + w, y, 0) + 'L' + P(x + w, y, h) + 'M' + P(x, y + d, h) + 'L' + P(x, y, h) + 'L' + P(x + w, y, h) + '"/>' });
        top.push('<path class="wall" d="M' + P(x + w, y + d, 0) + 'L' + P(x + w, y + d, h) + 'M' + P(x, y + d, 0) + 'L' + P(x + w, y + d, 0) + 'L' + P(x + w, y, 0) + 'M' + P(x, y + d, h) + 'L' + P(x + w, y + d, h) + 'L' + P(x + w, y, h) + '"/>');
        top.push('<g class="roof" style="--dz:' + (roofLift * S) + 'px">' + poly([[x, y, h + roofLift], [x + w, y, h + roofLift], [x + w, y + d, h + roofLift], [x, y + d, h + roofLift]], 'rf') + '</g>');
        if (b) P = P0;
      },
      dish: function (x, y, z, r, layer, key) {
        var c = P(x, y, z).split(' '), m = P(x, y, 0).split(' ');
        items.push({ k: key != null ? key : x + y + 0.5, s: '<g class="k-dish" data-l="' + layer + '"><path class="mast" d="M' + m.join(' ') + 'L' + c.join(' ') + '"/><ellipse class="dsh" cx="' + c[0] + '" cy="' + c[1] + '" rx="' + (r * S).toFixed(1) + '" ry="' + (r * S * 0.55).toFixed(1) + '" transform="rotate(-28 ' + c[0] + ' ' + c[1] + ')"/><circle class="feed" cx="' + c[0] + '" cy="' + c[1] + '" r="' + (S * 0.18).toFixed(1) + '"/></g>' });
      },
      flow: function (layer, pts, cls) { top.push('<path class="fl ' + (cls || layer) + '" data-l="' + layer + '" d="M' + pts.map(function (q) { return P(q[0], q[1], q[2]); }).join('L') + '"/>'); },
      spot: function (n, x, y, z, layer) { var q = P(x, y, z).split(' '); top.push('<g class="hs" data-l="' + layer + '" data-hs="' + n + '"><circle cx="' + q[0] + '" cy="' + q[1] + '" r="8.5"/><text x="' + q[0] + '" y="' + (Number(q[1]) + 3.6).toFixed(1) + '">' + n + '</text></g>'); },
      render: function (label) {
        items.sort(function (a, b) { return a.k - b.k; });
        var pad = S * 2.5, vb = [minX - pad, minY - pad, maxX - minX + pad * 2, maxY - minY + pad * 2].map(function (v) { return v.toFixed(0); }).join(' ');
        return '<svg class="pv" viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(label) + '">' + items.map(function (i) { return i.s; }).join('') + top.join('') + '<text class="svg-copy" x="' + (maxX + pad * .6).toFixed(0) + '" y="' + (maxY + pad * .75).toFixed(0) + '" text-anchor="end" font-size="' + (S * .62).toFixed(1) + '">© 2026 WincomAI Datacenter. All rights reserved.</text></svg>';
      }
    };
    return api;
  }
  function rackRows(sc, x0, y0, rows, perRow, pitch, deep, z) {
    for (var r = 0; r < rows; r++) sc.box({ kind: 'rack', layer: 'compute', x: x0, y: y0 + r * pitch, z: z || 0, w: perRow * 1.2, d: deep || 1.2, h: 2.4, units: perRow, leds: true });
  }
  function equipRow(sc, kind, layer, n, x, y, w, d, h, gap, fans) {
    for (var i = 0; i < n; i++) sc.box({ kind: kind, layer: layer, x: x + i * (w + gap), y: y, w: w, d: d, h: h, fans: fans });
  }
  /* Hotspots: [label, layer, detail, x, y, z] */
  var PROTO_SPOTS = {
    pod: [['Compute modules', 'compute', 'Two prefabricated modules, six liquid-cooled racks each, with in-row CDUs and contained hot aisles.', 8.5, 4.2, 3.4],
      ['Power skid', 'power', 'Utility transformer, switchgear and skid-mounted UPS sized to the module load, with room for an N+1 module.', 23, 3.3, 2.8],
      ['Standby generator', 'power', 'Diesel or HVO standby generation with automatic transfer; sized to the critical load.', 22.5, 9.8, 3],
      ['Heat rejection', 'cooling', 'Adiabatic dry coolers reject liquid-loop heat; fans step with load to hold supply temperature.', 23.5, 15.2, 2.2],
      ['Network and security', 'network', 'Fiber entry, firewall and fabric spine in a secured cabinet, with diverse carrier paths.', 9.5, 16.1, 2.8]],
    hall: [['Compute hall', 'compute', '64 rack-scale systems in eight contained rows; 72 GPUs per rack on an NVLink-class domain.', 12, 12, 3],
      ['CDU gallery', 'cooling', 'Coolant distribution units isolate the facility water loop from the technology cooling loop.', 21.5, 9, 2.6],
      ['Power room', 'power', 'UPS lineup, battery strings and low-voltage switchgear feeding rack busway.', 31, 6, 2.8],
      ['Substation and generators', 'power', 'Medium-voltage intake, step-down transformers and standby generators.', 50, 14, 3.2],
      ['Mechanical yard', 'cooling', 'Dry coolers and trim chillers reject heat from the facility water loop.', 22, -9.5, 2.4],
      ['Meet-me room', 'network', 'Diverse fiber entries terminate here before the spine-leaf and InfiniBand or Ethernet fabric.', 2.5, 25.5, 3]],
    campus: [['Phase 1 hall (cutaway)', 'compute', '96 rack-scale systems per hall; this hall is drawn with its roof lifted.', 50, 35, 3],
      ['Halls 2–4', 'compute', 'Identical halls built in phases as utility capacity and demand are confirmed.', 15, 10, 8],
      ['Utility substation', 'power', 'High-voltage intake with redundant feeds and main transformers serving every hall.', -12, 22, 4],
      ['Central cooling plant', 'cooling', 'Shared heat rejection and pumping for the facility water loop across all halls.', 74, 8, 3.6],
      ['Diverse fiber entries', 'network', 'Two physically separate fiber routes feed a campus network core.', 30, 50, 1.5]],
    tactical: [['Compute container', 'compute', 'Four liquid-cooled GPU racks and a network rack in a ruggedized container, shock-mounted for transport.', 8, 3.2, 4.6],
      ['Power trailer', 'power', 'Generator, UPS and power distribution on one trailer; connects to grid or shore power when available.', 8, 9.4, 4.4],
      ['Fuel storage', 'power', 'Day tank or fuel bladder sized for the mission endurance target.', 19.5, 9.5, 1.6],
      ['Cooling skid', 'cooling', 'Packaged chiller and dry cooler serving the container CDU, rated for high ambient temperatures.', 19, 3.3, 3],
      ['SATCOM terminal', 'network', 'Satellite and line-of-sight links with encrypted backhaul for disconnected, intermittent or limited networks.', 24.8, 3.8, 6.2]],
    floating: [['Barge data hall', 'compute', '40 rack-scale systems in five contained rows on the main deck.', 18, 12, 6],
      ['Water heat exchangers', 'cooling', 'Closed-loop exchangers transfer heat to the surrounding water; the IT loop never touches it.', 38, 6, 5],
      ['Shore power', 'power', 'Quay-side substation and standby generators feed the barge through flexible cable connections.', -8, 9, 5.2],
      ['Barge power room', 'power', 'UPS and switchgear on the deck, close to the data hall.', 38, 16, 5.6],
      ['Shore fiber', 'network', 'Diverse fiber routes land on the quay and cross to the barge.', -8, 28, 4.6]],
    orbital: [['Compute satellite', 'compute', 'A radiation-tolerant GPU payload in the satellite bus; processes data in orbit before downlink.', 20, 3.5, 23],
      ['Solar arrays', 'power', 'Large arrays in a sun-synchronous orbit provide near-continuous power with small batteries.', 11, 3.5, 20.8],
      ['Radiator panels', 'cooling', 'Heat leaves only as infrared radiation, so radiator area limits how much compute each node can carry.', 20, -1.4, 26.4],
      ['Optical links', 'network', 'Laser links connect nodes to each other and to the ground at high bandwidth.', 12, 5, 13],
      ['Ground station and edge pod', 'network', 'Tracking antenna and an edge pod that runs ground processing, operations and security.', 7, 7, 6]]
  };
  function protoScene(id) {
    var sc, i;
    if (id === 'pod') {
      sc = isoScene(15);
      sc.slab(-1, -1, 33, 20);
      [2, 9].forEach(function (y) { sc.shell(2, y, 13, 4.4, 3.2, 1.6); rackRows(sc, 3, y + 1.6, 1, 6, 0); sc.box({ kind: 'cdu', layer: 'cooling', x: 11.6, y: y + 1.4, w: 1.6, d: 1.6, h: 2.4 }); });
      sc.box({ kind: 'pwr', layer: 'power', x: 27, y: 2, w: 3, d: 3, h: 2.4 });
      sc.box({ kind: 'pwr', layer: 'power', x: 22, y: 2.4, w: 3.6, d: 2.2, h: 2.4, units: 3 });
      sc.box({ kind: 'pwr', layer: 'power', x: 17, y: 2.4, w: 4, d: 2.2, h: 2.4, units: 2 });
      sc.box({ kind: 'gen', layer: 'power', x: 19, y: 8.6, w: 6.5, d: 2.6, h: 2.6 });
      equipRow(sc, 'cool', 'cooling', 2, 18, 14, 5, 2.6, 1.8, 1, 3);
      sc.box({ kind: 'net', layer: 'network', x: 8, y: 14.6, w: 3, d: 1.6, h: 2.4, units: 2 });
      sc.flow('power', [[28.5, 3.5, 2.4], [28.5, 3.5, 4], [16, 3.5, 4], [16, 4.2, 4], [15, 4.2, 3.2]]);
      sc.flow('power', [[16, 4.2, 4], [16, 11.2, 4], [15, 11.2, 3.2]]);
      sc.flow('power', [[22.2, 8.6, 2.6], [22.2, 5, 4]]);
      sc.flow('cooling', [[20.5, 14, 1.8], [20.5, 14, 3.9], [16.4, 14, 3.9], [16.4, 6.2, 3.9], [13.2, 6.2, 3.6]], 'cs');
      sc.flow('cooling', [[16.4, 13.2, 3.9], [13.2, 13.2, 3.6]], 'cs');
      sc.flow('cooling', [[26.5, 14, 1.8], [26.5, 14, 4.4], [17.2, 14, 4.4], [17.2, 7, 4.4], [13.2, 7, 3.8]], 'cr');
      sc.flow('network', [[9.5, 14.6, 2.4], [9.5, 13.4, 2.8], [9.5, 6.4, 2.8]]);
      sc.flow('network', [[4, 19, 0.1], [8, 15.6, 0.1]]);
    } else if (id === 'hall') {
      sc = isoScene(10);
      sc.slab(-8, -14, 66, 49);
      sc.shell(0, 0, 44, 28, 7, 5);
      rackRows(sc, 4, 3, 8, 8, 2.9);
      var m = protoModel(PROTOS[1]).perHall;
      for (i = 0; i < Math.min(m.cduUnits, 8); i++) sc.box({ kind: 'cdu', layer: 'cooling', x: 19.5, y: 3 + i * 2.9, w: 1.8, d: 1.8, h: 2.2 });
      for (i = 0; i < Math.min(m.upsUnits, 8); i++) sc.box({ kind: 'pwr', layer: 'power', x: 26 + (i % 4) * 3.2, y: 3 + Math.floor(i / 4) * 4.5, w: 2.4, d: 1.4, h: 2.4, units: 2 });
      sc.box({ kind: 'pwr', layer: 'power', x: 26, y: 13, w: 12.4, d: 1.4, h: 2.4, units: 8 });
      sc.box({ kind: 'bat', layer: 'power', x: 26, y: 17.5, w: 12.4, d: 4, h: 2, units: 6 });
      sc.box({ kind: 'net', layer: 'network', x: 1, y: 23, w: 3, d: 4, h: 2.4, units: 3 });
      equipRow(sc, 'cool', 'cooling', 5, 4, -11, 6, 3, 2, 1.4, 3);
      equipRow(sc, 'pwr', 'power', 2, 48, 1, 4, 4, 3, 2);
      for (i = 0; i < 4; i++) sc.box({ kind: 'gen', layer: 'power', x: 48, y: 11 + i * 4.2, w: 6, d: 2.6, h: 2.6, key: 66 + i * 4 });
      sc.flow('power', [[50, 3, 3], [50, 3, 8], [32, 3, 8], [32, 4, 5.5]]);
      sc.flow('power', [[32, 14, 5.5], [32, 14, 8], [16, 14, 8], [16, 3, 8], [16, 3, 3.2]]);
      sc.flow('power', [[51, 12, 2.6], [51, 7, 8]]);
      sc.flow('cooling', [[7, -8, 2], [7, -1, 6.4], [20.4, -1, 6.4], [20.4, 3, 2.2]], 'cs');
      sc.flow('cooling', [[20.4, 3, 6.4], [20.4, 23.4, 6.4]], 'cs');
      sc.flow('cooling', [[18.5, 4, 6], [18.5, 24, 6]], 'cr');
      sc.flow('cooling', [[29, -8, 2], [29, -1.6, 6], [22.4, -1.6, 6], [22.4, 3.9, 2.2]], 'cr');
      sc.flow('network', [[-7, 25, 0.1], [1, 25, 0.1]]);
      sc.flow('network', [[2.5, 23, 2.4], [2.5, 23, 6.6], [2.5, 3.5, 6.6], [4, 3.5, 6.6]]);
      sc.flow('network', [[2.5, 20.9, 6.6], [12, 20.9, 6.6], [12, 3.6, 6.6]]);
    } else if (id === 'tactical') {
      sc = isoScene(16);
      sc.slab(-1, -2, 31, 16);
      [2, 8].forEach(function (y) { sc.box({ kind: 'chassis', layer: 'base', x: 1.5, y: y, z: 0.7, w: 13, d: 2.8, h: 0.35 }); [2.4, 3.6, 11.6, 12.8].forEach(function (wx) { sc.box({ kind: 'wheel', layer: 'base', x: wx, y: y + 0.1, w: 0.9, d: 2.6, h: 0.7, key: y + wx * 0.01 - 1 }); }); });
      sc.shell(2, 2.1, 12, 2.6, 2.8, 1.4, 1.05);
      rackRows(sc, 2.6, 2.9, 1, 4, 0, 1.1, 1.05);
      sc.box({ kind: 'cdu', layer: 'cooling', x: 8.2, y: 2.8, z: 1.05, w: 1.4, d: 1.2, h: 2.2 });
      sc.box({ kind: 'net', layer: 'network', x: 10.2, y: 2.8, z: 1.05, w: 1.2, d: 1.2, h: 2.2, units: 1, leds: true });
      sc.box({ kind: 'gen', layer: 'power', x: 2, y: 8.1, z: 1.05, w: 6.2, d: 2.6, h: 2.4 });
      sc.box({ kind: 'pwr', layer: 'power', x: 9, y: 8.1, z: 1.05, w: 5, d: 2.6, h: 2.2, units: 3 });
      sc.box({ kind: 'cool', layer: 'cooling', x: 17, y: 2, w: 4.4, d: 2.6, h: 1.9, fans: 2 });
      sc.box({ kind: 'fuel', layer: 'power', x: 17, y: 8, w: 5, d: 3, h: 0.8 });
      sc.box({ kind: 'net', layer: 'network', x: 24, y: 3, w: 1.6, d: 1.6, h: 1.1 });
      sc.dish(24.8, 3.8, 4.4, 1.6, 'network', 40);
      sc.flow('power', [[11.5, 8.1, 3.25], [11.5, 8.1, 4.6], [11.5, 4.7, 4.6], [11.5, 4.7, 3.85]]);
      sc.flow('power', [[19.5, 8, 0.8], [19.5, 8, 1.4], [8.2, 8.6, 3.45]]);
      sc.flow('cooling', [[18.2, 2, 1.9], [18.2, 2, 3.2], [14.6, 3, 3.2], [9.6, 3, 3.2]], 'cs');
      sc.flow('cooling', [[20.2, 2, 1.9], [20.2, 1.6, 3.7], [14.6, 1.6, 3.7], [9, 2.8, 3.7]], 'cr');
      sc.flow('network', [[24.8, 3.8, 0.3], [14.4, 3.6, 0.3], [14, 3.6, 1.4]]);
      sc.flow('network', [[24.8, 3.8, 4.6], [31, -3, 13]]);
    } else if (id === 'floating') {
      sc = isoScene(9);
      sc.slab(-14, -10, 72, 52, 'water');
      sc.box({ kind: 'quay', layer: 'base', x: -14, y: -10, w: 10, d: 52, h: 1.2, key: -1000 });
      sc.box({ kind: 'hull', layer: 'base', x: 2, y: 2, z: -0.6, w: 44, d: 24, h: 2.4, key: -900 });
      sc.shell(6, 4, 26, 20, 5, 3, 1.8);
      rackRows(sc, 8, 6.5, 5, 8, 3.4, 1.2, 1.8);
      for (i = 0; i < 3; i++) sc.box({ kind: 'cool', layer: 'cooling', x: 35 + i * 3.4, y: 4.5, z: 1.8, w: 2.6, d: 3, h: 2.2, units: 2 });
      sc.box({ kind: 'pwr', layer: 'power', x: 35, y: 13, z: 1.8, w: 9, d: 5, h: 3, units: 4 });
      sc.box({ kind: 'pwr', layer: 'power', x: -12, y: 4, z: 1.2, w: 6, d: 5, h: 3.2, units: 2 });
      sc.box({ kind: 'gen', layer: 'power', x: -12, y: 12, z: 1.2, w: 6, d: 2.6, h: 2.6 });
      sc.box({ kind: 'gen', layer: 'power', x: -12, y: 16, z: 1.2, w: 6, d: 2.6, h: 2.6 });
      sc.box({ kind: 'net', layer: 'network', x: -12, y: 26, z: 1.2, w: 3, d: 3, h: 2.4, units: 2 });
      sc.flow('power', [[-9, 6.5, 4.4], [-3, 6.5, 6], [2, 8, 5.6], [36, 15.5, 6.2], [39.5, 15.5, 4.8]]);
      sc.flow('power', [[36, 15.5, 6.2], [32, 15, 7.4], [20, 15, 7.4], [20, 15, 6.8]]);
      sc.flow('cooling', [[36.3, 4.5, 4], [36.3, 3, 7.6], [26, 3, 7.6], [26, 6, 6.8]], 'cs');
      sc.flow('cooling', [[40, 7.5, 1.8], [40, 26, 1.6], [40, 30, -0.2], [40, 34, -0.2]], 'cs');
      sc.flow('cooling', [[43.5, 7.5, 1.8], [43.5, 26, 1.6], [43.5, 31, -0.2], [43.5, 37, -0.2]], 'cr');
      sc.flow('network', [[-10.5, 27.5, 3.6], [-3, 24, 5], [2, 22, 5], [8, 20, 6.8]]);
    } else if (id === 'orbital') {
      sc = isoScene(12);
      sc.slab(-2, -2, 42, 26);
      sc.box({ kind: 'net', layer: 'network', x: 5.6, y: 5.6, w: 2.4, d: 2.4, h: 1.2 });
      sc.dish(6.8, 6.8, 5.2, 2.6, 'network', 20);
      sc.shell(14, 9, 12, 7, 3, 2);
      rackRows(sc, 15, 10.5, 2, 4, 2.6, 1.1);
      sc.box({ kind: 'cdu', layer: 'cooling', x: 21.4, y: 10.4, w: 1.4, d: 4, h: 2.2, units: 2 });
      sc.box({ kind: 'pwr', layer: 'power', x: 29, y: 9, w: 4, d: 3, h: 2.2, units: 2 });
      sc.box({ kind: 'cool', layer: 'cooling', x: 29, y: 14, w: 5, d: 2.4, h: 1.6, fans: 2 });
      sc.box({ kind: 'rad', layer: 'cooling', x: 18.4, y: -1.6, z: 18.4, w: 3.2, d: 0.2, h: 7.5, units: 4, key: 900 });
      sc.box({ kind: 'solar', layer: 'power', x: 5, y: 2.6, z: 20.6, w: 12.4, d: 2, h: 0.18, units: 6, key: 901 });
      sc.box({ kind: 'solar', layer: 'power', x: 22.6, y: 2.6, z: 20.6, w: 12.4, d: 2, h: 0.18, units: 6, key: 903 });
      sc.box({ kind: 'sat', layer: 'compute', x: 18, y: 2, z: 19, w: 4.6, d: 3.2, h: 3.4, units: 3, leds: true, key: 902 });
      sc.flow('network', [[19.6, 5.2, 19.8], [7.4, 7.2, 5.6]]);
      sc.flow('network', [[22.6, 2.4, 22.4], [38, -12, 30]]);
      sc.flow('network', [[6.8, 6.8, 0.3], [6.8, 12, 0.3], [14, 12, 0.3]]);
      sc.flow('power', [[31, 9, 2.2], [31, 7.5, 3.6], [24, 7.5, 3.6], [24, 9, 3]]);
      sc.flow('cooling', [[29, 15.2, 1.6], [27, 15.2, 2.6], [22.8, 13, 2.2]], 'cs');
    } else {
      sc = isoScene(6);
      sc.slab(-20, -8, 104, 64);
      sc.slab(-20, 24, 104, 3, 'road'); sc.slab(32, -8, 3, 64, 'road');
      [[0, 0], [38, 0], [0, 30]].forEach(function (o) {
        sc.box({ kind: 'bldg', layer: 'compute', x: o[0], y: o[1], w: 30, d: 20, h: 7, units: 6 });
        for (i = 0; i < 5; i++) sc.box({ kind: 'cool', layer: 'cooling', x: o[0] + 2 + i * 5.4, y: o[1] + 3, w: 4.4, d: 3, h: 1.4, z: 7, fans: 2, key: o[0] + o[1] + 25.1 + i * 0.01 });
      });
      sc.shell(38, 30, 30, 20, 7, 6);
      rackRows(sc, 41, 32.5, 8, 12, 2.1, 1.1);
      sc.box({ kind: 'cdu', layer: 'cooling', x: 57, y: 32.5, w: 2, d: 15, h: 2.2, units: 6 });
      sc.box({ kind: 'pwr', layer: 'power', x: 61, y: 32.5, w: 5, d: 15, h: 2.4, units: 6 });
      equipRow(sc, 'pwr', 'power', 3, -16, 4, 4, 4, 3.4, 2);
      sc.box({ kind: 'pwr', layer: 'power', x: -16, y: 12, w: 16 * 0.9, d: 6, h: 2.4, units: 4, key: -2 });
      sc.box({ kind: 'cool', layer: 'cooling', x: 72, y: 2, w: 9, d: 14, h: 3.4, units: 3, fans: 3 });
      sc.box({ kind: 'net', layer: 'network', x: 26, y: 47, w: 5, d: 4, h: 2.4, units: 2, key: 82 });
      sc.flow('power', [[-10, 6, 3.4], [-10, 6, 9], [15, 6, 9], [15, 6, 7]]);
      sc.flow('power', [[0, 9, 9], [36, 9, 9], [36, 10, 9], [53, 10, 9], [53, 10, 7]]);
      sc.flow('power', [[-4, 9, 9], [-4, 37, 9], [0, 37, 7]]);
      sc.flow('power', [[36, 10, 9], [36, 40, 9], [53, 40, 9]]);
      sc.flow('cooling', [[72, 9, 3.4], [70, 9, 9.5], [70, 28, 9.5], [64, 28, 9.5], [58, 33, 6]], 'cs');
      sc.flow('cooling', [[70, 9, 9.5], [68, 6, 9.5], [68, 6, 7]], 'cs');
      sc.flow('cooling', [[72, 12, 3.4], [71, 12, 10.5], [71, 27, 10.5], [32, 27, 10.5], [15, 27, 10.5], [15, 30, 7]], 'cr');
      sc.flow('network', [[18, 56, 0.1], [28, 51, 0.1]]);
      sc.flow('network', [[84, 56, 0.1], [36, 56, 0.1], [31, 51, 0.1]]);
      sc.flow('network', [[28.5, 47, 2.4], [28.5, 47, 9.6], [28.5, 25.5, 9.6], [15, 25.5, 9.6], [15, 20, 7]]);
      sc.flow('network', [[28.5, 25.5, 9.6], [53, 25.5, 9.6], [53, 20, 7]]);
      sc.flow('network', [[28.5, 40, 9.6], [38, 40, 7]]);
      sc.flow('network', [[28.5, 40, 9.6], [15, 40, 9.6], [15, 30, 9.6]]);
    }
    (PROTO_SPOTS[id] || []).forEach(function (s, n) { sc.spot(n + 1, s[3], s[4], s[5], s[1]); });
    var p = PROTOS.filter(function (x) { return x.id === id; })[0];
    return sc.render(p.name + ' isometric prototype: compute, power, cooling and network layers');
  }
  var PROTO_LAYERS = [['all', 'All systems'], ['compute', 'Compute'], ['power', 'Power'], ['cooling', 'Cooling'], ['network', 'Network']];
  function protoStage(p, idx, interactive) {
    var specs = protoSpecs(p), spots = PROTO_SPOTS[p.id];
    return '<div class="proto-stage" data-show="all" data-roof="open">' +
      '<div class="proto-plate"><span>' + esc(p.code) + '</span><span>Rev ' + esc(SITE.version) + '</span><span>Concept · not to scale</span></div>' +
      (interactive ? '<div class="proto-tools"><div class="proto-layers" role="group" aria-label="Show system layer">' + PROTO_LAYERS.map(function (l, i) { return '<button type="button" data-layer="' + l[0] + '" aria-pressed="' + (i === 0) + '"' + (l[0] !== 'all' ? ' data-tone="' + { compute: 'lime', power: 'amber', cooling: 'ice', network: 'violet' }[l[0]] + '"' : '') + '>' + l[1] + '</button>'; }).join('') + '</div><button type="button" class="proto-roof-btn" aria-pressed="true">Roof lifted</button></div>' : '') +
      '<figure class="proto-figure">' + protoScene(p.id) + '</figure>' +
      (interactive ? '<div class="proto-side"><ol class="proto-spots">' + spots.map(function (s, n) { return '<li><button type="button" data-spot="' + (n + 1) + '" data-l="' + s[1] + '"><b>' + (n + 1) + '</b><span>' + esc(s[0]) + '</span></button></li>'; }).join('') + '</ol><p class="proto-detail" aria-live="polite"><b>' + esc(spots[0][0]) + '</b>' + esc(spots[0][2]) + '</p></div>' : '') +
      '</div>' +
      (interactive ? '<dl class="proto-specs">' + specs.map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>'; }).join('') + '</dl>' : '');
  }
  function prototypesPage() {
    return '<section class="sec corp-hero proto-hero" style="padding-bottom:0"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="' + href({ page: 'home' }) + '">Home</a><span>/</span><span aria-current="page">Prototypes</span></nav>' +
      '<span class="eyebrow">Reference designs</span><h1>Data center <span class="grad">prototypes.</span></h1>' +
      '<p class="lead">Six reference designs, from proven facility types to frontier concepts, that show how compute, power, cooling and networks fit together at different scales. Turn system layers on and off, lift the roof, and explore each building block. Every figure is calculated from the same model as the digital twin.</p>' +
      '<div class="proto-tabs" role="tablist" aria-label="Prototypes">' + PROTOS.map(function (p, i) { var m = protoModel(p); return '<button type="button" role="tab" id="tab-pr-' + p.id + '" aria-controls="pr-' + p.id + '" aria-selected="' + (i === 0) + '" data-tone="' + p.tone + '"><small>' + esc(p.code) + '<em data-status="' + esc(p.status) + '">' + esc(p.status) + '</em></small><b>' + esc(p.name) + '</b><span>' + (m ? (m.it < 1000 ? m.it + ' kW' : (m.it / 1000).toLocaleString('en-US', { maximumFractionDigits: m.it < 10000 ? 2 : 1 }) + ' MW') + ' IT · ' + m.gpus.toLocaleString('en-US') + ' GPUs' : esc(p.line)) + '</span></button>'; }).join('') + '</div></div></section>' +
      PROTOS.map(function (p, i) {
        return '<section class="sec proto-panel" id="pr-' + p.id + '" role="tabpanel" aria-labelledby="tab-pr-' + p.id + '" data-tone="' + p.tone + '"' + (i ? ' hidden' : '') + '><div class="wrap">' +
          '<div class="proto-head"><div><span class="eyebrow">' + esc(p.code) + ' / ' + esc(p.tag) + '</span><h2>' + esc(p.name) + ' <span class="proto-status" data-status="' + esc(p.status) + '">' + esc(p.status) + '</span></h2><p>' + esc(p.summary) + '</p></div>' +
          '<div class="actions">' + (p.inputs ? '<a class="btn" data-proto-twin="' + p.id + '" href="' + href({ page: 'factory-twin' }) + '">Open in digital twin ' + icon('arrow') + '</a>' : '') + '<a class="btn-ghost" href="' + href({ section: 'contact', interest: 'pr-' + p.id }) + '">Discuss this design</a></div></div>' +
          (p.photo && photoAvailable(p.photo) ? protoViewer(p, i === 0) : '') +
          protoStage(p, i, true) +
          '<div class="proto-notes"><div><h3>Design features</h3><ul>' + p.facts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div><div><h3>Typical fit</h3><p>' + esc(p.fit) + '</p><h3>Planning basis</h3><p>' + (p.basis ? esc(p.basis) : p.inputs.kw + ' kW per rack, ' + p.inputs.gpu + ' GPUs per rack, PUE ' + p.inputs.pue + ', ' + p.inputs.liquid + '% liquid heat capture, ' + PROTO_BASE.delta + ' °C loop rise, ' + PROTO_BASE.load + '% average load' + (p.halls > 1 ? ', ' + p.halls + ' halls' : '') + '. UPS and CDU counts are capacity-only, before redundancy.' + (p.note ? ' ' + esc(p.note) : '')) + '</p></div></div>' +
          '</div></section>';
      }).join('') +
      '';
  }
  function protoSpotlight() {
    var p = PROTOS[1];
    return '<section class="sec band proto-spot" id="prototypes-overview"><div class="wrap"><div class="proto-spot-grid">' +
      '<div class="reveal"><span class="eyebrow">00 / Data center prototypes</span><h2>See the facility <span class="grad">before it is built.</span></h2>' +
      '<p>Interactive reference designs, from a modular AI pod to a multi-hall hyperscale campus, with power, cooling and network layers you can explore.</p>' +
      '<div class="proto-mini">' + PROTOS.filter(function (q) { return !q.frontier; }).map(function (q) { var m = protoModel(q); return '<a data-tone="' + q.tone + '" href="' + href({ page: 'prototypes' }) + (isGas() ? '/' : '#') + 'pr-' + q.id + '"><b>' + esc(q.name) + '</b><span>' + (m.it / 1000).toLocaleString('en-US', { maximumFractionDigits: m.it < 10000 ? 2 : 1 }) + ' MW · ' + m.gpus.toLocaleString('en-US') + ' GPUs</span>' + icon('right') + '</a>'; }).join('') + '</div>' +
      '<p class="proto-more">Also: <a href="' + href({ page: 'prototypes' }) + (isGas() ? '/' : '#') + 'pr-tactical">tactical mobile</a>, <a href="' + href({ page: 'prototypes' }) + (isGas() ? '/' : '#') + 'pr-floating">floating</a> and <a href="' + href({ page: 'prototypes' }) + (isGas() ? '/' : '#') + 'pr-orbital">orbital</a> concepts.</p>' +
      '<a class="btn" href="' + href({ page: 'prototypes' }) + '">Explore all ' + PROTOS.length + ' prototypes ' + icon('arrow') + '</a></div>' +
      '<a class="proto-spot-fig reveal" href="' + href({ page: 'prototypes' }) + (isGas() ? '/' : '#') + 'pr-hall" aria-label="Open the AI Factory Hall prototype">' + protoStage(p, 1, false) + '</a>' +
      '</div></div></section>';
  }
  /* v4.44: prototype banner with previous/next navigation and thumbnails. */
  function protoViewer(p, eager) {
    var keys = [p.photo].concat((p.gallery || []).filter(function (k) { return k !== p.photo; })).filter(photoAvailable), copy = '<span class="img-copy">© 2026 WincomAI Datacenter. All rights reserved.</span>';
    if (keys.length < 2) return '<figure class="proto-render">' + projectPhoto(p.photo, eager) + copy + '</figure>';
    var web = function (k) { return esc((isGas() ? SITE.domain + '/' : '') + photoWebPath(k)); };
    return '<div class="proto-viewer" data-viewer="' + p.id + '" tabindex="0" aria-roledescription="carousel" aria-label="' + esc(p.name) + ' renderings"><figure class="proto-render is-carousel">' +
      keys.map(function (k, n) { return '<span class="pv-slide' + (n ? ' contain' : '') + '" data-n="' + n + '"' + (n ? ' hidden' : '') + ' role="group" aria-roledescription="slide" aria-label="' + (n + 1) + ' of ' + keys.length + ': ' + photoCaption(k) + '">' + projectPhoto(k, eager && !n) + '</span>'; }).join('') + copy +
      '<button type="button" class="pv-nav prev" data-pv="-1" aria-label="Previous rendering">' + icon('right') + '</button><button type="button" class="pv-nav next" data-pv="1" aria-label="Next rendering">' + icon('right') + '</button>' +
      '<span class="pv-count" aria-live="polite">1 / ' + keys.length + '</span><a class="pv-open" target="_blank" rel="noopener" href="' + web(keys[0]) + '">Open full size ' + icon('arrow') + '</a></figure>' +
      '<div class="proto-strip-gallery" role="group" aria-label="Choose a rendering">' + keys.map(function (k, n) { return '<button type="button" class="psg-item" data-pv-go="' + n + '" data-src="' + web(k) + '" aria-pressed="' + (n === 0) + '" aria-label="Show rendering ' + (n + 1) + ': ' + photoCaption(k) + '">' + projectPhoto(k) + '</button>'; }).join('') + '</div></div>';
  }
  function initViewers() {
    document.querySelectorAll('[data-viewer]').forEach(function (v) {
      var slides = v.querySelectorAll('.pv-slide'), thumbs = v.querySelectorAll('[data-pv-go]'), n = 0, x0 = null;
      function go(k) { n = (k + slides.length) % slides.length; slides.forEach(function (s, i) { s.hidden = i !== n; });
        thumbs.forEach(function (t, i) { t.setAttribute('aria-pressed', String(i === n)); });
        v.querySelector('.pv-count').textContent = (n + 1) + ' / ' + slides.length; v.querySelector('.pv-open').href = thumbs[n].getAttribute('data-src'); v.classList.toggle('not-cover', n > 0);
        var t = thumbs[n]; if (t && t.scrollIntoView && t.parentNode.scrollWidth > t.parentNode.clientWidth) t.parentNode.scrollTo({ left: t.offsetLeft - t.parentNode.clientWidth / 2 + t.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' }); }
      v.querySelectorAll('[data-pv]').forEach(function (b) { on(b, 'click', function () { go(n + Number(b.getAttribute('data-pv'))); }); });
      thumbs.forEach(function (t) { on(t, 'click', function () { go(Number(t.getAttribute('data-pv-go'))); }); });
      on(v, 'keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); go(n + (e.key === 'ArrowRight' ? 1 : -1)); } });
      on(v, 'touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      on(v, 'touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(n + (dx < 0 ? 1 : -1)); });
    });
  }
  function initProtos() {
    var tabs = document.querySelectorAll('.proto-tabs [role=tab]');
    if (!tabs.length) return;
    initViewers();
    function select(id, focus) {
      tabs.forEach(function (t) { var on_ = t.getAttribute('aria-controls') === 'pr-' + id; t.setAttribute('aria-selected', on_); t.tabIndex = on_ ? 0 : -1; if (on_ && focus) t.focus(); });
      document.querySelectorAll('.proto-panel').forEach(function (p) { p.hidden = p.id !== 'pr-' + id; });
    }
    tabs.forEach(function (t, i) {
      on(t, 'click', function () { select(t.getAttribute('aria-controls').slice(3)); });
      on(t, 'keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); var n = tabs[(i + d + tabs.length) % tabs.length]; select(n.getAttribute('aria-controls').slice(3), true); });
    });
    var want = (location.hash.match(/pr-(pod|hall|campus|tactical|floating|orbital)/) || [])[1]; if (want) { select(want); setTimeout(function () { var el = $('pr-' + want); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }, 60); }
    document.querySelectorAll('.proto-panel').forEach(function (panel) {
      var stage = panel.querySelector('.proto-stage'), detail = panel.querySelector('.proto-detail'), spots = PROTO_SPOTS[panel.id.slice(3)];
      function show(layer) { stage.setAttribute('data-show', layer); panel.querySelectorAll('[data-layer]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-layer') === layer); }); }
      function spot(n) { var s = spots[n - 1]; if (!s) return; detail.innerHTML = '<b>' + esc(s[0]) + '</b>' + esc(s[2]); panel.querySelectorAll('[data-spot]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-spot') === String(n)); }); panel.querySelectorAll('.hs').forEach(function (h) { h.classList.toggle('on', h.getAttribute('data-hs') === String(n)); }); show(s[1]); }
      panel.querySelectorAll('[data-layer]').forEach(function (b) { on(b, 'click', function () { show(b.getAttribute('data-layer')); }); });
      panel.querySelectorAll('[data-spot]').forEach(function (b) { on(b, 'click', function () { spot(Number(b.getAttribute('data-spot'))); }); });
      on(panel.querySelector('svg.pv'), 'click', function (e) { var h = e.target.closest && e.target.closest('.hs'); if (h) spot(Number(h.getAttribute('data-hs'))); });
      var roof = panel.querySelector('.proto-roof-btn');
      on(roof, 'click', function () { var open = stage.getAttribute('data-roof') !== 'open'; stage.setAttribute('data-roof', open ? 'open' : 'closed'); roof.setAttribute('aria-pressed', open); roof.textContent = open ? 'Roof lifted' : 'Roof closed'; });
    });
    document.querySelectorAll('[data-proto-twin]').forEach(function (a) {
      on(a, 'click', function () { var p = PROTOS.filter(function (x) { return x.id === a.getAttribute('data-proto-twin'); })[0]; try { sessionStorage.setItem('wincom-proto', JSON.stringify(p.inputs)); } catch (e) {} });
    });
  }
  function protoLine(p) { var m = protoModel(p); return m ? (m.it < 1000 ? m.it + ' kW' : (m.it / 1000).toLocaleString('en-US', { maximumFractionDigits: m.it < 10000 ? 2 : 1 }) + ' MW') + ' IT · ' + m.gpus.toLocaleString('en-US') + ' GPUs' : p.line; }
  function protoHref(id) { return href({ page: 'prototypes' }) + (isGas() ? '/' : '#') + 'pr-' + id; }
  var PROTO_FOR = { 'gpu-accelerated-computing': ['hall', 'pod', 'campus'], 'data-center-engineering': ['hall', 'floating', 'campus'], 'high-performance-computing': ['hall', 'campus', 'pod'],
    'energy-cooling': ['floating', 'hall', 'orbital'], 'secure-infrastructure': ['tactical', 'pod', 'hall'], 'scalable-capacity': ['pod', 'tactical', 'campus'],
    'enterprise-ai': ['pod', 'hall', 'tactical'], 'ai-cloud-gpu-services': ['hall', 'campus', 'floating'], 'sovereign-ai': ['campus', 'pod', 'tactical'], 'research-hpc': ['hall', 'pod', 'orbital'],
    'hyperscale-development': ['campus', 'hall', 'floating'], 'public-sector': ['tactical', 'pod', 'hall'], 'fairfax-virginia': ['pod', 'hall', 'tactical'], 'dubai-uae': ['campus', 'floating', 'hall'],
    'data-center-development': ['campus', 'hall', 'floating'], 'equipment-procurement': ['pod', 'hall', 'tactical'], 'operations-maintenance': ['hall', 'pod', 'floating'], 'gpu-technology-center': ['hall', 'pod', 'campus'] };
  function protosFor(slug) { var p = BY_SLUG[slug]; return PROTO_FOR[slug] || (p && p.group === 'products' ? ['hall', 'pod', 'campus'] : []); }
  function protoCard(id, i) {
    var p = PROTOS.filter(function (x) { return x.id === id; })[0]; if (!p) return '';
    return '<a class="pcard reveal" data-tone="' + p.tone + '" style="--rd:' + (i * 0.06).toFixed(2) + 's" href="' + protoHref(p.id) + '"><span class="pcard-top"><small>' + esc(p.code) + '</small><em data-status="' + esc(p.status) + '">' + esc(p.status) + '</em></span><b>' + esc(p.name) + '</b><span class="pcard-size">' + esc(protoLine(p)) + '</span><span class="pcard-sum">' + esc(p.tag) + '</span><span class="more">View prototype ' + icon('right') + '</span></a>';
  }
  function protoStrip(ids, o) {
    o = o || {};
    return '<section class="sec' + (o.band ? ' band' : '') + ' proto-strip" id="' + (o.id || 'prototypes-related') + '"><div class="wrap">' +
      sectionHead(o.no || '00', o.label || 'Reference prototypes', o.title || 'See it as a <span class="grad">reference design.</span>', o.intro || 'Interactive prototypes that show how this capability comes together in a real facility, with compute, power, cooling and network layers.') +
      '<div class="pcards n' + ids.length + '">' + ids.map(protoCard).join('') + '</div>' +
      '<p class="section-more reveal"><a class="btn-ghost" href="' + href({ page: 'prototypes' }) + '">Explore all ' + PROTOS.length + ' prototypes ' + icon('arrow') + '</a></p></div></section>';
  }
  function closestProto(itKw) {
    var best = null, d = Infinity;
    PROTOS.forEach(function (p) { var m = protoModel(p); if (!m) return; var x = Math.abs(Math.log(itKw / m.it)); if (x < d) { d = x; best = p; } });
    var campus = protoModel(PROTOS[2]), halls = Math.ceil(itKw / campus.perHall.it);
    var h = best && best.id === 'campus' && halls !== campus.halls ? halls : 0, it = h * campus.perHall.it;
    return { proto: best, halls: h, line: h ? (it / 1000).toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' MW IT · ' + (h * campus.perHall.gpus).toLocaleString('en-US') + ' GPUs' : best ? protoLine(best) : '' };
  }
  var CORP_PROTOS = {
    infrastructure: [['pod', 'hall', 'campus', 'floating'], { title: 'Infrastructure, <span class="grad">packaged as products.</span>', intro: 'Four reference facilities that combine these infrastructure capabilities, from a 1 MW modular pod to a 50 MW campus.' }],
    solutions: [['pod', 'hall', 'campus', 'tactical', 'floating', 'orbital'], { label: 'Deployment models', title: 'Choose a starting <span class="grad">form factor.</span>', intro: 'Every solution maps to a deployment model. Start from the prototype closest to your workload, site and timeline, from deployable today to frontier concepts.' }],
    technology: [['hall', 'campus', 'orbital'], { title: 'Architecture you can <span class="grad">walk through.</span>', intro: 'Explore how the integrated architecture appears in a rack-scale hall, a multi-hall campus and an orbital compute concept.' }],
    delivery: [['pod', 'hall', 'campus', 'tactical'], { label: 'Productized delivery', title: 'Standard designs, <span class="grad">faster delivery.</span>', intro: 'Each prototype is a repeatable package (basis of design, equipment schedule and commissioning plan) adapted to your site instead of starting from a blank page.' }],
    resources: [['pod', 'hall', 'tactical'], { title: 'Start from a prototype, <span class="grad">then model it.</span>', intro: 'Open a reference prototype, then load it into the digital twin to change density, cooling and power assumptions.' }]
  };
  BY_SLUG.prototypes = { slug: 'prototypes', title: 'Data Center Prototypes', overview: 'Interactive reference designs for a modular AI pod, an AI factory hall, a hyperscale campus, and tactical, floating and orbital concepts, with compute, power, cooling and network layers.', group: 'prototypes', faqs: [] };

  /* v4.35: Technology page — the integrated stack, photographed layer by layer. */
  var TECH_LAYERS = [
    ['techcdu', '01', 'Cooling', 'Direct-to-chip liquid cooling', 'Coolant distribution units feed GPU cold plates; rear-door exchangers capture the remaining heat.', 'energy-cooling'],
    ['techpower', '01', 'Power', 'UPS and power distribution', 'UPS modules, overhead busway and metered PDUs carry conditioned power to every rack.', 'data-center-engineering'],
    ['technet', '02', 'Network fabric', 'Spine-leaf network fabric', 'Non-blocking InfiniBand and Ethernet spines over labeled single-mode fiber.', 'gpu-accelerated-computing'],
    ['techstorage', '03', 'Storage', 'Parallel and object storage', 'A parallel file system for checkpoints and S3-compatible object storage for datasets.', 'high-performance-computing'],
    ['technode', '03', 'Compute', 'Accelerated compute node', 'Eight-GPU servers with high-bandwidth memory, NVMe and 400G networking.', 'gpu-technology-center']];
  function techPhotos() {
    var cards = [['techhall', 'hyperscale-development', 'Integrated AI data hall', 'Power, cooling, network fabric, storage and compute planned together in one AI data hall.', 'hall']].concat(TECH_LAYERS.map(function (t) { return [t[0], t[5], t[3], t[4]]; })).filter(function (c) { return photoAvailable(c[0]); });
    if (!cards.length) return '';
    return '<section class="sec band" id="technology-photos"><div class="wrap">' +
      sectionHead('04', 'Inside the stack', 'From the slab <span class="grad">to the silicon.</span>', 'How each layer of the reference architecture looks on the data hall floor: liquid cooling, power distribution, network fabric, storage and accelerated compute.') +
      '<div class="grid g3 tech-cards">' + cards.map(function (c, i) {
        return '<a class="card reveal" data-tone="' + tone(c[1]) + '" style="--rd:' + (i * 0.06).toFixed(2) + 's" href="' + (c[4] ? protoHref(c[4]) : href({ page: c[1] })) + '">' +
          '<div class="top"><span class="icon">' + icon(c[1]) + '</span><span class="num">0' + (i + 1) + '</span></div>' +
          '<div class="card-art card-photo">' + projectPhoto(c[0]) + '</div><h3>' + esc(c[2]) + '</h3><p>' + esc(c[3]) + '</p><span class="more">Explore ' + icon('right') + '</span></a>';
      }).join('') + '</div></div></section>';
  }
  /* v4.48: GPU Technology Center photo cards (Infrastructure card style). */
  var GPU_PHOTOS = [['gpuprocure', 'equipment-procurement', 'GPU procurement', 'Supplier quotations, lead times and purchase orders tracked against the equipment schedule.'], ['gpucampus', 'hyperscale-development', 'Hyperscale GPU campus', 'Data halls, substation, UPS plants, cooling and fuel planned as one campus with room to expand.'], ['gputwin', 'energy-cooling', 'Digital twin and thermal modeling', 'Live power, cooling and airflow models flag hot spots and test changes before they reach the floor.'], ['gpufactory', 'hall', 'Liquid-cooled AI factory hall', 'Rows of rack-scale GPU systems on liquid cooling, fed by overhead busway and fabric rails.'], ['gpureview', 'data-center-engineering', 'Engineering design reviews', 'Cooling, networking and acceptance criteria worked through with the client before build.'], ['gpuconfig', 'gpu-accelerated-computing', 'Cluster configuration', 'Topology, memory, storage, power and cost modeled together for each GPU cluster.'], ['gpubench', 'high-performance-computing', 'Accelerator evaluation', 'NVIDIA and AMD accelerators compared on memory, bandwidth, power and workload fit.'], ['gpumanifold', 'energy-cooling', 'Direct-to-chip cooling manifolds', 'Coolant manifolds feed cold plates on every GPU node, with flow and temperature monitored per rack.']];
  function gpuPhotos() {
    var c = GPU_PHOTOS.filter(function (g) { return photoAvailable(g[0]); });
    if (!c.length) return '';
    return '<section class="sec band" id="gpu-photos"><div class="wrap">' + sectionHead('GPU', 'Inside the center', 'From the order <span class="grad">to the cold plate.</span>', 'How the GPU Technology Center takes a cluster from procurement and design through liquid-cooled deployment.') +
      '<div class="grid g4 gpu-cards">' + c.map(function (g, i) { var link = g[1] === 'hall' ? protoHref('hall') : href({ page: g[1] });
        return '<a class="card reveal" data-tone="' + tone(g[1] === 'hall' ? 'hyperscale-development' : g[1]) + '" style="--rd:' + (i * 0.05).toFixed(2) + 's" href="' + link + '"><div class="top"><span class="icon">' + icon({ gputwin: 'operations-maintenance', gpufactory: 'gpu-technology-center' }[g[0]] || g[1]) + '</span><span class="num">0' + (i + 1) + '</span></div><div class="card-art card-photo">' + projectPhoto(g[0]) + '</div><h3>' + esc(g[2]) + '</h3><p>' + esc(g[3]) + '</p><span class="more">Explore ' + icon('right') + '</span></a>'; }).join('') + '</div></div></section>';
  }
  var CORPORATE_PAGES = [
    ['infrastructure','Infrastructure','Data center facilities, power, cooling and compute infrastructure.',['infrastructure','gallery']],
    ['solutions','Solutions','AI infrastructure deployment models and customer workloads.',['solutions']],
    ['technology','Technology','Integrated architecture and interactive capacity planning.',['technology','technology-photos','planner','contact']],
    ['delivery','Delivery','Data center development, construction and operational handover.',['showcase','process']],
    ['resources','Resources','Engineering tools, project planning and infrastructure analysis.',['engineering','contact']],
    ['about','About','WincomAI Datacenter, regional offices and collaboration.',['about','partners']]
  ];
  CORPORATE_PAGES.forEach(function(w){BY_SLUG[w[0]]={slug:w[0],title:w[1],overview:w[2],group:w[0],faqs:[]};});
  function corporatePage(page){
    var w=CORPORATE_PAGES.find(function(x){return x[0]===page;});if(!w)return null;
    var sections=homeSections().split(/(?=<section class="(?:sec\b|hero\b))/).filter(function(h){return h.indexOf("<section")===0;});
    var cp = CORP_PROTOS[page], strip = cp ? protoStrip(cp[0], Object.assign({ id: 'prototypes-related', band: page === 'solutions' || page === 'delivery' }, cp[1])) : '';
    return renumber('<section class="sec corp-hero" style="padding-bottom:0"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="'+href({page:'home'})+'">Home</a><span>/</span><span aria-current="page">'+esc(w[1])+'</span></nav><h1>'+esc(w[1])+'</h1><p class="lead">'+esc(w[2])+'</p></div></section>'+w[3].map(function(id){return (id==='contact'?strip:'')+(id==='technology-photos'?techPhotos():(sections.find(function(h){return new RegExp('^<section[^>]*\\bid="'+id+'"').test(h);})||''));}).join('')+(w[3].indexOf('contact')<0?strip:''));
  }

  /* Sequential "01 / …" eyebrows for whatever sections a page shows (delivery workstream labels excluded). */
  function renumber(html) {
    var n = 0;
    return html.replace(/class="eyebrow">(\d\d[A-Z]?) \/ (?!delivery workstream)/gi, function () { n++; return 'class="eyebrow">' + (n < 10 ? '0' : '') + n + ' / '; });
  }
  var TONES = {'gpu-accelerated-computing':'lime','high-performance-computing':'lime','ai-cloud-gpu-services':'lime','gpu-technology-center':'lime','research-hpc':'lime',
    'data-center-engineering':'ice','energy-cooling':'ice','scalable-capacity':'ice','hyperscale-development':'ice',
    'data-center-development':'amber','equipment-procurement':'amber','operations-maintenance':'amber','public-sector':'amber',
    'secure-infrastructure':'violet','sovereign-ai':'violet','enterprise-ai':'violet'};
  function tone(slug) { return TONES[slug] || 'ice'; }

  /* Homepage: an organized overview that links into the dedicated pages. */
  function home() {
    var all = homeSections().split(/(?=<section class="(?:sec\b|hero\b))|(?=<div class="marquee")/);
    function pick(test) { return all.filter(function (h) { return test.test(h); })[0] || ''; }
    var hero = pick(/^<section class="hero" id="home"/);
    var stats = pick(/^<section class="sec"[^>]*>\s*<div class="wrap"><div class="stats/);
    var planner = pick(/^<section[^>]*\bid="planner"/);
    var process = pick(/^<section[^>]*\bid="process"/);
    var contact = pick(/^<section[^>]*\bid="contact"/);
    var marquee = pick(/^<div class="marquee"/);
    var infra = PAGES.filter(function (p) { return p.group === 'infrastructure'; });
    var sol = PAGES.filter(function (p) { return p.group === 'solutions'; });
    var regions = PAGES.filter(function (p) { return p.group === 'about'; });
    function row(p, i) {
      return '<a class="cap-row reveal" data-tone="' + tone(p.slug) + '" style="--rd:' + (i * 0.03).toFixed(2) + 's" href="' + href({ page: p.slug }) + '"><span class="icon">' + icon(p.slug) + '</span><span class="cap-text"><b>' + esc(p.title) + '</b><span>' + esc(p.summary) + '</span></span>' + icon('right', 'cap-go') + '</a>';
    }
    var capabilities = '<section class="sec" id="capabilities"><div class="wrap">' +
      sectionHead('01', 'Capabilities', 'Everything an AI data center <span class="grad">needs.</span>', 'Facility engineering and the compute it hosts, planned as one program. Choose an area to see scope, decisions and deliverables.') +
      '<div class="cap-cols"><div class="cap-col"><div class="cap-head"><h3>Infrastructure</h3><a href="' + href({ page: 'infrastructure' }) + '">View all ' + infra.length + ' ' + icon('right') + '</a></div>' + infra.map(row).join('') + '</div>' +
      '<div class="cap-col"><div class="cap-head"><h3>Solutions</h3><a href="' + href({ page: 'solutions' }) + '">View all ' + sol.length + ' ' + icon('right') + '</a></div>' + sol.map(row).join('') +
      '<div class="cap-start reveal"><span class="eyebrow">Not sure where to start?</span><p>Tell us about the workload, site and timeline. We\u2019ll map it to the right capabilities and a first planning step.</p><div class="actions"><a class="btn" href="' + href({ section: 'contact' }) + '">Talk to an engineer ' + icon('arrow') + '</a><a class="btn-ghost" href="' + href({ section: 'planner' }) + '">Estimate capacity</a></div></div>' +
      '</div></div></div></section>';
    var gpu = '<section class="sec gpu-spot" id="gpu-center"><div class="wrap"><div class="gpu-spot-card reveal">' +
      '<div class="gpu-spot-copy"><span class="eyebrow">02 / GPU Technology Center</span><h2>From accelerator choice <span class="grad">to AI factory.</span></h2>' +
      '<p>Compare ' + GPU49.length + ' NVIDIA and AMD accelerator profiles, size clusters and racks, and model power, cooling, network and procurement in one engineering workspace.</p>' +
      '<div class="gpu-spot-stats"><div><b>' + GPU49.length + '</b><span>Accelerator profiles</span></div><div><b>' + GPU_WORKSPACES.length + '</b><span>Engineering workspaces</span></div><div><b>72</b><span>GPU rack-scale models</span></div></div>' +
      '<a class="btn" href="' + href({ page: 'gpu-technology-center' }) + '">Open the GPU Center ' + icon('arrow') + '</a></div>' +
      '<div class="gpu-spot-links">' + GPU_WORKSPACES.map(function (w, i) { return '<a href="' + href({ page: w[0] }) + '" style="--rd:' + (i * 0.04).toFixed(2) + 's"><span>' + esc(w[1]) + '</span>' + icon('right') + '</a>'; }).join('') + '</div>' +
      '</div></div></section>';
    var ORBITAL_SHOW = ['orbital2', 'orbnight', 'orbconst', 'orbatlas', 'orbclose', 'orbhelios'];
    var orb = PROTOS.filter(function (q) { return q.id === 'orbital'; })[0];
    var orbital = photoAvailable('orbital2') && photoAvailable('orbital3') ? '<section class="sec orbital-spot orbital-top" id="orbital-spotlight"><div class="wrap"><div class="orbital-grid">' +
      '<div class="orbital-copy reveal"><span class="eyebrow">00 / Frontier prototype</span>' +
      '<h2>AI compute, <span class="grad">beyond the grid.</span></h2>' +
      '<p class="lead">A GPU data center in low Earth orbit. Sunlight powers it, space cools it without a drop of water, and laser links bring the results back to Earth.</p>' +
      '<div class="orbital-facts"><div><b>~40 kW</b><span>solar power per satellite</span></div><div><b>32</b><span>GPUs per satellite</span></div><div><b>0 L</b><span>water used for cooling</span></div></div>' +
      '<div class="actions"><a class="btn" href="' + protoHref('orbital') + '">Explore the Orbital Compute Node ' + icon('arrow') + '</a><a class="btn-ghost" href="' + href({ page: 'prototypes' }) + '">See all ' + PROTOS.length + ' prototypes</a></div>' +
      '<p class="orbital-status"><span data-status="' + esc(orb.status) + '">' + esc(orb.status) + '</span>' + esc(orb.code) + ' · one of six WincomAI reference designs</p></div>' +
      '<a class="orbital-visual reveal" href="' + protoHref('orbital') + '" aria-label="Open the Orbital Compute Node prototype">' + ORBITAL_SHOW.filter(photoAvailable).map(function (k, i) { return '<span class="orbital-slide" style="--i:' + i + '" data-k="' + k + '">' + projectPhoto(k, i === 0) + '</span>'; }).join('') + '<span class="orbital-tag">OCN-01 · Low Earth orbit</span></a>' +
      '</div></div></section>' : '';
    var mosaicKeys = [['noc', 'operations-maintenance'], ['coldaisle', 'high-performance-computing'], ['cdu', 'energy-cooling'], ['gpuops', 'gpu-accelerated-computing'], ['upsroom', 'data-center-engineering']].filter(function (m) { return photoAvailable(m[0]); });
    var mosaic = mosaicKeys.length === 5 ? '<section class="sec home-photos" id="infrastructure-photos"><div class="wrap">' +
      sectionHead('00', 'Inside the infrastructure', 'Built for dense, <span class="grad">liquid-cooled AI.</span>', 'Operations centers, contained aisles, coolant distribution, GPU integration and power systems: the physical layers behind every AI deployment we plan.') +
      '<div class="home-mosaic">' + mosaicKeys.map(function (m, i) {
        return '<a class="home-mosaic-item reveal' + (i === 0 ? ' wide' : '') + '" style="--rd:' + (i * 0.05).toFixed(2) + 's" href="' + href({ page: m[1] }) + '">' + projectPhoto(m[0]) + '<span class="home-mosaic-cap"><b>' + esc(BY_SLUG[m[1]].title) + '</b><span>' + photoCaption(m[0]) + '</span></span></a>';
      }).join('') + '</div><p class="section-more reveal"><a class="btn-ghost" href="' + href({ page: 'infrastructure' }) + (isGas() ? '/' : '#') + 'gallery">See the full photo gallery ' + icon('arrow') + '</a></p></div></section>' : '';
    var stagesM = homeSections().match(/<article class="delivery-card[\s\S]*?<\/article>/g) || [];
    var delivery = '<section class="sec band" id="delivery-overview"><div class="wrap">' +
      sectionHead('03', 'Project delivery', 'From site selection <span class="grad">to operational readiness.</span>', 'Four coordinated workstreams take a program from land and power to commissioned, operating capacity.') +
      '<div class="deliv-grid">' + [
        ['Site & utility development', 'Land screening, zoning, utility capacity, fiber routes and phased campus planning.', 'data-center-development', 'amber', 'dcbuilding'],
        ['Facility design & construction', 'Civil, structural, electrical and mechanical coordination, sequencing and quality oversight.', 'data-center-engineering', 'ice', 'construction'],
        ['Power & thermal systems', 'Distribution, UPS and backup power, direct-to-chip liquid cooling and heat rejection.', 'energy-cooling', 'ice', 'genyard'],
        ['GPU infrastructure integration', 'Accelerator selection, rack integration, network fabric, burn-in and acceptance.', 'gpu-accelerated-computing', 'lime', 'hgx']
      ].map(function (d, i) {
        return '<a class="deliv-tile reveal" data-tone="' + d[3] + '" style="--rd:' + (i * 0.06).toFixed(2) + 's" href="' + href({ page: d[2] }) + '">' + (photoAvailable(d[4]) ? '<span class="deliv-photo">' + projectPhoto(d[4]) + '</span>' : '') + '<span class="deliv-n">0' + (i + 1) + '</span><h3>' + d[0] + '</h3><p>' + d[1] + '</p><span class="more">Explore ' + icon('right') + '</span></a>';
      }).join('') + '</div><p class="section-more reveal"><a class="btn-ghost" href="' + href({ page: 'delivery' }) + '">See the full delivery approach ' + icon('arrow') + '</a></p></div></section>';
    var featured = ['tco', 'architecture', 'site', 'request', 'compare', 'tour'];
    var resources = '<section class="sec" id="resources-overview"><div class="wrap">' +
      sectionHead('07', 'Engineering resources', 'Plan with <span class="grad">working tools.</span>', STUDIO.length + ' interactive models for cost, capacity, power, cooling, sites and procurement. Illustrative planning only.') +
      '<div class="res-grid">' + featured.map(function (k, i) {
        var t = STUDIO.filter(function (x) { return x[0] === k; })[0]; if (!t) return '';
        return '<a class="res-tile reveal" style="--rd:' + (i * 0.05).toFixed(2) + 's" href="' + href({ page: 'resources' }) + (isGas() ? '/' : '#') + 'studio-' + k + '"><b>' + esc(t[1]) + '</b><span>' + esc(t[2]) + '</span>' + icon('right', 'cap-go') + '</a>';
      }).join('') + '</div><p class="section-more reveal"><a class="btn-ghost" href="' + href({ page: 'resources' }) + '">Browse all ' + STUDIO.length + ' resources ' + icon('arrow') + '</a></p></div></section>';
    var about = '<section class="sec band" id="about-overview"><div class="wrap"><div class="about-split">' +
      '<div class="reveal"><span class="eyebrow">08 / About WincomAI</span><h2>Global vision. <span class="grad">Local expertise.</span></h2><p class="lead">AI, data center and infrastructure engineering for organizations harnessing accelerated computing — with teams in Fairfax, Virginia and Dubai, UAE.</p>' +
      '<div class="actions"><a class="btn-ghost" href="' + href({ page: 'about' }) + '">About WincomAI ' + icon('arrow') + '</a><a class="btn-ghost" href="' + href({ section: 'contact', interest: 'partnership' }) + '">Partner with us</a></div></div>' +
      '<div class="region-tiles">' + regions.map(function (p) {
        var k = p.slug === 'dubai-uae' ? 'px-dubai-desert' : 'px-capitol-panorama';
        return '<a class="region-tile reveal' + (photoAvailable(k) ? '' : ' is-art') + '" data-tone="' + (p.slug === 'dubai-uae' ? 'ice' : 'lime') + '" href="' + href({ page: p.slug }) + '">' + (photoAvailable(k) ? projectPhoto(k) : artwork(p)) + '<span><small>' + esc(p.region || '') + '</small><b>' + esc(p.short || p.title) + '</b></span></a>';
      }).join('') + '</div></div></div></section>';
    return renumber(orbital + hero + stats + protoSpotlight() + capabilities + mosaic + gpu + delivery + marquee + planner + process + resources + about + contact);
  }
  function renderMain(page) {
    if (page === 'home') return home();
    if (page === '404') return notFound();
    if (page === 'prototypes') return prototypesPage();
    return corporatePage(page) || gpuWorkspace(page) || detail(page);
  }

  function meta(page) {
    var p = BY_SLUG[page];
    if (page === 'home') return { title: 'WincomAI Datacenter | AI Data Center Design & Development', desc: 'WincomAI Datacenter — GPU-accelerated AI infrastructure, high-performance computing and data center engineering in Fairfax, Virginia and Dubai, UAE.', path: '/' };
    if (p) { var first = p.overview.split(/(?<=\.)\s/)[0]; return { title: p.title + ' | WincomAI Datacenter', desc: first.length > 158 ? first.slice(0, 155).replace(/\s\S*$/, '') + '…' : first, path: '/' + p.slug + '.html' }; }
    return { title: 'Page not found | WincomAI Datacenter', desc: 'Page not found.', path: '/404.html' };
  }

  /* ======================================================================
   * Browser behavior
   * ====================================================================== */
  var cleanups = [];
  function on(el, ev, fn, opt) { if (!el) return; el.addEventListener(ev, fn, opt); cleanups.push(function () { el.removeEventListener(ev, fn, opt); }); }
  function $(id) { return document.getElementById(id); }
  var reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fmt = function (n, d) { return n.toLocaleString('en-US', { maximumFractionDigits: d == null ? 1 : d }); };

  function initChrome() {
    var hdr = document.querySelector('.site-header'), prog = $('progress'), top = $('toTop');
    var onScroll = function () {
      var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
      if (hdr) hdr.classList.toggle('scrolled', y > 10);
      if (prog) prog.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
      if (top) top.classList.toggle('on', y > 900);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    var btn = $('menuBtn'), nav = $('nav');
    if (btn) btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('#nav a');
      if (a && nav) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav && nav.classList.contains('open')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); } });
    if (top) top.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
    var skip = document.querySelector('.skip');
    if (skip) skip.addEventListener('click', function (e) { e.preventDefault(); var m = $('main'); m.setAttribute('tabindex', '-1'); m.focus(); });
  }

  function enhance(page) {
    while (cleanups.length) cleanups.pop()();
    document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

    // Reveal on scroll
    var els = document.querySelectorAll('.reveal:not(.in)');
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      els.forEach(function (el) { io.observe(el); });
      cleanups.push(function () { io.disconnect(); });
    } else els.forEach(function (el) { el.classList.add('in'); });

    // Card spotlight
    document.querySelectorAll('.card').forEach(function (c) {
      on(c, 'pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
    });

    // Scroll-spy for nav (home only)
    var links = document.querySelectorAll('#nav a[data-sec]');
    links.forEach(function (a) { a.classList.remove('active'); });
    if (page === 'home' && 'IntersectionObserver' in window) {
      var spy = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) {
          if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-sec') === en.target.id); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      // Observe every top-level section so leaving a nav section (e.g. into Contact) clears the highlight.
      document.querySelectorAll('#main > section[id], #app > section[id]').forEach(function (s) { spy.observe(s); });
      cleanups.push(function () { spy.disconnect(); });
    } else if (BY_SLUG[page]) {
      var grp = isGpuPage(page) ? 'gpu' : BY_SLUG[page].group;
      links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-sec') === grp); });
    }

    var subs = document.querySelectorAll('.subnav a');
    if (subs.length && 'IntersectionObserver' in window) {
      var sio = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { if (en.isIntersecting) subs.forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-sub') === en.target.id); }); });
      }, { rootMargin: '-40% 0px -55% 0px' });
      subs.forEach(function (a) { var t = $(a.getAttribute('data-sub')); if (t) sio.observe(t); });
      cleanups.push(function () { sio.disconnect(); });
    }
    if (page === 'gpu-catalog') on($('gpu49vendor'),'change',function(e){document.querySelectorAll('[data-vendor]').forEach(function(r){r.hidden=e.target.value!=='All'&&r.dataset.vendor!==e.target.value;});});
    if (page === 'gpu-config') initGpu49();
    if (page === 'gpu-design') initGpu410();
    if (page === 'factory-twin') initTwin();
    if (page === 'campus-design') initCampus();
    if (page === 'procurement-studio') initProcurement();
    if (page === 'prototypes') initProtos();
    if (page === 'home') { initCanvas(); initCounters(); initLayers(); initPlanner(); initForm(); initEngineering(); }
    if (page === 'technology') { initLayers(); initPlanner(); initForm(); }
    if (page === 'resources') { initForm(); initEngineering(); }
  }

  function initCounters() {
    var els = document.querySelectorAll('[data-count]');
    if (reduce || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target, to = +el.getAttribute('data-count'), plain = el.hasAttribute('data-plain'), from = plain ? to - 28 : 0, t0 = performance.now();
        (function tick(t) {
          var k = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - k, 3);
          el.textContent = Math.round(from + (to - from) * e);
          if (k < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }, { threshold: 0.6 });
    els.forEach(function (el) { io.observe(el); });
    cleanups.push(function () { io.disconnect(); });
  }

  function initLayers() {
    var panel = $('layerPanel'), tabs = document.querySelectorAll('.layer');
    tabs.forEach(function (b, i) {
      b.tabIndex = b.getAttribute('aria-selected') === 'true' ? 0 : -1; if(b.tabIndex === 0) panel.setAttribute('aria-labelledby', b.id);
      on(b, 'click', function () {
        tabs.forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
        b.setAttribute('aria-selected', 'true');
        panel.innerHTML = layerPanel(+b.getAttribute('data-layer')); panel.setAttribute('aria-labelledby', b.id); tabs.forEach(function(x){x.tabIndex = x === b ? 0 : -1;});
      });
      on(b, 'keydown', function (e) {
        var d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
        if (!d) return; e.preventDefault();
        var n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); n.click();
      });
    });
  }

  /* Hero network canvas */
  function initCanvas() {
    var c = $('net'); if (!c || !c.getContext) return;
    var ctx = c.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), W, H, nodes = [], packets = [], raf, visible = true;
    function size() {
      W = c.clientWidth; H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(90, (W * H) / 16000)); nodes = [];
      for (var i = 0; i < n; i++) nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.6 + .6 });
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      var L = 140;
      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i]; a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1;
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < L) {
            ctx.strokeStyle = 'rgba(185,244,61,' + (0.16 * (1 - d / L)).toFixed(3) + ')'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            if (!reduce && packets.length < 18 && Math.random() < 0.0009) packets.push({ a: a, b: b, t: 0 });
          }
        }
        ctx.fillStyle = 'rgba(196,205,214,.55)'; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283); ctx.fill();
      }
      packets = packets.filter(function (p) {
        p.t += 0.018; if (p.t >= 1) return false;
        var x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t;
        var g = ctx.createRadialGradient(x, y, 0, x, y, 8); g.addColorStop(0, 'rgba(185,244,61,.95)'); g.addColorStop(1, 'rgba(185,244,61,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 8, 0, 6.283); ctx.fill();
        return true;
      });
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    }
    size(); frame();
    var ro = function () { size(); if (reduce) frame(); };
    on(window, 'resize', ro);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (e) { var v = e[0].isIntersecting; if (v && !visible) { visible = true; frame(); } else if (!v) { visible = false; cancelAnimationFrame(raf); } });
      io.observe(c); cleanups.push(function () { io.disconnect(); });
    }
    cleanups.push(function () { visible = false; cancelAnimationFrame(raf); });
  }


  /* v3.4 engineering studio: all estimates are local and illustrative. */
  var STUDIO = [ ['compare','GPU technology','Compare workload fit and memory architecture'], ['tour','Facility systems walkthrough','Explore facility systems'], ['tco','Total cost of ownership','Model capital and operating costs'], ['site','Site feasibility','Assess project readiness'], ['architecture','Architecture builder','Size a GPU cluster'], ['request','Capacity request','Prepare a qualified project inquiry'], ['investment','Investment & partnerships','Explore development opportunities'], ['knowledge','Knowledge center','Read and export planning guidance'], ['memory','AI model sizing','Estimate model memory and accelerator count'], ['economics','Hosting economics','Model revenue and break-even occupancy'], ['cashflow','Investment cash flow','Evaluate discounted project costs'], ['electrical','Electrical capacity','Plan rack density and utility headroom'] ];
  STUDIO=STUDIO.concat([["construction", "Construction estimator", "Budget a facility build"], ["ownership", "Cloud versus ownership", "Compare cloud and owned GPU costs"], ["returns", "Project returns", "Estimate ROI, NPV and IRR"], ["scenarios", "Capacity scenarios", "Compare three capacity options"], ["renewables", "Renewable energy planning", "Plan annual renewable matching"], ["layout", "Rack layout planner", "Estimate rack hall area"]]);
  STUDIO=STUDIO.concat([['catalog','Accelerator catalog','Compare NVIDIA and AMD families'],['visualizer','Facility visualizer','Explore a configurable rack layout'],['projects','Project workspace','Create, save, compare and print project scenarios']]);
  STUDIO=STUDIO.concat([['advisor','Infrastructure advisor','Workload-based planning guidance'],['proposal','Proposal studio','Prepare a preliminary scope'],['pipeline','Opportunity workspace','Track local commercial opportunities']]);
  /* v4.37: a photo on top of every engineering resource card. */
  var STUDIO_PHOTOS = {knowledge:'rb-knowledge',request:'rb-request',architecture:'rb-architecture',site:'rb-site',tco:'rb-tco',tour:'rb-tour',compare:'rb-compare',memory:'rb-memory',catalog:'rb-catalog',layout:'rb-layout',renewables:'rb-renewables',scenarios:'rb-scenarios',returns:'rb-returns',ownership:'rb-ownership',construction:'rb-construction',electrical:'rb-electrical',cashflow:'rb-cashflow',economics:'rb-economics',investment:'aicampus',visualizer:'rb-visualizer',projects:'rb-projects',advisor:'rb-advisor',proposal:'rb-proposal',pipeline:'rb-pipeline',lifecycle:'rb-lifecycle',diligence:'rb-diligence',portfolio:'rb-portfolio'};
  STUDIO=STUDIO.concat([['lifecycle','Project lifecycle','Track milestones and delivery readiness'],['diligence','Investor diligence','Assess evidence and unresolved risks'],['portfolio','Portfolio reporting','Review local project records and export assessments']]);
  var LIFE_STAGES=['Discovery','Feasibility','Design','Procurement','Construction','Commissioning','Operations'];
  var DILIGENCE=['Site control','Utility commitment','Permits and zoning','Demand evidence','Capital plan','Cooling strategy','Connectivity','Independent technical review'];
  function cleanLifecycle(x){if(!x||typeof x.name!=='string'||!x.name.trim()||!LIFE_STAGES.includes(x.stage)||!Number.isFinite(x.budget)||x.budget<0||!Number.isFinite(x.progress)||x.progress<0||x.progress>100)return null;return {name:x.name.trim().slice(0,100),stage:x.stage,budget:x.budget,progress:x.progress,notes:String(x.notes||'').slice(0,500)};}
  function portfolioModel(records){var valid=records.map(cleanLifecycle).filter(Boolean);return {count:valid.length,budget:valid.reduce(function(a,x){return a+x.budget;},0),progress:valid.length?valid.reduce(function(a,x){return a+x.progress;},0)/valid.length:0,completed:valid.filter(function(x){return x.progress===100;}).length};}
  function lifecyclePanels(){return studioPanel('lifecycle','Project lifecycle workspace','<p>Local planning records only. No authentication or shared storage. Do not enter confidential information.</p><form id="life-form"><div class="studio-fields"><label class="studio-field">Project name<input type="text" id="life-name" required maxlength="100"></label><label class="studio-field">Stage<select id="life-stage">'+LIFE_STAGES.map(function(x){return '<option>'+x+'</option>';}).join('')+'</select></label>'+field('life-budget','Indicative budget (USD)',0,0,1000000000000,1)+field('life-progress','Progress (%)',0,0,100,1)+'<label class="studio-field">Next milestone / notes<textarea id="life-notes" maxlength="500"></textarea></label></div><div class="advanced-actions"><button class="btn" type="submit">Save project</button><button class="btn-ghost" type="button" id="life-reset">New record</button></div></form><p id="life-status" role="status"></p><div id="life-list" class="studio-table"></div>')+studioPanel('diligence','Investor diligence checklist','<p>Self-assessment only; checked items are not independently verified. No investment offering or recommendation.</p><div class="rw-rate">'+RW_DILI.map(function(x,i){return '<label><span>'+esc(x[1])+' <small>'+esc(x[0])+'</small></span><select data-rw-dili="'+i+'">'+RW_DSTAT.map(function(t,k){return '<option value="'+k+'">'+t+'</option>';}).join('')+'</select></label>';}).join('')+'</div><output id="diligence-out" class="studio-result" aria-live="polite"></output><button class="btn-ghost" id="diligence-inquiry" type="button">Attach gaps to inquiry</button>')+studioPanel('portfolio','Portfolio reporting','<p>Summary of lifecycle records stored in this browser. Budgets are indicative and progress is self-reported.</p><div id="portfolio-out" class="studio-result" aria-live="polite"></div><div class="advanced-actions"><button class="btn" id="portfolio-export" type="button">Export JSON</button><button class="btn-ghost" id="portfolio-print" type="button">Print / save PDF</button></div><div id="portfolio-report" class="v37-report"></div>');}
  function initLifecycle(inquiry){var records=[],edit=-1,key='wincom-lifecycle-v1';try{var raw=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(raw))records=raw.map(cleanLifecycle).filter(Boolean).slice(0,100);}catch(e){}var form=$('life-form');function reset(){edit=-1;form.reset();}function draw(){var m=portfolioModel(records);$('portfolio-out').textContent=m.count+' projects · $'+fmt(m.budget,0)+' indicative budget · '+fmt(m.progress,1)+'% mean progress · '+m.completed+' at 100%';$('life-list').innerHTML=records.length?'<table><thead><tr><th>Project</th><th>Stage</th><th>Progress</th><th>Budget</th><th>Actions</th></tr></thead><tbody>'+records.map(function(x,i){return '<tr><td>'+esc(x.name)+'</td><td>'+esc(x.stage)+'</td><td>'+x.progress+'%</td><td>$'+fmt(x.budget,0)+'</td><td><button type="button" class="btn-ghost" data-life-edit="'+i+'">Edit</button> <button type="button" class="btn-ghost" data-life-delete="'+i+'">Delete</button></td></tr>';}).join('')+'</tbody></table>':'<p>No lifecycle records yet.</p>';}function persist(){try{localStorage.setItem(key,JSON.stringify(records));$('life-status').textContent='Local records updated.';}catch(e){$('life-status').textContent='Storage unavailable; changes are in memory only.';}draw();}on(form,'submit',function(e){e.preventDefault();if(!form.checkValidity())return;var x=cleanLifecycle({name:$('life-name').value,stage:$('life-stage').value,budget:+$('life-budget').value,progress:+$('life-progress').value,notes:$('life-notes').value});if(!x)return;if(edit>=0)records[edit]=x;else if(records.length<100)records.push(x);else{$('life-status').textContent='Limit of 100 records reached.';return;}reset();persist();});on($('life-reset'),'click',reset);on($('life-list'),'click',function(e){var b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-life-edit')){edit=+b.dataset.lifeEdit;var x=records[edit];if(!x)return;['name','stage','budget','progress','notes'].forEach(function(k){$('life-'+k).value=x[k];});$('life-name').focus();}else if(b.hasAttribute('data-life-delete')&&window.confirm('Delete this local project?')){records.splice(+b.dataset.lifeDelete,1);reset();persist();}});function gaps(){return Array.from(document.querySelectorAll('[data-diligence]')).filter(function(x){return !x.checked;}).map(function(x){return DILIGENCE[+x.dataset.diligence];});}function assess(){$('diligence-out').textContent=(DILIGENCE.length-gaps().length)+' of '+DILIGENCE.length+' items self-reported complete. Outstanding: '+(gaps().join(', ')||'none reported');}document.querySelectorAll('[data-diligence]').forEach(function(x){on(x,'change',assess);});on($('portfolio-export'),'click',function(){var url=URL.createObjectURL(new Blob([JSON.stringify({version:SITE.version,summary:portfolioModel(records),records:records},null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='wincom-portfolio.json';a.click();setTimeout(function(){URL.revokeObjectURL(url);},1000);});on($('portfolio-print'),'click',function(){$('portfolio-report').innerHTML='<h1>WINCOMAI DATACENTER</h1><h2>Local project portfolio</h2><p>'+esc($('portfolio-out').textContent)+'</p>'+records.map(function(x){return '<h3>'+esc(x.name)+'</h3><p>'+esc(x.stage)+' · '+x.progress+'% · $'+fmt(x.budget,0)+'</p><p>'+esc(x.notes)+'</p>';}).join('')+'<p>Self-reported planning information. Not a quotation or investment offering.</p>';document.body.classList.add('v39-print');try{window.print();}finally{document.body.classList.remove('v39-print');}});draw();assess();}
  function projectModel(v){var a=architectureModel(v.gpus,v.perNode,v.perRack,v.watts,v.overhead,v.pue);return Object.assign(a,{annualMWh:a.facility*8760*v.load/100/1000,annualEnergyCost:a.facility*8760*v.load/100*v.rate});}
  function projectPanels(){return studioPanel('catalog','Accelerator catalog','<p>Representative families as of December 2026, not inventory. Confirm exact SKU, software support, power and benchmark results with vendors.</p><div class="studio-table"><table><thead><tr><th>Family</th><th>Workload focus</th><th>Verify</th></tr></thead><tbody>'+[['NVIDIA H100 / H200', 'Training and inference', 'HBM, NVLink, CUDA'], ['NVIDIA B200 / GB200 / B300 / GB300', 'Large model and rack-scale computing', 'Cooling, fabric, system configuration'], ['NVIDIA Vera Rubin NVL72', 'Rack-scale training and agentic inference', 'Rack power, liquid cooling, availability'], ['AMD Instinct MI300X / MI325X', 'Memory-intensive inference and training', 'ROCm, HBM, framework compatibility'], ['AMD Instinct MI350X / MI355X', 'Large model training and inference', 'Cooling option, software and system availability'], ['AMD Instinct MI400 series (Helios)', 'Rack-scale AI; MI430X for HPC and sovereign AI', 'Exact SKU, ROCm support and delivery timing']].map(function(r){return '<tr>'+r.map(function(x){return '<td>'+esc(x)+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div><p><a href="https://www.nvidia.com/en-us/data-center/" target="_blank" rel="noopener">NVIDIA data center</a> · <a href="https://www.amd.com/en/products/accelerators/instinct.html" target="_blank" rel="noopener">AMD Instinct</a></p>')+studioPanel('visualizer','Interactive facility visualizer','<p>Rack layout visualization, not a construction drawing. Change the layout and viewing angle.</p><div class="studio-fields">'+field('vis-rows','Rows',4,1,10,1)+field('vis-cols','Racks per row',6,1,12,1)+field('vis-angle','Rotation (degrees)',-25,-60,60,1)+'</div><div class="v37-viewport"><div id="vis-floor" class="v37-floor"></div></div><output id="vis-count" aria-live="polite"></output>')+studioPanel('projects','Project planning workspace','<p>Save up to 20 scenarios in this browser. No account or cloud synchronization. Do not enter confidential information.</p><form id="project-form"><div class="studio-fields"><label class="studio-field">Project name<input type="text" id="pr-name" maxlength="80" required value=""></label><label class="studio-field">Workload<select id="pr-work"><option>Training</option><option>Inference</option><option>HPC</option><option>Mixed</option></select></label><label class="studio-field">Region<select id="pr-region"><option>North America</option><option>Middle East</option><option>Other</option></select></label>'+field('pr-gpus','GPUs',128,1,1000000,1)+field('pr-perNode','GPUs per node',8,1,128,1)+field('pr-perRack','Nodes per rack',4,1,100,1)+field('pr-watts','Watts per GPU',700,1,10000,1)+field('pr-overhead','Other IT power (%)',30,0,200,1)+field('pr-pue','PUE',1.25,1,3,.01)+field('pr-load','Average load (%)',75,0,100,1)+field('pr-rate','Electricity ($/kWh)',.12,0,10,.01)+'</div><output id="pr-result" class="studio-result" aria-live="polite"></output><div class="advanced-actions"><button class="btn" type="submit">Save scenario</button><button class="btn-ghost" type="button" id="pr-print">Print / save PDF</button><button class="btn-ghost" type="button" id="pr-inquiry">Attach to inquiry</button></div></form><p id="pr-status" role="status"></p><h4>Saved scenarios · side-by-side comparison</h4><div id="pr-saved" class="studio-table"></div><div id="pr-report" class="v37-report"></div>');}
  function initProjects(inquiry){var keys=['gpus','perNode','perRack','watts','overhead','pue','load','rate'],form=$('project-form'),saved=[],storage='wincom-projects-v1';try{var raw=JSON.parse(localStorage.getItem(storage)||'[]');if(Array.isArray(raw))saved=raw.filter(function(x){return x&&typeof x.name==='string'&&keys.every(function(k){return Number.isFinite(x[k])&&x[k]>=0;})&&x.perNode>0&&x.perRack>0&&x.pue>=1;}).slice(0,20);}catch(e){}function current(){if(!form.checkValidity())return null;var v={name:$('pr-name').value.trim(),work:$('pr-work').value,region:$('pr-region').value};if(!v.name)return null;keys.forEach(function(k){v[k]=+$('pr-'+k).value;});return v;}function summary(v){var a=projectModel(v);return a.installed+' GPUs · '+a.racks+' racks · '+fmt(a.facility,1)+' kW facility · '+fmt(a.annualMWh,1)+' MWh/year · $'+fmt(a.annualEnergyCost,0)+'/year energy';}function update(){var v=current();$('pr-result').textContent=v?summary(v):'Enter valid project assumptions.';$('pr-print').disabled=$('pr-inquiry').disabled=!v;}function persist(){try{localStorage.setItem(storage,JSON.stringify(saved));$('pr-status').textContent='Saved scenarios updated.';}catch(e){$('pr-status').textContent='Browser storage unavailable; scenarios remain in memory only.';}draw();}function draw(){$('pr-saved').innerHTML=saved.length?'<table><thead><tr><th>Project</th><th>Workload / region</th><th>Estimated capacity and energy</th><th>Actions</th></tr></thead><tbody>'+saved.map(function(v,i){return '<tr><td>'+esc(v.name)+'</td><td>'+esc(String(v.work||'')+' / '+String(v.region||''))+'</td><td>'+esc(summary(v))+'</td><td><button type="button" class="btn-ghost" data-load="'+i+'">Load</button> <button type="button" class="btn-ghost" data-delete="'+i+'">Delete</button></td></tr>';}).join('')+'</tbody></table>':'<p>No saved scenarios yet.</p>';}on(form,'input',update);on(form,'submit',function(e){e.preventDefault();var v=current();if(!v)return;if(saved.length>=20){$('pr-status').textContent='Delete a scenario before saving another.';return;}saved.push(v);persist();});on($('pr-saved'),'click',function(e){var b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-delete')){saved.splice(+b.dataset.delete,1);persist();}else if(b.hasAttribute('data-load')){var v=saved[+b.dataset.load];if(!v)return;keys.concat(['name','work','region']).forEach(function(k){$('pr-'+k).value=v[k];});update();}});on($('pr-inquiry'),'click',function(){var v=current();if(v)inquiry('Project: '+v.name+'; '+v.work+'; '+v.region+'; '+summary(v));});on($('pr-print'),'click',function(){var v=current();if(!v)return;$('pr-report').innerHTML='<h1>WINCOMAI DATACENTER</h1><h2>Preliminary project feasibility assessment</h2><p>'+esc(v.name)+' · '+esc(v.work)+' · '+esc(v.region)+'</p><h3>Planning assumptions</h3><dl>'+keys.map(function(k){return '<dt>'+esc(k)+'</dt><dd>'+esc(String(v[k]))+'</dd>';}).join('')+'</dl><h3>Estimated results</h3><p>'+esc(summary(v))+'</p><p>Preliminary estimates only. Validate power, cooling, topology, cost and site constraints independently. Not a quotation or capacity commitment.</p><p>WincomAI '+esc(SITE.version)+' · '+esc(SITE.domain)+'</p>';document.body.classList.add('v37-print');try{window.print();}finally{document.body.classList.remove('v37-print');}});function visual(){var ids=['vis-rows','vis-cols','vis-angle'],els=ids.map($);if(!els.every(function(e){return e.checkValidity()&&e.value!=='';}))return;var r=+els[0].value,c=+els[1].value,a=+els[2].value,f=$('vis-floor');f.style.gridTemplateColumns='repeat('+c+',1fr)';f.style.transform='rotateX(48deg) rotateZ('+a+'deg)';f.innerHTML=Array.from({length:r*c},function(){return '<span class="v37-rack"><i></i></span>';}).join('');$('vis-count').textContent=r*c+' racks · '+r+' rows';}['vis-rows','vis-cols','vis-angle'].forEach(function(id){on($(id),'input',visual);});visual();draw();update();}
  function photoBand(title){var key=title.toLowerCase(), kind=/energy|cooling/.test(key)?'cooling':/gpu|computing|research|ai cloud/.test(key)?'compute':/dubai|fairfax|hyperscale|capacity/.test(key)?'campus':'hall';return '<section class="photo-band"><div class="wrap"><figure><img src="'+(env().mode==='gas'?SITE.domain+'/':'')+'visuals/'+kind+'.svg" alt="Engineering '+kind+' infrastructure rendering" loading="lazy" width="1200" height="680"><figcaption>Engineering illustration · Not a facility photograph</figcaption></figure><div><span class="eyebrow">Infrastructure perspective</span><h2>'+esc(title)+'</h2><p>Connect compute requirements with facility power, thermal design, connectivity and operational readiness.</p></div></div></section>';}

  /* ===== v4.39: full resource workspaces for every Engineering resources tab ===== */
  function rwNum(n, d) { return Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: d == null ? 1 : d }) : 'N/A'; }
  function rwUsd(n) { return Number.isFinite(n) ? (n < 0 ? '−$' : '$') + Math.abs(n).toLocaleString('en-US', { maximumFractionDigits: 0 }) : 'N/A'; }
  function rwPct(n, d) { return Number.isFinite(n) ? rwNum(n, d == null ? 1 : d) + '%' : 'N/A'; }
  function rwKpis(list) { return '<div class="rw-kpis">' + list.map(function (k) { return '<div><small>' + esc(k[0]) + '</small><strong>' + esc(k[1]) + '</strong>' + (k[2] ? '<span>' + esc(k[2]) + '</span>' : '') + '</div>'; }).join('') + '</div>'; }
  function rwBars(rows, f) {
    var max = Math.max.apply(null, rows.map(function (r) { return Math.abs(r[1]) || 0; })) || 1;
    return '<div class="rw-bars">' + rows.map(function (r) { var v = Number(r[1]) || 0; return '<div class="rw-bar"><span>' + esc(r[0]) + '</span><i class="' + (v < 0 ? 'neg' : (r[2] || '')) + '" style="--w:' + (Math.abs(v) / max * 100).toFixed(1) + '%"></i><b>' + esc((f || rwNum)(v)) + '</b></div>'; }).join('') + '</div>';
  }
  function rwTable(head, rows) { return '<div class="studio-table rw-table"><table><thead><tr>' + head.map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(String(c)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }
  function rwLine(labels, series, f) {
    var W = 640, H = 220, P = 44, R = 28, all = [];
    series.forEach(function (s) { all = all.concat(s.values); });
    var lo = Math.min.apply(null, all.concat([0])), hi = Math.max.apply(null, all.concat([0])); if (hi === lo) hi = lo + 1;
    function x(i) { return P + (labels.length < 2 ? 0 : i * (W - P - R) / (labels.length - 1)); }
    function y(v) { return 12 + (hi - v) * (H - 40) / (hi - lo); }
    var cls = ['l1', 'l2', 'l3'];
    return '<figure class="rw-line"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(series.map(function (s) { return s.name; }).join(' and ')) + ' chart">' +
      '<line x1="' + P + '" x2="' + (W - R) + '" y1="' + y(0).toFixed(1) + '" y2="' + y(0).toFixed(1) + '" class="axis"/>' +
      [hi, lo].map(function (v) { return '<text x="4" y="' + (y(v) + 4).toFixed(1) + '">' + esc((f || rwNum)(v)) + '</text>'; }).join('') +
      labels.map(function (l, i) { return (labels.length <= 12 || i % Math.ceil(labels.length / 10) === 0) ? '<text x="' + x(i).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(l) + '</text>' : ''; }).join('') +
      series.map(function (s, k) { return '<polyline class="' + cls[k % 3] + '" points="' + s.values.map(function (v, i) { return x(i).toFixed(1) + ',' + y(v).toFixed(1); }).join(' ') + '"/>' + s.values.map(function (v, i) { return '<circle class="' + cls[k % 3] + '" cx="' + x(i).toFixed(1) + '" cy="' + y(v).toFixed(1) + '" r="3"><title>' + esc(s.name + ' · ' + labels[i] + ': ' + (f || rwNum)(v)) + '</title></circle>'; }).join(''); }).join('') +
      '</svg><figcaption>' + series.map(function (s, k) { return '<span class="' + cls[k % 3] + '">' + esc(s.name) + '</span>'; }).join('') + '</figcaption></figure>';
  }
  function rwCsv(head, rows) { function cell(v) { var s = String(v == null ? '' : v); if (/^[\s]*[=+\-@\t\r]/.test(s) && typeof v === 'string') s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; } return [head].concat(rows).map(function (r) { return r.map(cell).join(','); }).join('\r\n'); }

  /* Detailed models behind the ten calculator tabs plus TCO and architecture (pure; tested in Node). */
  function rwDetail(kind, v) {
    var r, rows, i;
    if (kind === 'memory') {
      r = advancedModels('memory', v); var weights = r.weightsGB, reserve = (weights + v[2]) * v[3] / 100;
      var prec = [['FP32', 32], ['BF16 / FP16', 16], ['FP8', 8], ['INT4 / FP4', 4]].map(function (p) { var w = v[0] * p[1] / 8, t = (w + v[2]) * (1 + v[3] / 100); return [p[0], rwNum(w, 1), rwNum(t, 1), Math.ceil(t / (v[4] * v[5] / 100))]; });
      var sizes = [24, 48, 80, 96, 141, 192, 288].map(function (g) { return [g + ' GB', Math.ceil(r.totalGB / (g * v[5] / 100)), rwNum(Math.ceil(r.totalGB / (g * v[5] / 100)) * g, 0) + ' GB']; });
      return { kpis: [['Weights', rwNum(weights, 1) + ' GB'], ['Total required', rwNum(r.totalGB, 1) + ' GB'], ['Minimum GPUs', String(r.gpus), 'at ' + v[4] + ' GB each'], ['Bytes / parameter', rwNum(v[1] / 8, 2)]],
        bars: [['Model weights', weights], ['Runtime / KV cache', v[2]], ['Reserve', reserve]], barFmt: function (x) { return rwNum(x, 1) + ' GB'; },
        tables: [{ title: 'Precision options', head: ['Precision', 'Weights (GB)', 'Total (GB)', 'GPUs'], rows: prec }, { title: 'GPU memory options', head: ['GPU memory', 'GPUs needed', 'Aggregate memory'], rows: sizes }],
        notes: ['KV cache grows with context length × batch size × layers; size it for your longest supported context.', 'Tensor and pipeline parallel layouts can need more GPUs than the aggregate-memory minimum.'] };
    }
    if (kind === 'economics') {
      r = advancedModels('economics', v); var energy = v[4] * v[5] * 8760;
      rows = [30, 40, 50, 60, 70, 80, 90, 100].map(function (o) { var x = advancedModels('economics', [v[0], o, v[2], v[3], v[4], v[5]]); return [o + '%', x.annualRevenue, x.annualMargin, x.annualRevenue ? 100 * x.annualMargin / x.annualRevenue : NaN]; });
      return { kpis: [['Annual revenue', rwUsd(r.annualRevenue)], ['Annual cost', rwUsd(r.annualCost)], ['Operating margin', rwUsd(r.annualMargin), r.annualRevenue ? rwPct(100 * r.annualMargin / r.annualRevenue) + ' of revenue' : ''], ['Break-even occupancy', rwPct(r.breakEvenPercent)]],
        bars: [['Revenue', r.annualRevenue, 'good'], ['Electricity', energy], ['Fixed OPEX', v[3]], ['Margin', r.annualMargin, 'good']], barFmt: rwUsd,
        line: { labels: rows.map(function (x) { return x[0]; }), series: [{ name: 'Revenue', values: rows.map(function (x) { return x[1]; }) }, { name: 'Margin', values: rows.map(function (x) { return x[2]; }) }], fmt: rwUsd },
        tables: [{ title: 'Occupancy sensitivity', head: ['Occupancy', 'Revenue', 'Margin', 'Margin %'], rows: rows.map(function (x) { return [x[0], rwUsd(x[1]), rwUsd(x[2]), rwPct(x[3])]; }) }],
        notes: ['Price per GPU-hour needed to break even at ' + v[1] + '% occupancy: $' + (r.annualCost / (v[0] * 8760 * v[1] / 100 || 1)).toFixed(2) + '.'] };
    }
    if (kind === 'cashflow') {
      r = advancedModels('cashflow', v); var cumN = v[0], cumP = v[0];
      rows = [[0, v[0], 1, v[0], v[0], v[0]]].concat(r.rows.map(function (x) { var df = 1 / Math.pow(1 + v[3] / 100, x.year); cumN += x.cost; cumP += x.cost * df; return [x.year, x.cost, df, x.cost * df, cumN, cumP]; }));
      return { kpis: [['Nominal cost', rwUsd(r.nominal)], ['Present value', rwUsd(r.presentValue)], ['Discount effect', rwUsd(r.nominal - r.presentValue)], ['Annualized PV', rwUsd(r.presentValue / v[4])]],
        line: { labels: rows.map(function (x) { return 'Y' + x[0]; }), series: [{ name: 'Cumulative nominal', values: rows.map(function (x) { return x[4]; }) }, { name: 'Cumulative PV', values: rows.map(function (x) { return x[5]; }) }], fmt: rwUsd },
        tables: [{ title: 'Year-by-year schedule', head: ['Year', 'Cost', 'Discount factor', 'Present value', 'Cumulative nominal', 'Cumulative PV'], rows: rows.map(function (x) { return [x[0], rwUsd(x[1]), rwNum(x[2], 4), rwUsd(x[3]), rwUsd(x[4]), rwUsd(x[5])]; }) }] };
    }
    if (kind === 'electrical') {
      r = advancedModels('electrical', v); var util = v[0] * 1000;
      rows = [15, 30, 50, 80, 130, 200, 250].map(function (k) { return [k + ' kW', Math.floor(r.itKW / k), k >= 50 ? 'Direct-to-chip liquid' : k >= 30 ? 'Rear-door or liquid assist' : 'Air with containment']; });
      return { kpis: [['Utility allocation', rwNum(util, 0) + ' kW'], ['Usable facility', rwNum(r.usableFacilityKW, 0) + ' kW'], ['IT capacity', rwNum(r.itKW, 0) + ' kW'], ['Racks at ' + v[3] + ' kW', String(r.racks)]],
        bars: [['Utility allocation', util], ['Planning reserve', util - r.usableFacilityKW], ['Cooling and losses', r.usableFacilityKW - r.itKW], ['IT load', r.itKW, 'good']], barFmt: function (x) { return rwNum(x, 0) + ' kW'; },
        tables: [{ title: 'Rack count by density', head: ['Rack density', 'Racks (power-limited)', 'Typical cooling'], rows: rows }],
        notes: ['2N electrical topologies need each side rated for the full load; confirm redundancy before counting usable capacity.'] };
    }
    if (kind === 'construction') {
      r = advancedModels('construction', v); var bm = v[0] * v[1];
      var split = [['Electrical (switchgear, UPS, distribution)', .40], ['Mechanical (cooling, heat rejection)', .25], ['Shell, core and structure', .20], ['Fit-out, controls and other', .15]];
      return { kpis: [['Total budget', rwUsd(r.total)], ['Per MW IT', rwUsd(r.total / v[0])], ['Per kW IT', rwUsd(r.total / v[0] / 1000)], ['Contingency', rwUsd(r.contingency)]],
        bars: [['Building and MEP', bm], ['Land and site', v[2]], ['Utility connection', v[3]], ['Contingency', r.contingency]], barFmt: rwUsd,
        tables: [{ title: 'Indicative building and MEP split (planning assumption)', head: ['Package', 'Share', 'Amount'], rows: split.map(function (s) { return [s[0], rwPct(s[1] * 100, 0), rwUsd(bm * s[1])]; }) },
          { title: 'Contingency sensitivity', head: ['Contingency', 'Total budget', 'Per MW IT'], rows: [10, 15, 20, 25, 30].map(function (c) { var t = (bm + v[2] + v[3]) * (1 + c / 100); return [c + '%', rwUsd(t), rwUsd(t / v[0])]; }) }],
        notes: ['The package split is a generic planning assumption, not a WincomAI estimate; replace it with contractor pricing.'] };
    }
    if (kind === 'ownership') {
      r = advancedModels('ownership', v); var cloudY = v[0] * 8760 * v[1] / 100 * v[2], cc = 0, oc = v[3], be = null; rows = [];
      for (i = 1; i <= v[5]; i++) { cc += cloudY; oc += v[4]; rows.push(['Year ' + i, cc, oc, cc - oc]); if (be === null && cc >= oc) be = i; }
      var hourly = (v[3] + v[4] * v[5]) / (v[0] * 8760 * v[5]);
      return { kpis: [['Cloud total', rwUsd(r.cloud)], ['Owned total', rwUsd(r.owned)], ['Difference', rwUsd(r.difference), r.difference >= 0 ? 'ownership lower' : 'cloud lower'], ['Ownership break-even', be ? 'Year ' + be : 'Not within term']],
        line: { labels: rows.map(function (x) { return x[0].replace('Year ', 'Y'); }), series: [{ name: 'Cumulative cloud', values: rows.map(function (x) { return x[1]; }) }, { name: 'Cumulative owned', values: rows.map(function (x) { return x[2]; }) }], fmt: rwUsd },
        tables: [{ title: 'Cumulative cost by year', head: ['Year', 'Cloud', 'Owned', 'Cloud minus owned'], rows: rows.map(function (x) { return [x[0], rwUsd(x[1]), rwUsd(x[2]), rwUsd(x[3])]; }) },
          { title: 'Utilization sensitivity', head: ['Billable use', 'Cloud total', 'Owned total', 'Lower cost'], rows: [25, 40, 55, 70, 85, 100].map(function (u) { var c = v[0] * 8760 * u / 100 * v[2] * v[5]; return [u + '%', rwUsd(c), rwUsd(r.owned), c > r.owned ? 'Ownership' : 'Cloud']; }) }],
        notes: ['Owned cost per installed GPU-hour over the term: $' + hourly.toFixed(2) + ' (all hours, before utilization).'] };
    }
    if (kind === 'returns') {
      r = advancedModels('returns', v); var cum = -v[0], cp = -v[0], pay = null; rows = [[0, -v[0], 1, -v[0], -v[0]]];
      for (i = 1; i <= v[3]; i++) { var df = 1 / Math.pow(1 + v[2] / 100, i); cum += v[1]; cp += v[1] * df; rows.push([i, v[1], df, v[1] * df, cum]); if (pay === null && cum >= 0) pay = i; }
      var npvRows = [4, 6, 8, 10, 12, 14, 16].map(function (d) { var n = -v[0]; for (var y = 1; y <= v[3]; y++) n += v[1] / Math.pow(1 + d / 100, y); return [d + '%', rwUsd(n), n >= 0 ? 'Meets rate' : 'Below rate']; });
      return { kpis: [['Simple ROI', rwPct(r.roi)], ['NPV at ' + v[2] + '%', rwUsd(r.npv)], ['IRR', Number.isFinite(r.irr) ? rwPct(r.irr) : 'N/A'], ['Simple payback', pay ? 'Year ' + pay : 'Not within term']],
        line: { labels: rows.map(function (x) { return 'Y' + x[0]; }), series: [{ name: 'Cumulative cash', values: rows.map(function (x) { return x[4]; }) }], fmt: rwUsd },
        tables: [{ title: 'Cash flow schedule', head: ['Year', 'Cash flow', 'Discount factor', 'Present value', 'Cumulative cash'], rows: rows.map(function (x) { return [x[0], rwUsd(x[1]), rwNum(x[2], 4), rwUsd(x[3]), rwUsd(x[4])]; }) },
          { title: 'NPV by discount rate', head: ['Discount rate', 'NPV', 'Result'], rows: npvRows }] };
    }
    if (kind === 'scenarios') {
      r = advancedModels('scenarios', v);
      rows = [['A', v[0], r.a, r.capitalA], ['B', v[1], r.b, r.capitalB], ['C', v[2], r.c, r.capitalC]];
      return { kpis: [['Smallest facility', rwNum(Math.min(r.a, r.b, r.c), 2) + ' MW'], ['Largest facility', rwNum(Math.max(r.a, r.b, r.c), 2) + ' MW'], ['Capital range', rwUsd(Math.min(r.capitalA, r.capitalB, r.capitalC)) + ' – ' + rwUsd(Math.max(r.capitalA, r.capitalB, r.capitalC))]],
        bars: rows.map(function (x) { return ['Scenario ' + x[0] + ' facility', x[2]]; }), barFmt: function (x) { return rwNum(x, 2) + ' MW'; },
        tables: [{ title: 'Scenario comparison', head: ['Scenario', 'IT (MW)', 'Facility (MW)', 'Capital', 'Annual energy at 75% load', 'Closest reference design'], rows: rows.map(function (x) { var p = closestProto(x[1] * 1000); return ['Scenario ' + x[0], rwNum(x[1], 2), rwNum(x[2], 2), rwUsd(x[3]), rwNum(x[2] * 8760 * .75, 0) + ' MWh', p.proto ? p.proto.name : '—']; }) }] };
    }
    if (kind === 'renewables') {
      r = advancedModels('renewables', v);
      var techs = [['Solar PV', 22], ['Onshore wind', 35], ['Offshore wind', 45], ['Geothermal / hydro', 80]];
      return { kpis: [['Annual demand', rwNum(r.demand, 0) + ' MWh'], ['Renewable target', rwNum(r.target, 0) + ' MWh'], ['Generation needed', rwNum(r.generation, 1) + ' MW', 'at ' + v[2] + '% capacity factor'], ['Unmatched', rwNum(r.unmatched, 0) + ' MWh']],
        bars: [['Matched by renewables', r.target, 'good'], ['Unmatched energy', r.unmatched]], barFmt: function (x) { return rwNum(x, 0) + ' MWh'; },
        tables: [{ title: 'Nameplate needed by technology (indicative capacity factors)', head: ['Technology', 'Capacity factor', 'Nameplate MW'], rows: techs.map(function (t) { return [t[0], t[1] + '%', rwNum(r.target / (8760 * t[1] / 100), 1)]; }) },
          { title: 'Renewable share sensitivity', head: ['Share', 'Target MWh', 'Nameplate MW at entered factor'], rows: [25, 50, 75, 100].map(function (s) { var t = r.demand * s / 100; return [s + '%', rwNum(t, 0), rwNum(t / (8760 * v[2] / 100), 1)]; }) }],
        notes: ['Annual matching is not 24/7 carbon-free energy; hourly matching needs storage or firm clean supply.'] };
    }
    if (kind === 'layout') {
      r = advancedModels('layout', v); var w = v[1] * v[2] + 2 * v[4], d = v[0] * v[3] + 2 * v[4];
      return { kpis: [['Racks', String(r.racks)], ['Hall footprint', rwNum(w, 1) + ' × ' + rwNum(d, 1) + ' m'], ['Area', rwNum(r.area, 0) + ' m²', rwNum(r.area * 10.7639, 0) + ' sq ft'], ['IT density', rwNum(r.it / r.area, 2) + ' kW/m²']],
        bars: [['Rack footprint', r.racks * v[2] * 1.2], ['Aisles and clearance', r.area - r.racks * v[2] * 1.2]], barFmt: function (x) { return rwNum(x, 0) + ' m²'; },
        plan: { rows: v[0], cols: v[1] },
        tables: [{ title: 'Hall summary', head: ['Measure', 'Value'], rows: [['IT load', rwNum(r.it, 0) + ' kW'], ['Heat to reject', rwNum(r.it * 3412.14, 0) + ' BTU/h'], ['Area per rack', rwNum(r.area / r.racks, 2) + ' m²'], ['Rack depth assumed for footprint', '1.2 m']] }] };
    }
    if (kind === 'tco') {
      r = tcoModel(v[0], v[1], v[2], v[3], v[4], v[5]); var e = r.energy * v[3]; rows = []; var c = v[0];
      for (i = 1; i <= v[5]; i++) { c += e + v[4]; rows.push(['Year ' + i, e, v[4], c]); }
      return { kpis: [['Total cost of ownership', rwUsd(r.total)], ['Annual operating', rwUsd(r.annual)], ['Energy share of OPEX', rwPct(100 * e / (r.annual || 1))], ['Cost per kW-year', rwUsd(r.total / (v[1] * v[5] || 1))]],
        bars: [['Initial capital', v[0]], ['Energy over term', e * v[5]], ['Other OPEX over term', v[4] * v[5]]], barFmt: rwUsd,
        line: { labels: rows.map(function (x) { return x[0].replace('Year ', 'Y'); }), series: [{ name: 'Cumulative cost', values: rows.map(function (x) { return x[3]; }) }], fmt: rwUsd },
        tables: [{ title: 'Year-by-year cost', head: ['Year', 'Energy', 'Other OPEX', 'Cumulative incl. capital'], rows: rows.map(function (x) { return [x[0], rwUsd(x[1]), rwUsd(x[2]), rwUsd(x[3])]; }) }] };
    }
    if (kind === 'architecture') {
      r = architectureModel(v[0], v[1], v[2], v[3], v[4], v[5]); var gpuKW = r.installed * v[3] / 1000;
      var leaf = Math.ceil(r.installed / 32), spine = Math.max(1, Math.ceil(leaf * 32 / 64)), links = r.installed + leaf * 32;
      var p = closestProto(r.it);
      return { kpis: [['Installed GPUs', String(r.installed)], ['Nodes / racks', r.nodes + ' / ' + r.racks], ['IT load', rwNum(r.it, 1) + ' kW'], ['Facility load', rwNum(r.facility, 1) + ' kW'], ['Per rack', rwNum(r.it / r.racks, 1) + ' kW']],
        bars: [['GPU power', gpuKW], ['Other IT', r.it - gpuKW], ['Facility overhead', r.facility - r.it]], barFmt: function (x) { return rwNum(x, 1) + ' kW'; },
        tables: [{ title: 'Preliminary bill of materials', head: ['Item', 'Quantity', 'Basis'], rows: [['GPU nodes', r.nodes, v[1] + ' GPUs per node'], ['Compute racks', r.racks, v[2] + ' nodes per rack'], ['Compute fabric NICs', r.installed, '1 per GPU (rail-optimized)'], ['Leaf switches (64-port)', leaf, '32 down / 32 up'], ['Spine switches (64-port)', spine, 'non-blocking two-tier'], ['Fabric links / optics pairs', links, 'host + leaf uplinks'], ['Management switches', r.racks, '1 per rack']] }],
        notes: ['Closest reference design: ' + (p.proto ? p.proto.name + ' (' + p.line + ')' : '—') + '.', 'Switch counts are aggregate lower bounds, not a validated topology.'] };
    }
    throw new Error('Unknown detail kind');
  }

  var RW_KNOW = [
    ['Compute', 'GPU sizing from model memory', 'Size accelerators from weights, KV cache and activations, then confirm with a benchmark.', ['Weights = parameters × bytes per parameter', 'Add KV cache for the longest supported context', 'Keep 10–20% headroom for runtime and fragmentation']],
    ['Compute', 'Training versus inference clusters', 'Training favors tightly coupled fabrics and checkpoint storage; inference favors latency, batching and availability.', ['Training: non-blocking fabric, fast checkpoints', 'Inference: autoscaling, model caching, SLOs', 'Mixed: separate pools or strict scheduling']],
    ['Compute', 'Accelerator selection checklist', 'Choose on memory capacity, bandwidth, precision support, software stack and delivery date — not peak FLOPS alone.', ['Confirm framework and kernel support', 'Check rack power and cooling requirements', 'Validate lead time and support terms']],
    ['Network', 'Rail-optimized fabrics', 'Connect each GPU position to its own leaf rail to keep collective traffic on one switch hop.', ['One NIC per GPU for compute traffic', 'Separate storage and management networks', 'Plan optics and cable lengths early']],
    ['Network', 'InfiniBand or Ethernet', 'Both can run large AI clusters; the choice depends on scale, operations skills and congestion control.', ['Benchmark collectives at target scale', 'Check telemetry and congestion features', 'Match the fabric to the storage design']],
    ['Power', 'Utility capacity and timing', 'Utility delivery dates set most AI facility schedules; secure them before design freeze.', ['Request a load letter and delivery date', 'Plan phased energization', 'Include planning reserve and future expansion']],
    ['Power', 'Redundancy topologies', 'N+1, 2N and distributed redundant designs trade cost for maintainability and fault tolerance.', ['Define concurrent maintainability goals', 'Confirm UPS ride-through and generator start', 'Model failure scenarios, not just capacity']],
    ['Power', 'Rack power distribution', 'High-density racks need higher-voltage distribution, busway and per-rack metering.', ['415 V or higher distribution reduces losses', 'Meter per rack and per phase', 'Plan breaker coordination and arc-flash studies']],
    ['Cooling', 'When to move to liquid cooling', 'Above roughly 30–50 kW per rack, air alone becomes impractical; direct-to-chip liquid is now common for AI racks.', ['Rear-door heat exchangers bridge mid densities', 'Direct-to-chip removes most GPU heat', 'Keep residual air cooling for the rest']],
    ['Cooling', 'Coolant distribution units', 'CDUs separate the facility water loop from the technology cooling loop and control supply temperature.', ['Size for flow and approach temperature', 'Plan N+1 CDUs and leak detection', 'Agree water quality and filtration']],
    ['Cooling', 'Heat rejection and water use', 'Dry coolers save water; evaporative systems save energy. Climate decides the balance.', ['Model annual hours above design temperature', 'Report WUE alongside PUE', 'Consider heat reuse where a user exists']],
    ['Delivery', 'Commissioning levels L1–L5', 'Commissioning moves from factory tests to integrated systems testing under simulated load.', ['L1 factory acceptance, L2 delivery checks', 'L3 start-up, L4 functional performance', 'L5 integrated systems test with load banks']],
    ['Delivery', 'Long-lead equipment', 'Transformers, switchgear, generators and chillers can drive the critical path.', ['Release long-lead orders early', 'Track supplier milestones weekly', 'Hold alternates for critical items']],
    ['Delivery', 'Acceptance criteria', 'Agree measurable acceptance tests before construction starts.', ['Power, cooling and network performance', 'Failure-mode demonstrations', 'Documentation and training handover']],
    ['Security', 'Tenant isolation', 'Isolate tenants at the network, storage, identity and physical layers.', ['Separate management and data planes', 'Encrypt data at rest and in transit', 'Log and review privileged access']],
    ['Security', 'Physical security layers', 'Layer perimeter, building, hall and cage controls with monitoring at each boundary.', ['Vehicle and visitor controls', 'Mantraps and two-factor entry to halls', 'CCTV retention aligned to policy']],
    ['Commercial', 'Total cost of ownership', 'Compare options over the same term with capital, energy, maintenance, staffing and refresh.', ['Use the same workload hours for each option', 'Include refresh and decommissioning', 'Test sensitivity to power price and utilization']],
    ['Commercial', 'Colocation, cloud or owned', 'Cloud buys speed, colocation buys control, ownership buys long-run cost advantage at high utilization.', ['Above ~60% steady utilization ownership often wins', 'Bursty demand favors cloud', 'Hybrid keeps a baseline owned']]
  ];
  var RW_TOUR = [
    { z: 'Compute hall', sys: ['GPU racks and nodes', 'Containment and service clearances', 'Rack PDUs and in-row sensors'], kpi: ['Rack inlet temperature', 'Rack power vs. rating', 'GPU health and error counts'], risk: ['Hot spots from blocked airflow', 'Overloaded rack circuits'], chk: ['Containment doors closed', 'No blanking-panel gaps', 'Rack labels match records'] },
    { z: 'Power chain', sys: ['Utility service and transformers', 'Switchgear and UPS', 'Generators and fuel', 'Busway and PDUs'], kpi: ['UPS load %', 'Battery health', 'Generator readiness'], risk: ['Single points of failure', 'Breaker coordination gaps'], chk: ['UPS alarms clear', 'Generator test logged', 'Arc-flash labels current'] },
    { z: 'Cooling loop', sys: ['CDUs and technology loop', 'CRAH / fan walls', 'Chillers or dry coolers'], kpi: ['Supply and return temperature', 'Flow rate and ΔT', 'Leak detection status'], risk: ['Coolant leaks', 'Loss of flow'], chk: ['CDU pressures in range', 'Leak sensors tested', 'Filters within service date'] },
    { z: 'Network fabric', sys: ['Leaf and spine switches', 'Structured fiber', 'Meet-me room'], kpi: ['Link errors', 'Optic temperature', 'Fabric utilization'], risk: ['Unlabeled patching', 'Single carrier path'], chk: ['Patch records updated', 'Diverse carrier routes', 'Spare optics on site'] },
    { z: 'Security perimeter', sys: ['Fence and vehicle gates', 'Access control and mantraps', 'CCTV and monitoring'], kpi: ['Access exceptions', 'Camera uptime', 'Visitor log completeness'], risk: ['Tailgating', 'Stale access rights'], chk: ['Access list reviewed', 'Cameras recording', 'Visitor log signed'] }
  ];
  var RW_SITE = [['Utility capacity and delivery date', 3], ['Land control and zoning', 3], ['Fiber and carrier diversity', 2], ['Water and heat rejection', 2], ['Permitting and environmental', 3], ['Natural hazard exposure', 2], ['Labor and contractor availability', 1], ['Tax incentives and policy', 1], ['Expansion land and power', 2], ['Proximity to demand / latency', 1]];
  var RW_DILI = [['Site & power', 'Site control documented'], ['Site & power', 'Utility capacity letter'], ['Site & power', 'Permits and zoning approvals'], ['Site & power', 'Environmental review'], ['Technical', 'Basis of design'], ['Technical', 'Cooling and density strategy'], ['Technical', 'Independent technical review'], ['Technical', 'Connectivity and carrier plan'], ['Commercial', 'Demand evidence / LOIs'], ['Commercial', 'Customer concentration analysis'], ['Commercial', 'Pricing and contract terms'], ['Commercial', 'Competitive landscape'], ['Financial & legal', 'Capital plan and sources'], ['Financial & legal', 'Financial model and sensitivities'], ['Financial & legal', 'Corporate and ownership documents'], ['Financial & legal', 'Insurance and risk allocation']];
  var RW_DSTAT = ['Not started', 'In progress', 'Evidence ready', 'Verified'];
  var RW_STAGES = ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'];
  var RW_GATES = { Discovery: ['Business need and workload defined', 'Sponsor and budget range agreed'], Feasibility: ['Site and utility options screened', 'Order-of-magnitude cost approved'], Design: ['Basis of design frozen', 'Long-lead items identified'], Procurement: ['Long-lead orders placed', 'Contractor appointed'], Construction: ['Weekly progress and safety reporting', 'Change control in place'], Commissioning: ['L1–L5 test scripts approved', 'Load-bank tests passed'], Operations: ['Handover documents accepted', 'Operations team trained'] };
  var RW_WP = [['wp1', 'White space fit-out', 'm²', 1200], ['wp2', 'Electrical distribution (UPS, PDUs, busway)', 'MVA', 2.5], ['wp3', 'Mechanical cooling (CDU / CRAH / heat rejection)', 'kW', 2000], ['wp4', 'Structured cabling and fiber backbone', 'points', 2000], ['wp5', 'GPU systems integration and rack-and-stack', 'racks', 24], ['wp6', 'BMS, EPMS and DCIM integration', 'scope', 1], ['wp7', 'Fire detection and suppression', 'zones', 4], ['wp8', 'Testing and commissioning L1–L5', 'weeks', 6]];
  var RW_PARTNER = { 'Landowner': ['Share parcel boundaries, zoning and utility proximity', 'Agree an option or lease structure for diligence', 'Joint utility feasibility request'], 'Utility / energy provider': ['Share available capacity and energization timeline', 'Discuss on-site generation or storage', 'Agree a phased load ramp'], 'Technology provider': ['Share platform roadmap and allocation', 'Agree reference architecture and support model', 'Plan a joint pilot deployment'], 'Developer / builder': ['Share delivery track record and capacity', 'Agree design standards and schedule', 'Define risk allocation and change control'], 'Investor': ['Share mandate, ticket size and return targets', 'Review the project pipeline under NDA', 'Agree diligence scope and timeline'] };

  function rwPanelExtra(id) {
    var calc = { memory: 1, economics: 1, cashflow: 1, electrical: 1, construction: 1, ownership: 1, returns: 1, scenarios: 1, renewables: 1, layout: 1, tco: 1, architecture: 1 };
    var head = '<div class="rw" id="rw-' + id + '"><div class="rw-head"><span class="eyebrow">Full workspace</span><div class="rw-tools"><button type="button" class="btn-ghost" data-rw-csv="' + id + '">Download CSV</button><button type="button" class="btn-ghost" data-rw-print="' + id + '">Print / save PDF</button><button type="button" class="btn-ghost" data-rw-copy="' + id + '">Copy summary</button></div></div>';
    if (calc[id]) return head + '<div class="rw-out" id="rw-' + id + '-out" aria-live="polite"></div></div>';
    var body = '';
    if (id === 'compare') body = '<div class="studio-fields">' + ['a', 'b'].map(function (k, j) { return '<label class="studio-field">Accelerator ' + k.toUpperCase() + '<select id="rw-cmp-' + k + '">' + GPU49.map(function (g, i) { return '<option value="' + i + '"' + ((j === 0 && g[0] === 'H200 SXM') || (j === 1 && g[0] === 'MI355X') ? ' selected' : '') + '>' + esc(g[1] + ' ' + g[0]) + '</option>'; }).join('') + '</select></label>'; }).join('') + field('rw-cmp-model', 'Model size to host (B params, FP8)', 405, 1, 10000, 1) + '</div>';
    if (id === 'tour') body = '<div class="rw-tour-nav"><button type="button" class="btn-ghost" id="rw-tour-prev">← Previous zone</button><span id="rw-tour-step"></span><button type="button" class="btn-ghost" id="rw-tour-next">Next zone →</button></div>';
    if (id === 'site') body = '<p>Rate each criterion on evidence, not intent. Weights reflect typical AI-facility risk.</p><div class="rw-rate">' + RW_SITE.map(function (c, i) { return '<label><span>' + esc(c[0]) + ' <small>weight ' + c[1] + '</small></span><select data-rw-site="' + i + '"><option value="0">No evidence</option><option value="1">Indicative</option><option value="2">Partial</option><option value="3">Confirmed</option></select></label>'; }).join('') + '</div>';
    if (id === 'request') body = '<div class="studio-fields"><label class="studio-field">Preferred accelerator<select id="rw-rq-gpu">' + GPU49.map(function (g, i) { return '<option value="' + i + '"' + (g[0] === 'B200' ? ' selected' : '') + '>' + esc(g[1] + ' ' + g[0]) + '</option>'; }).join('') + '</select></label><label class="studio-field">Cooling<select id="rw-rq-cool"><option>No preference</option><option>Air</option><option>Rear-door heat exchanger</option><option>Direct-to-chip liquid</option></select></label><label class="studio-field">Contract term<select id="rw-rq-term"><option>Monthly</option><option>1 year</option><option>3 years</option><option>5 years</option></select></label>' + field('rw-rq-storage', 'High-performance storage (TB)', 500, 0, 1e7, 1) + '<label class="studio-field">Compute fabric<select id="rw-rq-net"><option>InfiniBand</option><option>Ethernet (RoCE)</option><option>No preference</option></select></label><label class="studio-field">Organization<input type="text" id="rw-rq-org" maxlength="100"></label></div><div class="rw-checks">' + ['Data residency', 'SOC 2 controls', 'FedRAMP / government', 'HIPAA', 'Dedicated hardware', 'Private connectivity'].map(function (c) { return '<label><input type="checkbox" data-rw-rq value="' + esc(c) + '"> ' + esc(c) + '</label>'; }).join('') + '</div><div class="advanced-actions"><button type="button" class="btn" id="rw-rq-attach">Add full request to inquiry</button></div>';
    if (id === 'investment') body = '<div class="studio-fields"><label class="studio-field">I am a<select id="rw-iv-type">' + Object.keys(RW_PARTNER).map(function (k) { return '<option>' + esc(k) + '</option>'; }).join('') + '</select></label><label class="studio-field">Project stage<select id="rw-iv-stage"><option>Early concept</option><option>Site identified</option><option>Utility secured</option><option>Design underway</option><option>Under construction</option></select></label><label class="studio-field">Region<select id="rw-iv-region"><option>North America</option><option>Middle East</option><option>Europe</option><option>Asia-Pacific</option><option>Other</option></select></label>' + field('rw-iv-mw', 'Target IT capacity (MW)', 20, .1, 10000, .1) + field('rw-iv-cost', 'Capital intensity ($/MW IT)', 11000000, 0, 1e10, 1) + field('rw-iv-equity', 'Equity share (%)', 35, 0, 100, 1) + '</div><div class="advanced-actions"><button type="button" class="btn" id="rw-iv-attach">Add to partnership inquiry</button></div>';
    if (id === 'knowledge') body = '<div class="rw-know-tools"><input type="search" id="rw-know-q" placeholder="Search guides…" aria-label="Search guides"><div class="rw-chips" role="group" aria-label="Filter by topic">' + ['All'].concat(RW_KNOW.map(function (k) { return k[0]; }).filter(function (x, i, a) { return a.indexOf(x) === i; })).map(function (c, i) { return '<button type="button" class="rw-chip" data-rw-cat="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + '</button>'; }).join('') + '</div></div>';
    if (id === 'catalog') body = '<div class="studio-fields"><label class="studio-field">Vendor<select id="rw-cat-vendor"><option>All</option><option>NVIDIA</option><option>AMD</option></select></label>' + field('rw-cat-mem', 'Minimum memory (GB)', 0, 0, 1000, 1) + '<label class="studio-field">Sort by<select id="rw-cat-sort"><option value="3">Memory</option><option value="5">Bandwidth</option><option value="6">Power</option><option value="0">Name</option></select></label><label class="studio-field">Search<input type="search" id="rw-cat-q" placeholder="e.g. Blackwell, HBM3e"></label></div><p class="micro">Tick up to three accelerators to compare them below.</p>';
    if (id === 'visualizer') body = '<div class="studio-fields">' + field('rw-vis-kw', 'IT load per rack (kW)', 40, 1, 300, 1) + field('rw-vis-dt', 'Air ΔT (°F)', 20, 5, 40, 1) + field('rw-vis-crah', 'Cooling unit capacity (kW)', 250, 10, 2000, 1) + '<label class="studio-field">Containment<select id="rw-vis-cont"><option>Hot aisle</option><option>Cold aisle</option><option>None</option></select></label></div><p class="micro">Click a rack in the plan to inspect it.</p>';
    if (id === 'advisor') body = '';
    return head + body + '<div class="rw-out" id="rw-' + id + '-out" aria-live="polite"></div></div>';
  }

  /* Rebuilt commercial tabs: advisor, proposal studio and opportunity pipeline. */
  function commercialPanels() {
    return studioPanel('advisor', 'Infrastructure advisor', '<p>Answer a few questions to get a rule-based planning recommendation. Guidance only — not a live AI service or engineering approval.</p><div class="studio-fields"><label class="studio-field">Workload<select id="ad-work"><option>Training</option><option>Fine-tuning</option><option>Inference</option><option>HPC</option><option>Mixed</option></select></label>' + field('ad-params', 'Largest model (B parameters)', 70, 0.1, 10000, 0.1) + '<label class="studio-field">Precision<select id="ad-prec"><option value="16">BF16 / FP16</option><option value="8" selected>FP8</option><option value="4">INT4 / FP4</option></select></label>' + field('ad-gpus', 'Planned GPUs', 256, 1, 1000000, 1) + '<label class="studio-field">Latency need<select id="ad-lat"><option>Batch / offline</option><option>Interactive</option><option>Real-time</option></select></label><label class="studio-field">Data sensitivity<select id="ad-data"><option>Public</option><option>Confidential</option><option>Regulated</option><option>Government / classified</option></select></label><label class="studio-field">Timeline<select id="ad-time"><option>0–6 months</option><option>6–12 months</option><option>12–24 months</option><option>24+ months</option></select></label><label class="studio-field">Budget model<select id="ad-budget"><option>Operating (cloud / colocation)</option><option>Capital (owned)</option><option>Hybrid</option></select></label></div><button class="btn" id="ad-run" type="button">Generate recommendation</button><output class="studio-result" id="ad-out" aria-live="polite"></output>' + rwPanelExtra('advisor')) +
      studioPanel('proposal', 'Proposal studio', '<p>Build a structured preliminary scope of works for discussion. No binding pricing or capacity commitment.</p><form id="ps-form"><div class="studio-fields"><label class="studio-field">Project name<input type="text" id="ps-name" required maxlength="100" value="AI Data Hall — Phase 1"></label><label class="studio-field">Client / organization<input type="text" id="ps-client" maxlength="100" placeholder="Confidential client"></label><label class="studio-field">Site / region<input type="text" id="ps-site" maxlength="100" placeholder="e.g. Northern Virginia"></label>' + field('ps-mw', 'IT capacity (MW)', 2.5, 0.01, 10000, 0.01) + field('ps-racks', 'Racks', 24, 1, 100000, 1) + field('ps-weeks', 'Target duration (weeks)', 36, 1, 520, 1) + '</div><h4>Work packages</h4><div class="rw-wp">' + RW_WP.map(function (w) { return '<label><input type="checkbox" data-ps-wp="' + w[0] + '" checked> <span>' + esc(w[1]) + '</span><input type="number" min="0" step="any" value="' + w[3] + '" data-ps-qty="' + w[0] + '" aria-label="' + esc(w[1]) + ' quantity"><small>' + esc(w[2]) + '</small></label>'; }).join('') + '</div><div class="studio-fields"><label class="studio-field">Requirements and assumptions<textarea id="ps-scope" required maxlength="1500">Tier III-aligned design; direct-to-chip liquid cooling for GPU racks; 2N UPS; phased energization.</textarea></label><label class="studio-field">Exclusions<textarea id="ps-excl" maxlength="800">Landlord shell works; IT hardware supply; authority fees and permits.</textarea></label></div><div class="advanced-actions"><button class="btn" type="submit">Generate scope</button><button class="btn-ghost" type="button" id="ps-attach" disabled>Add to inquiry</button><button class="btn-ghost" type="button" id="ps-download" disabled>Download (.txt)</button><button class="btn-ghost" type="button" id="ps-print" disabled>Print / save PDF</button></div></form><div id="ps-doc" class="rw-doc" aria-live="polite"></div><pre id="ps-out" class="studio-result" hidden></pre>') +
      studioPanel('pipeline', 'Opportunity workspace', '<p>Local browser workspace only. Do not enter confidential or personal information. Not a shared CRM or authenticated portal.</p><form id="op-form"><div class="studio-fields"><label class="studio-field">Opportunity name<input type="text" id="op-name" required maxlength="100"></label><label class="studio-field">Segment<select id="op-seg"><option>Enterprise</option><option>AI lab / startup</option><option>Public sector</option><option>Research</option><option>Hyperscale / cloud</option></select></label><label class="studio-field">Region<select id="op-region"><option>North America</option><option>Middle East</option><option>Europe</option><option>Asia-Pacific</option></select></label>' + field('op-value', 'Value (USD)', 500000, 0, 1e12, 1) + field('op-prob', 'Probability (%)', 25, 0, 100, 1) + '<label class="studio-field">Stage<select id="op-stage">' + RW_STAGES.map(function (s) { return '<option>' + s + '</option>'; }).join('') + '</select></label><label class="studio-field">Expected close<input type="date" id="op-close"></label><label class="studio-field">Next step<input type="text" id="op-next" maxlength="120"></label></div><div class="advanced-actions"><button class="btn" type="submit">Save opportunity</button><button class="btn-ghost" type="button" id="op-reset">Clear form</button><button class="btn-ghost" type="button" id="op-csv">Export CSV</button></div></form><output id="op-status" aria-live="polite"></output><div id="op-kpis"></div><div id="op-board" class="rw-board"></div><div id="op-list" hidden></div>');
  }
  function advisorModel(a) {
    var bytes = a.prec / 8, weights = a.params * bytes, need = weights * (a.work === 'Training' ? 4 : a.work === 'Fine-tuning' ? 2.2 : 1.35);
    var fits = GPU49.filter(function (g) { return g[3] * .9 * 8 >= need || g[3] >= 141; }).sort(function (x, y) { return x[3] - y[3]; });
    var names = a.work === 'Inference' && a.params <= 70 ? ['H200 SXM', 'L40S', 'MI325X'] : a.work === 'Training' || a.params > 400 ? ['B300', 'Rubin', 'MI355X', 'MI455X'] : ['B200', 'H200 SXM', 'MI325X', 'MI355X'], pick = GPU49.filter(function (g) { return names.indexOf(g[0]) >= 0; });
    var watts = a.params > 400 || a.work === 'Training' ? 1200 : 900, it = a.gpus * watts / 1000 * 1.3, rackKW = a.work === 'Inference' ? 40 : 120;
    var p = closestProto(it), perGpu = Math.max(1, Math.ceil(need / (141 * .9)));
    var cooling = rackKW >= 50 ? 'Direct-to-chip liquid cooling with residual air (racks ~' + rackKW + ' kW)' : 'Air with containment or rear-door heat exchangers (racks ~' + rackKW + ' kW)';
    var fabric = a.work === 'Inference' ? 'Ethernet (RoCE) with a separate front-end network; scale-up domain within the node' : '400–800 Gb/s non-blocking InfiniBand or RoCE, rail-optimized, plus a dedicated storage network';
    var deploy = a.budget.indexOf('Capital') === 0 ? 'Owned facility or build-to-suit' : a.budget.indexOf('Operating') === 0 ? (a.time === '0–6 months' ? 'GPU cloud or existing colocation capacity' : 'Colocation with a reserved capacity ramp') : 'Owned baseline plus cloud burst';
    var sec = { 'Public': 'Standard tenant isolation and logging', 'Confidential': 'Dedicated hardware, encryption at rest and in transit, audited access', 'Regulated': 'Compliance mapping (SOC 2 / HIPAA as applicable), data residency and evidence collection', 'Government / classified': 'Government-authorized environment (e.g. FedRAMP High or accredited enclave), cleared staff and physical separation' }[a.data];
    var risks = []; if (a.time === '0–6 months' && a.budget.indexOf('Capital') === 0) risks.push('A new owned facility rarely delivers in under 6 months; plan interim capacity.');
    if (it > 5000) risks.push('Facility load above 5 MW: utility delivery date is likely the critical path.'); if (a.params > 400) risks.push('Models above 400B parameters need multi-node parallelism; validate fabric scaling.');
    if (a.work === 'Inference' && a.data !== 'Public') risks.push('Confirm data handling for prompts and outputs, including logging.'); if (!risks.length) risks.push('No major flags from these inputs; validate with a workload benchmark.');
    return { weightsGB: weights, memoryGB: need, gpusPerReplica: perGpu, itKW: it, facilityKW: it * 1.25, rackKW: rackKW, accelerators: pick.map(function (g) { return g[1] + ' ' + g[0]; }), cooling: cooling, fabric: fabric, deploy: deploy, security: sec, proto: p.proto ? p.proto.name : '—', protoId: p.proto ? p.proto.id : '', risks: risks, fits: fits.length };
  }
  function proposalText(d) {
    var L = ['WINCOMAI DATACENTER | Preliminary scope of works', 'Project: ' + d.name, 'Client: ' + (d.client || 'Confidential client'), 'Site / region: ' + (d.site || 'To be confirmed'), 'Capacity: ' + d.mw + ' MW IT · ' + d.racks + ' racks · target ' + d.weeks + ' weeks', '', 'WORK PACKAGES'];
    d.wps.forEach(function (w, i) { L.push('WP-0' + (i + 1) + '  ' + w.label + ' — ' + w.qty + ' ' + w.unit); });
    L.push('', 'REQUIREMENTS AND ASSUMPTIONS', d.scope, '', 'EXCLUSIONS', d.excl || 'None stated', '', 'INDICATIVE PHASING');
    [['Design and engineering', .2], ['Procurement and long-lead items', .25], ['Construction and installation', .4], ['Testing and commissioning', .15]].forEach(function (p) { L.push('- ' + p[0] + ': ~' + Math.max(1, Math.round(d.weeks * p[1])) + ' weeks'); });
    L.push('', 'DELIVERABLES', '- Basis of design and drawings', '- Equipment schedule and test scripts', '- Commissioning reports and O&M manuals', '', 'Subject to site survey, engineering review and commercial agreement. Not a quotation or capacity commitment.');
    return L.join('\n');
  }
  function pipelineModel(items) {
    var open = items.filter(function (x) { return x.stage !== 'Won' && x.stage !== 'Lost'; }), won = items.filter(function (x) { return x.stage === 'Won'; }), lost = items.filter(function (x) { return x.stage === 'Lost'; });
    function sum(a, f) { return a.reduce(function (s, x) { return s + f(x); }, 0); }
    return { count: items.length, open: sum(open, function (x) { return x.value; }), weighted: sum(open, function (x) { return x.value * x.prob / 100; }), won: sum(won, function (x) { return x.value; }), winRate: won.length + lost.length ? 100 * won.length / (won.length + lost.length) : NaN,
      byStage: RW_STAGES.map(function (s) { var a = items.filter(function (x) { return x.stage === s; }); return [s, a.length, sum(a, function (x) { return x.value; })]; }) };
  }
  function cleanOpp(x) { if (!x || typeof x.name !== 'string' || !x.name.trim()) return null; var map = { Discovery: 'Lead', Closed: 'Won' }, st = map[x.stage] || x.stage; if (RW_STAGES.indexOf(st) < 0) return null; var v = Number(x.value), p = Number(x.prob); return { name: x.name.trim().slice(0, 100), seg: String(x.seg || 'Enterprise').slice(0, 40), region: String(x.region || 'North America').slice(0, 40), value: Number.isFinite(v) && v >= 0 ? v : 0, prob: Number.isFinite(p) && p >= 0 && p <= 100 ? p : (st === 'Won' ? 100 : st === 'Lost' ? 0 : 25), stage: st, close: /^\d{4}-\d{2}-\d{2}$/.test(x.close || '') ? x.close : '', next: String(x.next || '').slice(0, 120) }; }
  function initCommercial(inquiry) {
    var last = null;
    function advise() { var v = { work: $('ad-work').value, params: +$('ad-params').value, prec: +$('ad-prec').value, gpus: +$('ad-gpus').value, lat: $('ad-lat').value, data: $('ad-data').value, time: $('ad-time').value, budget: $('ad-budget').value };
      if (!(v.params > 0 && v.gpus >= 1)) { $('ad-out').textContent = 'Enter a model size and GPU count.'; last = null; return; }
      var m = advisorModel(v); last = { v: v, m: m }; $('ad-out').textContent = 'Recommended: ' + m.deploy + ' · ' + m.accelerators.slice(0, 2).join(' or ') + ' · ' + rwNum(m.facilityKW / 1000, 2) + ' MW facility';
      var o = $('rw-advisor-out'); if (o) o.innerHTML = rwKpis([['Model memory', rwNum(m.memoryGB, 0) + ' GB', v.work + ' at ' + (v.prec === 16 ? 'BF16' : v.prec === 8 ? 'FP8' : 'INT4')], ['GPUs per replica', String(m.gpusPerReplica), 'at 141 GB class'], ['IT load', rwNum(m.itKW, 0) + ' kW'], ['Facility load', rwNum(m.facilityKW, 0) + ' kW', 'PUE 1.25']]) +
        rwTable(['Area', 'Recommendation'], [['Accelerator class', m.accelerators.join(', ')], ['Deployment model', m.deploy], ['Cooling', m.cooling], ['Network fabric', m.fabric], ['Security and compliance', m.security], ['Closest reference design', m.proto]]) +
        '<h4>Risks to address</h4><ul class="rw-list">' + m.risks.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' + (m.protoId ? '<p><a class="btn-ghost" href="' + protoHref(m.protoId) + '">Open the ' + esc(m.proto) + ' prototype →</a> <button type="button" class="btn" id="ad-attach">Add to inquiry</button></p>' : '');
      var b = $('ad-attach'); if (b) on(b, 'click', function () { inquiry('Infrastructure advisor: ' + v.work + ', ' + v.params + 'B params, ' + v.gpus + ' GPUs, ' + v.data + ', ' + v.time + '. Recommendation: ' + m.deploy + '; ' + m.accelerators.join(', ') + '; ' + rwNum(m.facilityKW, 0) + ' kW facility.'); }); }
    on($('ad-run'), 'click', advise); ['ad-work', 'ad-params', 'ad-prec', 'ad-gpus', 'ad-lat', 'ad-data', 'ad-time', 'ad-budget'].forEach(function (id) { on($(id), 'change', advise); }); advise();
    RW_EXPORT.advisor = function () { if (!last) return null; return { title: 'Infrastructure advisor', head: ['Item', 'Value'], rows: [['Workload', last.v.work], ['Model (B params)', last.v.params], ['GPUs', last.v.gpus], ['Data sensitivity', last.v.data], ['Timeline', last.v.time], ['Deployment', last.m.deploy], ['Accelerators', last.m.accelerators.join('; ')], ['Cooling', last.m.cooling], ['Fabric', last.m.fabric], ['Security', last.m.security], ['IT kW', Math.round(last.m.itKW)], ['Reference design', last.m.proto]].concat(last.m.risks.map(function (r) { return ['Risk', r]; })) }; };
    var proposal = '';
    function psData() { return { name: $('ps-name').value.trim(), client: $('ps-client').value.trim(), site: $('ps-site').value.trim(), mw: +$('ps-mw').value, racks: +$('ps-racks').value, weeks: +$('ps-weeks').value, scope: $('ps-scope').value.trim(), excl: $('ps-excl').value.trim(), wps: RW_WP.filter(function (w) { return document.querySelector('[data-ps-wp="' + w[0] + '"]').checked; }).map(function (w) { return { label: w[1], unit: w[2], qty: +document.querySelector('[data-ps-qty="' + w[0] + '"]').value || 0 }; }) }; }
    function psClear() { proposal = ''; $('ps-out').textContent = ''; $('ps-doc').innerHTML = ''; ['ps-attach', 'ps-download', 'ps-print'].forEach(function (id) { $(id).disabled = true; }); }
    on($('ps-form'), 'input', psClear);
    on($('ps-form'), 'submit', function (e) { e.preventDefault(); if (!$('ps-form').checkValidity()) { $('ps-form').reportValidity(); return; } var d = psData(); proposal = proposalText(d); $('ps-out').textContent = proposal;
      $('ps-doc').innerHTML = '<article class="rw-paper"><header><b>WINCOMAI DATACENTER</b><span>Preliminary scope of works</span></header><h3>' + esc(d.name) + '</h3><p>' + esc(d.client || 'Confidential client') + ' · ' + esc(d.site || 'Site to be confirmed') + ' · ' + rwNum(d.mw, 2) + ' MW IT · ' + d.racks + ' racks · ' + d.weeks + ' weeks</p>' + rwTable(['Package', 'Scope', 'Quantity'], d.wps.map(function (w, i) { return ['WP-0' + (i + 1), w.label, rwNum(w.qty, 2) + ' ' + w.unit]; })) + '<div class="rw-two"><div><h4>Requirements and assumptions</h4><p>' + esc(d.scope) + '</p></div><div><h4>Exclusions</h4><p>' + esc(d.excl || 'None stated') + '</p></div></div><p class="micro">Subject to site survey, engineering review and commercial agreement. Not a quotation or capacity commitment.</p></article>';
      ['ps-attach', 'ps-download', 'ps-print'].forEach(function (id) { $(id).disabled = false; }); });
    on($('ps-attach'), 'click', function () { if (proposal) inquiry(proposal); });
    on($('ps-download'), 'click', function () { if (proposal) rwDownload('WincomAI-scope-of-works.txt', proposal, 'text/plain'); });
    on($('ps-print'), 'click', function () { if (proposal) rwPrint('Preliminary scope of works', $('ps-doc').innerHTML); });
    var items = [], key = 'wincom-opportunities-v2', edit = -1;
    try { var raw = JSON.parse(localStorage.getItem(key) || localStorage.getItem('wincom-opportunities-v1') || '[]'); if (Array.isArray(raw)) items = raw.map(cleanOpp).filter(Boolean).slice(0, 100); } catch (e) { }
    function save(msg) { try { localStorage.setItem(key, JSON.stringify(items)); $('op-status').textContent = msg || 'Saved on this browser.'; } catch (e) { $('op-status').textContent = 'Storage unavailable; changes are temporary.'; } draw(); }
    function draw() { var m = pipelineModel(items);
      $('op-kpis').innerHTML = rwKpis([['Open pipeline', rwUsd(m.open)], ['Weighted pipeline', rwUsd(m.weighted)], ['Won', rwUsd(m.won)], ['Win rate', Number.isFinite(m.winRate) ? rwPct(m.winRate, 0) : '—'], ['Opportunities', String(m.count)]]);
      $('op-board').innerHTML = items.length ? RW_STAGES.map(function (s, si) { var a = items.map(function (x, i) { return [x, i]; }).filter(function (p) { return p[0].stage === s; }); return '<div class="rw-col"><h4>' + s + ' <small>' + a.length + ' · ' + rwUsd(m.byStage[si][2]) + '</small></h4>' + a.map(function (p) { var x = p[0], i = p[1]; return '<div class="rw-card"><strong>' + esc(x.name) + '</strong><span>' + rwUsd(x.value) + ' · ' + x.prob + '%</span><small>' + esc(x.seg + ' · ' + x.region) + (x.close ? ' · close ' + esc(x.close) : '') + '</small>' + (x.next ? '<em>' + esc(x.next) + '</em>' : '') + '<div><select aria-label="Move ' + esc(x.name) + '" data-op-stage="' + i + '">' + RW_STAGES.map(function (t) { return '<option' + (t === x.stage ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select><button type="button" class="btn-ghost" data-op-edit="' + i + '">Edit</button><button type="button" class="btn-ghost" data-op-delete="' + i + '">Delete</button></div></div>'; }).join('') + '</div>'; }).join('') : '<p>No opportunities yet. Add one above to start the board.</p>';
      $('op-list').innerHTML = items.map(function (x) { return '<div class="op-row">' + esc(x.name) + '</div>'; }).join(''); }
    function reset() { edit = -1; $('op-form').reset(); }
    on($('op-form'), 'submit', function (e) { e.preventDefault(); if (!$('op-form').checkValidity()) return; var x = cleanOpp({ name: $('op-name').value, seg: $('op-seg').value, region: $('op-region').value, value: +$('op-value').value, prob: +$('op-prob').value, stage: $('op-stage').value, close: $('op-close').value, next: $('op-next').value }); if (!x) return; if (edit >= 0) items[edit] = x; else if (items.length < 100) items.push(x); else { $('op-status').textContent = 'Limit of 100 opportunities reached.'; return; } reset(); save(); });
    on($('op-reset'), 'click', reset);
    on($('op-board'), 'change', function (e) { var i = e.target.getAttribute('data-op-stage'); if (i != null && items[+i]) { items[+i].stage = e.target.value; if (e.target.value === 'Won') items[+i].prob = 100; if (e.target.value === 'Lost') items[+i].prob = 0; save('Stage updated.'); } });
    on($('op-board'), 'click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('data-op-delete')) { if (window.confirm('Delete this local opportunity?')) { items.splice(+b.dataset.opDelete, 1); save('Opportunity deleted.'); } } else if (b.hasAttribute('data-op-edit')) { edit = +b.dataset.opEdit; var x = items[edit]; $('op-name').value = x.name; $('op-seg').value = x.seg; $('op-region').value = x.region; $('op-value').value = x.value; $('op-prob').value = x.prob; $('op-stage').value = x.stage; $('op-close').value = x.close; $('op-next').value = x.next; $('op-name').focus(); } });
    on($('op-csv'), 'click', function () { rwDownload('WincomAI-opportunities.csv', rwCsv(['Opportunity', 'Segment', 'Region', 'Value USD', 'Probability %', 'Weighted USD', 'Stage', 'Expected close', 'Next step'], items.map(function (x) { return [x.name, x.seg, x.region, x.value, x.prob, Math.round(x.value * x.prob / 100), x.stage, x.close, x.next]; })), 'text/csv'); });
    draw();
  }

  var RW_EXPORT = {};
  function rwDownload(name, text, type) { var url = URL.createObjectURL(new Blob([text], { type: type || 'text/plain' })), a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000); }
  function rwPrint(title, html) { var r = $('rw-report'); if (!r) return; r.innerHTML = '<h1>WINCOMAI DATACENTER</h1><h2>' + esc(title) + '</h2>' + html + '<p>Preliminary planning output. Not a quotation, engineering approval or capacity commitment. ' + esc(SITE.domain) + ' · v' + esc(SITE.version) + '</p>'; document.body.classList.add('rw-print'); try { window.print(); } finally { document.body.classList.remove('rw-print'); } }
  function rwRender(d) {
    var h = (d.kpis ? rwKpis(d.kpis) : '') + '<div class="rw-viz">' + (d.bars ? '<div><h4>Breakdown</h4>' + rwBars(d.bars, d.barFmt) + '</div>' : '') + (d.line ? '<div><h4>Trend</h4>' + rwLine(d.line.labels, d.line.series, d.line.fmt) + '</div>' : '') + (d.plan ? '<div><h4>Plan view</h4>' + rwPlan(d.plan.rows, d.plan.cols) + '</div>' : '') + '</div>';
    (d.tables || []).forEach(function (t) { h += '<h4>' + esc(t.title) + '</h4>' + rwTable(t.head, t.rows); });
    if (d.notes) h += '<ul class="rw-list">' + d.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>';
    return h;
  }
  function rwPlan(rows, cols, sel, kw) {
    rows = Math.min(rows, 40); cols = Math.min(cols, 40); var rw = 16, rd = 22, gap = 20, W = cols * rw + 60, H = rows * (rd + gap) + 40, s = '';
    for (var r = 0; r < rows; r++) { var y = 20 + r * (rd + gap); s += '<text x="4" y="' + (y + 15) + '">R' + (r + 1) + '</text>'; if (r < rows - 1) s += '<rect class="aisle ' + (r % 2 ? 'hot' : 'cold') + '" x="30" y="' + (y + rd + 2) + '" width="' + cols * rw + '" height="' + (gap - 4) + '"/>';
      for (var c = 0; c < cols; c++) s += '<rect class="prack' + (sel && sel[0] === r && sel[1] === c ? ' sel' : '') + '" data-rr="' + r + '" data-rc="' + c + '" x="' + (30 + c * rw) + '" y="' + y + '" width="' + (rw - 2) + '" height="' + rd + '" rx="2"><title>Row ' + (r + 1) + ', rack ' + (c + 1) + (kw ? ' · ' + kw + ' kW' : '') + '</title></rect>'; }
    return '<svg class="rw-plan" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Rack plan, ' + rows + ' rows of ' + cols + ' racks">' + s + '</svg>';
  }

  function initRw(inquiry) {
    var host = $('engineering'); if (!host) return;
    function nums(ids) { var els = ids.map($); return els.every(function (e) { return e && e.value !== '' && e.checkValidity() && Number.isFinite(+e.value); }) ? els.map(function (e) { return +e.value; }) : null; }
    function calcIds(id) { if (id === 'tco') return ['tc-cap', 'tc-kw', 'tc-load', 'tc-rate', 'tc-ops', 'tc-years']; if (id === 'architecture') return ['ar-gpu', 'ar-node', 'ar-rack', 'ar-w', 'ar-oh', 'ar-pue']; var m = ADVANCED.find(function (x) { return x[0] === id; }); return m[3].map(function (_, i) { return 'adv-' + id + '-' + i; }); }
    ['memory', 'economics', 'cashflow', 'electrical', 'construction', 'ownership', 'returns', 'scenarios', 'renewables', 'layout', 'tco', 'architecture'].forEach(function (id) {
      var ids = calcIds(id), out = $('rw-' + id + '-out'), last = null, defaults = ids.map(function (x) { return $(x).defaultValue; });
      function upd() { var v = nums(ids); last = null; if (!v) { out.innerHTML = '<p class="micro">Enter valid values in every field to see the full analysis.</p>'; return; } try { last = rwDetail(id, v); out.innerHTML = rwRender(last); } catch (e) { out.innerHTML = '<p class="micro">These inputs cannot be analyzed.</p>'; } }
      ids.forEach(function (x) { on($(x), 'input', upd); }); upd();
      var panel = $('studio-' + id), tools = panel.querySelector('.rw-tools'); if (tools && !tools.querySelector('[data-rw-reset]')) { tools.insertAdjacentHTML('afterbegin', '<button type="button" class="btn-ghost" data-rw-reset>Reset defaults</button>'); on(tools.querySelector('[data-rw-reset]'), 'click', function () { ids.forEach(function (x, i) { $(x).value = defaults[i]; $(x).dispatchEvent(new Event('input', { bubbles: true })); }); }); }
      RW_EXPORT[id] = function () { if (!last) return null; var labels = ids.map(function (x) { var l = document.querySelector('label[for="' + x + '"]'); return l ? l.childNodes[0].textContent.trim() : x; }), v = nums(ids), rows = labels.map(function (l, i) { return ['Input', l, v[i]]; }); (last.kpis || []).forEach(function (k) { rows.push(['Result', k[0], k[1]]); }); (last.tables || []).forEach(function (t) { t.rows.forEach(function (r) { rows.push([t.title].concat(r.map(String))); }); }); return { title: $('studio-title-' + id).textContent, head: ['Section', 'Item', 'Value'], rows: rows, html: out.innerHTML }; };
    });

    /* GPU technology center: head-to-head comparison. */
    function cmp() { var a = GPU49[+$('rw-cmp-a').value], b = GPU49[+$('rw-cmp-b').value], need = (+$('rw-cmp-model').value || 0) * 1.35, o = $('rw-compare-out');
      var rows = [['Memory (GB)', a[3], b[3]], ['Memory type', a[4], b[4]], ['Bandwidth (TB/s)', a[5], b[5]], ['Planning power (W)', a[6], b[6]], ['Memory per kW (GB)', a[3] / a[6] * 1000, b[3] / b[6] * 1000], ['Bandwidth per kW (TB/s)', a[5] / a[6] * 1000, b[5] / b[6] * 1000], ['GPUs for model (FP8 + 35%)', Math.ceil(need / (a[3] * .9)), Math.ceil(need / (b[3] * .9))], ['Form factor', a[7], b[7]], ['Best fit', a[8], b[8]]];
      o.innerHTML = '<div class="rw-vs"><div><b>' + esc(a[1] + ' ' + a[0]) + '</b><small>' + esc(a[2]) + '</small></div><span>vs</span><div><b>' + esc(b[1] + ' ' + b[0]) + '</b><small>' + esc(b[2]) + '</small></div></div>' + rwTable(['Metric', a[0], b[0]], rows.map(function (r) { return [r[0], typeof r[1] === 'number' ? rwNum(r[1], 2) : (r[1] == null ? '—' : r[1]), typeof r[2] === 'number' ? rwNum(r[2], 2) : (r[2] == null ? '—' : r[2])]; })) +
        '<div class="rw-viz"><div><h4>Memory (GB)</h4>' + rwBars([[a[0], a[3]], [b[0], b[3], 'alt']]) + '</div><div><h4>Bandwidth (TB/s)</h4>' + rwBars([[a[0], a[5] || 0], [b[0], b[5] || 0, 'alt']], function (x) { return rwNum(x, 2); }) + '</div></div><p><a href="' + href({ page: gpuSlug(a) }) + '">' + esc(a[0]) + ' reference →</a> · <a href="' + href({ page: gpuSlug(b) }) + '">' + esc(b[0]) + ' reference →</a></p>';
      RW_EXPORT.compare = function () { return { title: 'Accelerator comparison', head: ['Metric', a[0], b[0]], rows: rows.map(function (r) { return [r[0], r[1] == null ? '' : (typeof r[1] === 'number' ? Math.round(r[1] * 100) / 100 : r[1]), r[2] == null ? '' : (typeof r[2] === 'number' ? Math.round(r[2] * 100) / 100 : r[2])]; }), html: o.innerHTML }; }; }
    ['rw-cmp-a', 'rw-cmp-b', 'rw-cmp-model'].forEach(function (x) { on($(x), 'input', cmp); on($(x), 'change', cmp); }); cmp();

    /* Facility walkthrough: zone detail, checklist and navigation. */
    var tz = 0, tkey = 'wincom-tour-checks-v1', tchk = {}; try { tchk = JSON.parse(localStorage.getItem(tkey) || '{}') || {}; } catch (e) { }
    function tourDraw() { var z = RW_TOUR[tz], done = 0, total = 0; RW_TOUR.forEach(function (q, qi) { q.chk.forEach(function (_, ci) { total++; if (tchk[qi + '-' + ci]) done++; }); });
      $('rw-tour-step').textContent = 'Zone ' + (tz + 1) + ' of ' + RW_TOUR.length + ' · ' + done + ' of ' + total + ' checks complete';
      $('rw-tour-out').innerHTML = '<h4>' + esc(z.z) + '</h4><div class="rw-three"><div><h5>Key systems</h5><ul class="rw-list">' + z.sys.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div><div><h5>What to monitor</h5><ul class="rw-list">' + z.kpi.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div><div><h5>Common risks</h5><ul class="rw-list">' + z.risk.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div><h5>Walkthrough checklist</h5><div class="rw-checks">' + z.chk.map(function (c, ci) { return '<label><input type="checkbox" data-rw-tchk="' + tz + '-' + ci + '"' + (tchk[tz + '-' + ci] ? ' checked' : '') + '> ' + esc(c) + '</label>'; }).join('') + '</div>' + rwBars(RW_TOUR.map(function (q, qi) { return [q.z, q.chk.filter(function (_, ci) { return tchk[qi + '-' + ci]; }).length / q.chk.length * 100]; }), function (x) { return rwPct(x, 0); });
      host.querySelectorAll('[data-tour]').forEach(function (x) { x.setAttribute('aria-pressed', String(+x.dataset.tour === tz)); }); }
    function tourGo(i) { tz = (i + RW_TOUR.length) % RW_TOUR.length; $('tour-info').textContent = ['Compute hall: GPU racks, service clearances and high-speed fabric.', 'Power chain: utility, switchgear, UPS and distribution; redundancy depends on design.', 'Cooling loop: heat capture, coolant distribution and heat rejection.', 'Network fabric: redundant paths, switching and workload-specific interconnect.', 'Security perimeter: controlled entry, monitoring and tenant boundaries.'][tz]; tourDraw(); }
    host.querySelectorAll('[data-tour]').forEach(function (b) { on(b, 'click', function () { tz = +b.dataset.tour; tourDraw(); }); });
    on($('rw-tour-prev'), 'click', function () { tourGo(tz - 1); }); on($('rw-tour-next'), 'click', function () { tourGo(tz + 1); });
    on($('rw-tour-out'), 'change', function (e) { var k = e.target.getAttribute('data-rw-tchk'); if (k) { tchk[k] = e.target.checked; try { localStorage.setItem(tkey, JSON.stringify(tchk)); } catch (x) { } tourDraw(); } });
    tourDraw();
    RW_EXPORT.tour = function () { var rows = []; RW_TOUR.forEach(function (q, qi) { q.chk.forEach(function (c, ci) { rows.push([q.z, c, tchk[qi + '-' + ci] ? 'Complete' : 'Open']); }); }); return { title: 'Facility walkthrough checklist', head: ['Zone', 'Check', 'Status'], rows: rows }; };

    /* Site feasibility: weighted scoring. */
    var skey = 'wincom-site-score-v1'; try { var sv = JSON.parse(localStorage.getItem(skey) || '[]'); host.querySelectorAll('[data-rw-site]').forEach(function (s, i) { if (sv[i] >= 0 && sv[i] <= 3) s.value = String(sv[i]); }); } catch (e) { }
    function siteScore() { var sel = Array.from(host.querySelectorAll('[data-rw-site]')), got = 0, max = 0, vals = sel.map(function (s) { return +s.value; });
      RW_SITE.forEach(function (c, i) { got += c[1] * vals[i]; max += c[1] * 3; }); var pct = 100 * got / max, band = pct >= 75 ? ['Advance to detailed due diligence', 'good'] : pct >= 45 ? ['Conditional — close the gaps below first', 'warn'] : ['Early stage — significant evidence missing', 'bad'];
      var gaps = RW_SITE.map(function (c, i) { return [c[0], c[1], vals[i]]; }).filter(function (x) { return x[2] < 2; }).sort(function (x, y) { return y[1] - x[1] || x[2] - y[2]; });
      try { localStorage.setItem(skey, JSON.stringify(vals)); } catch (e) { }
      $('rw-site-out').innerHTML = rwKpis([['Weighted score', rwPct(pct, 0)], ['Recommendation', band[0]], ['Open gaps', String(gaps.length)]]) + '<div class="rw-meter ' + band[1] + '"><i style="--w:' + pct.toFixed(1) + '%"></i></div>' + rwBars(RW_SITE.map(function (c, i) { return [c[0], vals[i] / 3 * 100]; }), function (x) { return rwPct(x, 0); }) + (gaps.length ? '<h4>Priority gaps</h4><ul class="rw-list">' + gaps.slice(0, 6).map(function (g) { return '<li>' + esc(g[0]) + ' (weight ' + g[1] + ')</li>'; }).join('') + '</ul>' : '');
      RW_EXPORT.site = function () { return { title: 'Site feasibility scoring', head: ['Criterion', 'Weight', 'Rating (0–3)'], rows: RW_SITE.map(function (c, i) { return [c[0], c[1], vals[i]]; }).concat([['Weighted score %', '', Math.round(pct)]]), html: $('rw-site-out').innerHTML }; }; }
    host.querySelectorAll('[data-rw-site]').forEach(function (s) { on(s, 'change', siteScore); }); siteScore();

    /* Capacity request: full specification. */
    function rqSpec() { var g = GPU49[+$('rw-rq-gpu').value], n = +$('rq-gpu').value || 0, a = architectureModel(n, 8, 4, g[6], 30, 1.25), p = closestProto(a.it), checks = Array.from(host.querySelectorAll('[data-rw-rq]:checked')).map(function (c) { return c.value; });
      var spec = { gpu: g[1] + ' ' + g[0], n: n, work: $('rq-work').value, region: $('rq-region').value, time: $('rq-time').value, cool: $('rw-rq-cool').value, term: $('rw-rq-term').value, storage: +$('rw-rq-storage').value || 0, net: $('rw-rq-net').value, org: $('rw-rq-org').value.trim(), req: checks, a: a, proto: p.proto ? p.proto.name : '—' };
      $('rw-request-out').innerHTML = rwKpis([['Accelerators', n + ' × ' + g[0]], ['Estimated IT load', rwNum(a.it, 0) + ' kW'], ['Facility load', rwNum(a.facility, 0) + ' kW', 'PUE 1.25 assumption'], ['Racks', String(a.racks), 'at 4 × 8-GPU nodes'], ['Aggregate GPU memory', rwNum(n * g[3] / 1000, 1) + ' TB']]) + rwTable(['Requirement', 'Value'], [['Workload', spec.work], ['Region', spec.region], ['Timeline', spec.time], ['Cooling', spec.cool + (a.it / a.racks > 40 && spec.cool === 'Air' ? ' — racks above 40 kW usually need liquid assist' : '')], ['Contract term', spec.term], ['Storage', rwNum(spec.storage, 0) + ' TB'], ['Fabric', spec.net], ['Compliance and isolation', checks.join(', ') || 'None specified'], ['Closest reference design', spec.proto]]);
      return spec; }
    function rqText(s) { return 'Capacity request (detailed): ' + s.n + ' × ' + s.gpu + '; ' + s.work + '; ' + s.region + '; ' + s.time + '; cooling: ' + s.cool + '; term: ' + s.term + '; storage: ' + s.storage + ' TB; fabric: ' + s.net + (s.req.length ? '; requirements: ' + s.req.join(', ') : '') + (s.org ? '; organization: ' + s.org : '') + '. Estimated ' + Math.round(s.a.it) + ' kW IT across ' + s.a.racks + ' racks.'; }
    var rqLast = null; Array.from($('studio-request').querySelectorAll('input,select')).forEach(function (x) { on(x, 'input', function () { rqLast = rqSpec(); }); on(x, 'change', function () { rqLast = rqSpec(); }); }); rqLast = rqSpec();
    on($('rw-rq-attach'), 'click', function () { if (!$('rq-gpu').checkValidity()) { $('rq-gpu').reportValidity(); return; } rqLast = rqSpec(); inquiry(rqText(rqLast)); });
    RW_EXPORT.request = function () { var s = rqSpec(); return { title: 'GPU capacity request', head: ['Field', 'Value'], rows: [['Accelerator', s.gpu], ['GPUs', s.n], ['Workload', s.work], ['Region', s.region], ['Timeline', s.time], ['Cooling', s.cool], ['Term', s.term], ['Storage TB', s.storage], ['Fabric', s.net], ['Requirements', s.req.join('; ')], ['Organization', s.org], ['IT kW', Math.round(s.a.it)], ['Racks', s.a.racks]], text: rqText(s), html: $('rw-request-out').innerHTML }; };

    /* Investment & partnerships. */
    function inv() { var t = $('rw-iv-type').value, mw = +$('rw-iv-mw').value || 0, cost = +$('rw-iv-cost').value || 0, eq = +$('rw-iv-equity').value || 0, capex = mw * cost, p = closestProto(mw * 1000);
      var docs = { 'Early concept': ['Concept brief and target market', 'Indicative site criteria'], 'Site identified': ['Site plan and title summary', 'Utility proximity and capacity inquiry'], 'Utility secured': ['Utility capacity letter', 'Interconnection timeline'], 'Design underway': ['Basis of design', 'Cost plan and schedule'], 'Under construction': ['Construction progress reports', 'Commissioning plan'] }[$('rw-iv-stage').value];
      $('rw-investment-out').innerHTML = rwKpis([['Indicative capital', rwUsd(capex)], ['Equity at ' + eq + '%', rwUsd(capex * eq / 100)], ['Debt / other', rwUsd(capex * (1 - eq / 100))], ['Reference design', p.proto ? p.proto.name : '—']]) + rwBars([['Equity', capex * eq / 100, 'good'], ['Debt / other', capex * (1 - eq / 100)]], rwUsd) + '<div class="rw-two"><div><h4>Suggested engagement path</h4><ol class="rw-list">' + RW_PARTNER[t].map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '<li>Mutual NDA, then joint feasibility review</li></ol></div><div><h4>Documents to prepare</h4><ul class="rw-list">' + docs.concat(['Ownership and authority to transact']).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div></div>';
      return { t: t, stage: $('rw-iv-stage').value, region: $('rw-iv-region').value, mw: mw, capex: capex, eq: eq }; }
    Array.from($('studio-investment').querySelectorAll('input,select')).forEach(function (x) { on(x, 'input', inv); on(x, 'change', inv); }); inv();
    on($('rw-iv-attach'), 'click', function () { var s = inv(); inquiry('Partnership inquiry: ' + s.t + '; stage: ' + s.stage + '; region: ' + s.region + '; ' + s.mw + ' MW IT; indicative capital ' + rwUsd(s.capex) + ' (' + s.eq + '% equity). Subject to due diligence and agreement.'); var f = $('f_interest'); if (f && Array.from(f.options).some(function (o) { return o.value === 'partnership'; })) f.value = 'partnership'; });
    RW_EXPORT.investment = function () { var s = inv(); return { title: 'Investment & partnerships', head: ['Field', 'Value'], rows: [['Partner type', s.t], ['Stage', s.stage], ['Region', s.region], ['IT MW', s.mw], ['Indicative capital USD', Math.round(s.capex)], ['Equity %', s.eq]], html: $('rw-investment-out').innerHTML }; };

    /* Knowledge center: searchable library. */
    var kcat = 'All'; function know() { var q = ($('rw-know-q').value || '').toLowerCase(), list = RW_KNOW.filter(function (k) { return (kcat === 'All' || k[0] === kcat) && (!q || (k.join(' ') + k[3].join(' ')).toLowerCase().indexOf(q) >= 0); });
      $('rw-knowledge-out').innerHTML = '<p class="micro">' + list.length + ' of ' + RW_KNOW.length + ' guides</p><div class="rw-guides">' + list.map(function (k) { return '<details class="rw-guide"><summary><small>' + esc(k[0]) + '</small>' + esc(k[1]) + '</summary><p>' + esc(k[2]) + '</p><ul class="rw-list">' + k[3].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details>'; }).join('') + '</div>' + (list.length ? '' : '<p>No guides match. Try another term.</p>'); }
    on($('rw-know-q'), 'input', know); host.querySelectorAll('[data-rw-cat]').forEach(function (b) { on(b, 'click', function () { kcat = b.dataset.rwCat; host.querySelectorAll('[data-rw-cat]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); know(); }); }); know();
    RW_EXPORT.knowledge = function () { return { title: 'Knowledge center library', head: ['Topic', 'Guide', 'Summary', 'Key points'], rows: RW_KNOW.map(function (k) { return [k[0], k[1], k[2], k[3].join(' | ')]; }) }; };

    /* Accelerator catalog: filter, sort and compare. */
    var cpick = []; function cat() { var vend = $('rw-cat-vendor').value, min = +$('rw-cat-mem').value || 0, sort = +$('rw-cat-sort').value, q = ($('rw-cat-q').value || '').toLowerCase();
      var list = GPU49.map(function (g, i) { return [g, i]; }).filter(function (p) { var g = p[0]; return (vend === 'All' || g[1] === vend) && g[3] >= min && (!q || g.join(' ').toLowerCase().indexOf(q) >= 0); }).sort(function (x, y) { return sort === 0 ? String(x[0][0]).localeCompare(y[0][0]) : (y[0][sort] || 0) - (x[0][sort] || 0); });
      $('rw-catalog-out').innerHTML = '<p class="micro">' + list.length + ' of ' + GPU49.length + ' accelerators</p><div class="studio-table rw-table"><table><thead><tr><th scope="col">Compare</th><th scope="col">Accelerator</th><th scope="col">Architecture</th><th scope="col">Memory</th><th scope="col">Bandwidth</th><th scope="col">Planning W</th><th scope="col">Form</th><th scope="col">Workload</th></tr></thead><tbody>' + list.map(function (p) { var g = p[0]; return '<tr><td><input type="checkbox" aria-label="Compare ' + esc(g[0]) + '" data-rw-cpick="' + p[1] + '"' + (cpick.indexOf(p[1]) >= 0 ? ' checked' : '') + '></td><td><a href="' + href({ page: gpuSlug(g) }) + '">' + esc(g[1] + ' ' + g[0]) + '</a></td><td>' + esc(g[2]) + '</td><td>' + g[3] + ' GB ' + esc(g[4]) + '</td><td>' + (g[5] == null ? '—' : g[5] + ' TB/s') + '</td><td>' + g[6] + '</td><td>' + esc(g[7]) + '</td><td>' + esc(g[8]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        (cpick.length ? '<h4>Selected comparison</h4><div class="rw-viz"><div><h5>Memory (GB)</h5>' + rwBars(cpick.map(function (i) { return [GPU49[i][0], GPU49[i][3]]; })) + '</div><div><h5>Bandwidth (TB/s)</h5>' + rwBars(cpick.map(function (i) { return [GPU49[i][0], GPU49[i][5] || 0, 'alt']; }), function (x) { return rwNum(x, 2); }) + '</div><div><h5>Planning power (W)</h5>' + rwBars(cpick.map(function (i) { return [GPU49[i][0], GPU49[i][6]]; })) + '</div></div>' : '');
      RW_EXPORT.catalog = function () { return { title: 'Accelerator catalog', head: ['Accelerator', 'Vendor', 'Architecture', 'Memory GB', 'Memory type', 'Bandwidth TB/s', 'Planning W', 'Form', 'Workload'], rows: list.map(function (p) { return p[0].map(function (x) { return x == null ? '' : x; }); }) }; }; }
    ['rw-cat-vendor', 'rw-cat-mem', 'rw-cat-sort', 'rw-cat-q'].forEach(function (x) { on($(x), 'input', cat); on($(x), 'change', cat); });
    on($('rw-catalog-out'), 'change', function (e) { var i = e.target.getAttribute('data-rw-cpick'); if (i == null) return; i = +i; if (e.target.checked) { if (cpick.length >= 3) { e.target.checked = false; return; } cpick.push(i); } else cpick = cpick.filter(function (x) { return x !== i; }); cat(); }); cat();

    /* Facility visualizer: plan, loads and cooling. */
    var vsel = null; function vis() { var rows = +$('vis-rows').value || 1, cols = +$('vis-cols').value || 1, kw = +$('rw-vis-kw').value || 0, dt = +$('rw-vis-dt').value || 20, crah = +$('rw-vis-crah').value || 1, n = rows * cols, it = n * kw, cfm = it * 3412.14 / (1.08 * dt), units = Math.ceil(it / crah), area = (cols * .6 + 4) * (rows * 3 + 4);
      $('rw-visualizer-out').innerHTML = rwKpis([['Racks', String(n)], ['IT load', rwNum(it, 0) + ' kW'], ['Heat load', rwNum(it * 3412.14 / 1e6, 2) + ' MBTU/h'], ['Airflow at ΔT ' + dt + '°F', rwNum(cfm, 0) + ' CFM'], ['Cooling units', units + ' + 1 redundant'], ['Hall area (approx.)', rwNum(area, 0) + ' m²']]) + '<div class="rw-viz"><div><h4>Plan view · ' + esc($('rw-vis-cont').value) + ' containment</h4>' + rwPlan(rows, cols, vsel, kw) + '<p class="micro"><span class="key cold"></span> cold aisle <span class="key hot"></span> hot aisle</p></div><div><h4>Selected rack</h4><p id="rw-vis-sel">' + (vsel ? 'Row ' + (vsel[0] + 1) + ', rack ' + (vsel[1] + 1) + ' · ' + kw + ' kW IT · ' + rwNum(kw * 3412.14, 0) + ' BTU/h · ' + rwNum(kw * 3412.14 / (1.08 * dt), 0) + ' CFM' + (kw > 40 ? ' · liquid cooling recommended' : '') : 'Click a rack in the plan.') + '</p>' + (kw > 40 ? '<p class="micro">Above ~40 kW per rack, plan direct-to-chip liquid cooling; airflow figures then apply only to residual heat.</p>' : '') + '</div></div>';
      RW_EXPORT.visualizer = function () { return { title: 'Facility visualizer', head: ['Measure', 'Value'], rows: [['Rows', rows], ['Racks per row', cols], ['Racks', n], ['kW per rack', kw], ['IT kW', it], ['Airflow CFM', Math.round(cfm)], ['Cooling units (N)', units], ['Containment', $('rw-vis-cont').value]], html: $('rw-visualizer-out').innerHTML }; }; }
    ['vis-rows', 'vis-cols', 'rw-vis-kw', 'rw-vis-dt', 'rw-vis-crah', 'rw-vis-cont'].forEach(function (x) { on($(x), 'input', vis); on($(x), 'change', vis); });
    on($('rw-visualizer-out'), 'click', function (e) { var t = e.target.closest('[data-rr]'); if (!t) return; vsel = [+t.getAttribute('data-rr'), +t.getAttribute('data-rc')]; vis(); }); vis();

    /* Project workspace: chart of saved scenarios. */
    function projChart() { var saved = []; try { saved = JSON.parse(localStorage.getItem('wincom-projects-v1') || '[]'); } catch (e) { } if (!Array.isArray(saved)) saved = []; saved = saved.filter(function (x) { return x && typeof x.name === 'string'; });
      var m = saved.map(function (v) { var a = projectModel(v); return [v.name, a.facility, a.annualEnergyCost, a.installed, a.racks]; });
      $('rw-projects-out').innerHTML = m.length ? '<div class="rw-viz"><div><h4>Facility load (kW)</h4>' + rwBars(m.map(function (x) { return [x[0], x[1]]; })) + '</div><div><h4>Annual energy cost</h4>' + rwBars(m.map(function (x) { return [x[0], x[2], 'alt']; }), rwUsd) + '</div></div>' : '<p class="micro">Save two or more scenarios above to compare them in charts.</p>';
      RW_EXPORT.projects = function () { return { title: 'Saved project scenarios', head: ['Scenario', 'Facility kW', 'Annual energy USD', 'Installed GPUs', 'Racks'], rows: m.map(function (x) { return [x[0], Math.round(x[1] * 10) / 10, Math.round(x[2]), x[3], x[4]]; }), html: $('rw-projects-out').innerHTML }; }; }
    if (window.MutationObserver && $('pr-saved')) new MutationObserver(projChart).observe($('pr-saved'), { childList: true, subtree: true }); projChart();

    /* Lifecycle: stage pipeline and gate checklist; portfolio charts. */
    var gkey = 'wincom-gates-v1', gates = {}; try { gates = JSON.parse(localStorage.getItem(gkey) || '{}') || {}; } catch (e) { }
    function lifeRecords() { var r = []; try { r = JSON.parse(localStorage.getItem('wincom-lifecycle-v1') || '[]'); } catch (e) { } return Array.isArray(r) ? r.map(cleanLifecycle).filter(Boolean) : []; }
    function lifeDraw() { var recs = lifeRecords(), st = $('life-stage') ? $('life-stage').value : LIFE_STAGES[0];
      $('rw-lifecycle-out').innerHTML = '<div class="rw-chevrons">' + LIFE_STAGES.map(function (s) { var n = recs.filter(function (x) { return x.stage === s; }).length; return '<span class="' + (s === st ? 'on' : '') + '"><b>' + esc(s) + '</b><small>' + n + ' project' + (n === 1 ? '' : 's') + '</small></span>'; }).join('') + '</div><h4>Stage gate · ' + esc(st) + '</h4><div class="rw-checks">' + RW_GATES[st].map(function (g, i) { var k = st + '-' + i; return '<label><input type="checkbox" data-rw-gate="' + esc(k) + '"' + (gates[k] ? ' checked' : '') + '> ' + esc(g) + '</label>'; }).join('') + '</div>' + (recs.length ? '<h4>Progress by project</h4>' + rwBars(recs.map(function (x) { return [x.name + ' · ' + x.stage, x.progress]; }), function (x) { return rwPct(x, 0); }) : '<p class="micro">Save a project above to see it on the stage pipeline.</p>');
      var pr = $('rw-portfolio-out'); if (pr) { var m = portfolioModel(recs); pr.innerHTML = recs.length ? rwKpis([['Projects', String(m.count)], ['Indicative budget', rwUsd(m.budget)], ['Mean progress', rwPct(m.progress)], ['Complete', String(m.completed)]]) + '<div class="rw-viz"><div><h4>Budget by stage</h4>' + rwBars(LIFE_STAGES.map(function (s) { return [s, recs.filter(function (x) { return x.stage === s; }).reduce(function (a, x) { return a + x.budget; }, 0)]; }).filter(function (x) { return x[1] > 0; }), rwUsd) + '</div><div><h4>Progress</h4>' + rwBars(recs.map(function (x) { return [x.name, x.progress, 'good']; }), function (x) { return rwPct(x, 0); }) + '</div></div>' + rwTable(['Project', 'Stage', 'Progress', 'Budget', 'Next milestone'], recs.map(function (x) { return [x.name, x.stage, x.progress + '%', rwUsd(x.budget), x.notes || '—']; })) : '<p class="micro">Portfolio charts appear once lifecycle projects are saved.</p>'; }
      RW_EXPORT.lifecycle = RW_EXPORT.portfolio = function () { return { title: 'Project portfolio', head: ['Project', 'Stage', 'Progress %', 'Budget USD', 'Notes'], rows: recs.map(function (x) { return [x.name, x.stage, x.progress, x.budget, x.notes]; }), html: (pr ? pr.innerHTML : '') }; }; }
    on($('life-stage'), 'change', lifeDraw); on($('rw-lifecycle-out'), 'change', function (e) { var k = e.target.getAttribute('data-rw-gate'); if (k) { gates[k] = e.target.checked; try { localStorage.setItem(gkey, JSON.stringify(gates)); } catch (x) { } } });
    if (window.MutationObserver && $('life-list')) new MutationObserver(lifeDraw).observe($('life-list'), { childList: true, subtree: true }); lifeDraw();

    /* Investor diligence: status by item and category. */
    var dkey = 'wincom-diligence-v2', dst = []; try { dst = JSON.parse(localStorage.getItem(dkey) || '[]'); } catch (e) { } if (!Array.isArray(dst)) dst = [];
    function dili() { var cats = RW_DILI.map(function (x) { return x[0]; }).filter(function (x, i, a) { return a.indexOf(x) === i; }), vals = RW_DILI.map(function (_, i) { var s = document.querySelector('[data-rw-dili="' + i + '"]'); return s ? +s.value : 0; });
      try { localStorage.setItem(dkey, JSON.stringify(vals)); } catch (e) { } var score = vals.reduce(function (a, x) { return a + x; }, 0) / (RW_DILI.length * 3) * 100, open = RW_DILI.filter(function (_, i) { return vals[i] < 2; });
      $('rw-diligence-out').innerHTML = rwKpis([['Readiness', rwPct(score, 0)], ['Evidence ready or verified', (RW_DILI.length - open.length) + ' of ' + RW_DILI.length], ['Open items', String(open.length)]]) + '<div class="rw-meter ' + (score >= 70 ? 'good' : score >= 40 ? 'warn' : 'bad') + '"><i style="--w:' + score.toFixed(1) + '%"></i></div><h4>Readiness by category</h4>' + rwBars(cats.map(function (c) { var idx = RW_DILI.map(function (x, i) { return x[0] === c ? i : -1; }).filter(function (i) { return i >= 0; }); return [c, idx.reduce(function (a, i) { return a + vals[i]; }, 0) / (idx.length * 3) * 100]; }), function (x) { return rwPct(x, 0); }) + (open.length ? '<h4>Open items</h4><ul class="rw-list">' + open.map(function (x) { return '<li>' + esc(x[0] + ': ' + x[1]) + '</li>'; }).join('') + '</ul>' : '');
      $('diligence-out').textContent = (RW_DILI.length - open.length) + ' of ' + RW_DILI.length + ' items evidence-ready. Outstanding: ' + (open.map(function (x) { return x[1]; }).join(', ') || 'none reported');
      RW_EXPORT.diligence = function () { return { title: 'Investor diligence', head: ['Category', 'Item', 'Status'], rows: RW_DILI.map(function (x, i) { return [x[0], x[1], RW_DSTAT[vals[i]]]; }), html: $('rw-diligence-out').innerHTML }; };
      return open; }
    host.querySelectorAll('[data-rw-dili]').forEach(function (sel, i) { if (dst[i] >= 0 && dst[i] <= 3) sel.value = String(dst[i]); });
    host.querySelectorAll('[data-rw-dili]').forEach(function (s) { on(s, 'change', dili); }); dili();
    on($('diligence-inquiry'), 'click', function () { var o = dili(); inquiry('Investor diligence gaps: ' + (o.map(function (x) { return x[1]; }).join(', ') || 'none reported') + '. Self-assessed only.'); });

    /* Shared toolbar: CSV, print and copy for every tab. */
    on(host, 'click', function (e) { var b = e.target.closest('[data-rw-csv],[data-rw-print],[data-rw-copy]'); if (!b) return; var id = b.getAttribute('data-rw-csv') || b.getAttribute('data-rw-print') || b.getAttribute('data-rw-copy'), f = RW_EXPORT[id], d = f && f();
      if (!d) { b.textContent = 'Nothing to export yet'; setTimeout(function () { b.textContent = b.hasAttribute('data-rw-csv') ? 'Download CSV' : b.hasAttribute('data-rw-print') ? 'Print / save PDF' : 'Copy summary'; }, 1600); return; }
      if (b.hasAttribute('data-rw-csv')) rwDownload('WincomAI-' + id + '.csv', rwCsv(d.head, d.rows), 'text/csv');
      else if (b.hasAttribute('data-rw-print')) rwPrint(d.title, d.html || rwTable(d.head, d.rows));
      else { var t = d.text || (d.title + '\n' + d.rows.map(function (r) { return r.join(': '); }).join('\n')); var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy summary'; }, 1400); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function () { rwDownload('WincomAI-' + id + '.txt', t); }); else rwDownload('WincomAI-' + id + '.txt', t); } });
  }

  function field(id,label,value,min,max,step) { return '<label class="studio-field" for="'+id+'">'+label+'<input id="'+id+'" type="number" value="'+value+'" min="'+min+'" max="'+max+'" step="'+step+'" required></label>'; }
  function studioPanel(id,title,body) { return '<section class="studio-panel" id="studio-'+id+'" aria-labelledby="studio-title-'+id+'"><h3 id="studio-title-'+id+'">'+title+'</h3>'+body+(/^(advisor|proposal|pipeline)$/.test(id)?'':rwPanelExtra(id))+'</section>'; }
  function engineeringHtml() {
    var RES_ICON = {'compare': 'gpu-technology-center', 'tour': 'operations-maintenance', 'tco': 'equipment-procurement', 'site': 'fairfax-virginia', 'architecture': 'data-center-engineering', 'request': 'gpu-accelerated-computing', 'investment': 'enterprise-ai', 'knowledge': 'research-hpc', 'memory': 'high-performance-computing', 'economics': 'ai-cloud-gpu-services', 'cashflow': 'scalable-capacity', 'electrical': 'energy-cooling', 'construction': 'data-center-development', 'ownership': 'secure-infrastructure', 'returns': 'scalable-capacity', 'scenarios': 'hyperscale-development', 'renewables': 'snow', 'layout': 'data-center-engineering', 'catalog': 'gpu-technology-center', 'visualizer': 'hyperscale-development', 'projects': 'data-center-development', 'advisor': 'enterprise-ai', 'proposal': 'public-sector', 'pipeline': 'scalable-capacity', 'lifecycle': 'operations-maintenance', 'diligence': 'secure-infrastructure', 'portfolio': 'research-hpc'};var cards=STUDIO.map(function(x,i){var ph=STUDIO_PHOTOS[x[0]],ok=ph&&photoAvailable(ph);return '<a class="card studio-card rcard'+(ok?' has-photo':'')+'" data-tone="'+['lime','ice','amber','violet'][i%4]+'" href="#studio-'+x[0]+'" data-studio="'+x[0]+'"><div class="top"><span class="icon">'+icon(RES_ICON[x[0]]||'arrow')+'</span><span class="num studio-num">'+String(i+1).padStart(2,'0')+'</span></div>'+(ok?'<div class="card-art card-photo studio-photo">'+projectPhoto(ph)+'</div>':'')+'<h3>'+x[1]+'</h3><p>'+x[2]+'</p><span class="more">Open '+icon('right')+'</span></a>';}).join('');
    var compare='<p>Compare architectural approaches, not live inventory or vendor quotations. Product families as of December 2026; confirm current specifications and availability with vendors and benchmark your workload before procurement.</p><div class="studio-table"><table><thead><tr><th>Architecture</th><th>Typical fit</th><th>Validation priority</th></tr></thead><tbody><tr><td>NVIDIA Hopper (H100 / H200)</td><td>Established training and inference platform; H200 adds memory capacity</td><td>Memory fit, precision and interconnect</td></tr><tr><td>NVIDIA Blackwell (B200 / GB200, B300 / GB300)</td><td>Large model training and inference; air- and liquid-cooled and rack-scale options</td><td>Power, cooling, fabric and software compatibility</td></tr><tr><td>NVIDIA Vera Rubin (NVL72)</td><td>Newest rack-scale platform for large training and agentic inference</td><td>Rack power, liquid cooling, delivery schedule</td></tr><tr><td>AMD Instinct (MI350 / MI400 series)</td><td>High-memory training, inference and HPC; MI400 offers rack-scale Helios systems</td><td>ROCm support, memory fit and system availability</td></tr><tr><td>Inference-oriented accelerators</td><td>Serving, smaller models and latency-sensitive workloads</td><td>Tokens per second, concurrency and cost per request</td></tr></tbody></table></div>';
    var tour='<p>Engineering illustration only — not a photograph or an operating WincomAI facility.</p><div class="tour-scene" aria-hidden="true"><div class="tour-floor"></div>'+Array.from({length:8},function(_,i){return '<div class="tour-rack" style="--i:'+i+'"><i></i><i></i><i></i><i></i><i></i></div>';}).join('')+'</div><div class="tour-controls">'+['Compute hall','Power chain','Cooling loop','Network fabric','Security perimeter'].map(function(t,i){return '<button type="button" data-tour="'+i+'" class="btn-ghost">'+t+'</button>';}).join('')+'</div><p id="tour-info" aria-live="polite">Select a zone to explore its engineering role.</p>';
    var tco='<p>USD, undiscounted nominal costs. Excludes taxes, financing, residual value and escalation.</p><div class="studio-fields">'+field('tc-cap','Initial capital ($)',2000000,0,1e12,1)+field('tc-kw','Facility full-load power (kW)',150,0,1e7,.1)+field('tc-load','Average load factor (%)',75,0,100,1)+field('tc-rate','Electricity ($/kWh)',.12,0,10,.01)+field('tc-ops','Other annual operating cost ($)',150000,0,1e12,1)+field('tc-years','Years',5,1,30,1)+'</div><output id="tc-out" class="studio-result" aria-live="polite"></output>';
    var site='<p>Self-assessment, not a site approval. Mark items only when supporting evidence exists.</p><div class="studio-checks">'+['Utility capacity and delivery date confirmed','Land control and zoning reviewed','Fiber routes and carrier options verified','Water and heat rejection strategy reviewed','Permitting and environmental constraints assessed','Resilience and emergency access evaluated'].map(function(t){return '<label><input type="checkbox" data-site> '+t+'</label>';}).join('')+'</div><output id="site-out" class="studio-result" aria-live="polite"></output>';
    var arch='<p>Preliminary sizing; excludes spare nodes, topology constraints and reserve capacity.</p><div class="studio-fields">'+field('ar-gpu','Requested GPUs',128,1,1000000,1)+field('ar-node','GPUs per node',8,1,128,1)+field('ar-rack','Nodes per rack',4,1,100,1)+field('ar-w','GPU power (W)',700,1,10000,1)+field('ar-oh','Additional IT power (%)',30,0,200,1)+field('ar-pue','PUE',1.25,1,3,.01)+'</div><output id="ar-out" class="studio-result" aria-live="polite"></output><button class="btn-ghost" type="button" id="ar-use">Attach architecture to inquiry</button>';
    var req='<p>Describe workload, target deployment region and timeline. This is a request for discussion, not a reservation or capacity commitment.</p><div class="studio-fields">'+field('rq-gpu','Target GPUs',128,1,1000000,1)+'<label class="studio-field">Workload<select id="rq-work"><option>Training</option><option>Inference</option><option>HPC</option><option>Mixed workloads</option></select></label><label class="studio-field">Region<select id="rq-region"><option>North America</option><option>Middle East</option><option>Other / flexible</option></select></label><label class="studio-field">Timeline<select id="rq-time"><option>Exploring</option><option>0–6 months</option><option>6–12 months</option><option>12+ months</option></select></label></div><button type="button" class="btn" id="rq-use">Prepare capacity inquiry</button>';
    var inv='<p>We welcome discussions with landowners, utilities, technology providers, infrastructure developers and strategic investors. Opportunities are subject to due diligence and agreement.</p><div class="studio-checks"><span>01 · Site control and utility feasibility</span><span>02 · Demand validation and commercial structure</span><span>03 · Engineering, financing and phased delivery</span></div><a class="btn" href="'+href({section:'contact',interest:'partnership'})+'">Discuss partnership</a>';
    var know='<p>Practical starting points for infrastructure planning. Select a guide to expand it.</p>'+[['GPU sizing','Start with model memory, precision, batch size and throughput. Benchmark representative workloads before selecting nodes.'],['Power and cooling','Estimate IT load, PUE, rack density and reserve separately. Validate utility and mechanical capacity with engineers.'],['Security and governance','Define tenant isolation, access, key custody, logging, recovery objectives and evidence requirements.'],['Project delivery','Agree scope, acceptance criteria, dependencies, commissioning and operational ownership.']].map(function(x){return '<details><summary>'+x[0]+'</summary><p>'+x[1]+'</p></details>';}).join('')+'<button class="btn-ghost" id="studio-download" type="button">Download capability brief (.txt)</button>';
    return '<section class="sec studio" id="engineering"><div class="wrap">'+sectionHead('09','Engineering resources','Engineering <span class="grad">planning resources.</span>','Explore twenty-seven interactive planning and commercial resources. All models are illustrative.')+'<div class="studio-grid">'+cards+'</div><div class="studio-workspace">'+studioPanel('compare','GPU technology center',compare)+studioPanel('tour','Facility systems walkthrough',tour)+studioPanel('tco','Total cost of ownership',tco)+studioPanel('site','Site feasibility assessment',site)+studioPanel('architecture','Infrastructure architecture builder',arch)+studioPanel('request','GPU capacity request',req)+studioPanel('investment','Investment & partnerships',inv)+studioPanel('knowledge','Knowledge center',know)+advancedPanels()+projectPanels()+commercialPanels()+lifecyclePanels()+'<div id="rw-report" class="v37-report"></div></div></div></section>';
  }
  function tcoModel(cap,kw,load,rate,ops,years){var energy=kw*load/100*8760;return {energy:energy,annual:energy*rate+ops,total:cap+years*(energy*rate+ops)};}
  function architectureModel(gpu,node,rack,w,oh,pue){var nodes=Math.ceil(gpu/node),installed=nodes*node,it=installed*w/1000*(1+oh/100);return {nodes:nodes,installed:installed,racks:Math.ceil(nodes/rack),it:it,facility:it*pue};}
  function advancedModels(kind,v){
    if(kind==='memory'){var weights=v[0]*v[1]/8, need=(weights+v[2])*(1+v[3]/100), usable=v[4]*v[5]/100;return {weightsGB:weights,totalGB:need,gpus:Math.ceil(need/usable)};}
    if(kind==='economics'){var capacity=v[0]*8760, revenue=capacity*v[1]/100*v[2], cost=v[3]+v[4]*v[5]*8760;return {annualRevenue:revenue,annualCost:cost,annualMargin:revenue-cost,breakEvenPercent:100*cost/(capacity*v[2])};}
    if(kind==='cashflow'){var nominal=v[0],pv=v[0],rows=[];for(var y=1;y<=v[4];y++){var cost=v[1]*Math.pow(1+v[2]/100,y-1);nominal+=cost;pv+=cost/Math.pow(1+v[3]/100,y);rows.push({year:y,cost:cost});}return {nominal:nominal,presentValue:pv,rows:rows};}
    if(kind==='electrical'){var usable=v[0]*1000*(1-v[1]/100),it=usable/v[2];return {usableFacilityKW:usable,itKW:it,racks:Math.floor(it/v[3]),rackKW:v[3]};}
    if(kind==='construction'){var b=v[0]*v[1]+v[2]+v[3];return {base:b,contingency:b*v[4]/100,total:b*(1+v[4]/100)};}
    if(kind==='ownership'){var c=v[0]*8760*v[1]/100*v[2]*v[5],o=v[3]+v[4]*v[5];return {cloud:c,owned:o,difference:c-o};}
    if(kind==='returns'){var np=function(r){var n=-v[0];for(var y=1;y<=v[3];y++)n+=v[1]/Math.pow(1+r,y);return n;},lo=-.999999,hi=1;while(np(hi)>0&&hi<1e12)hi*=2;for(var j=0;j<100;j++){var mid=(lo+hi)/2;if(np(mid)>0)lo=mid;else hi=mid;}return {roi:100*(v[1]*v[3]-v[0])/v[0],npv:np(v[2]/100),irr:v[1]>0?(lo+hi)*50:NaN};}
    if(kind==='scenarios')return {a:v[0]*v[3],b:v[1]*v[3],c:v[2]*v[3],capitalA:v[0]*v[4],capitalB:v[1]*v[4],capitalC:v[2]*v[4]};
    if(kind==='renewables'){var e=v[0]*8760,t=e*v[1]/100;return {demand:e,target:t,generation:t/(8760*v[2]/100),unmatched:e-t};}
    if(kind==='layout')return {racks:v[0]*v[1],area:(v[1]*v[2]+2*v[4])*(v[0]*v[3]+2*v[4]),it:v[0]*v[1]*v[5]};
    throw new Error('Unknown model');
  }
  var ADVANCED=[
    ['memory','AI model memory sizing','Inference weight storage estimate using decimal GB. Enter extra memory for KV cache, runtime and workspace; training optimizer states and activations require separate sizing. Aggregate memory fit does not guarantee a feasible parallel topology.',[['Parameters (billions)',70,1,10000,1],['Bits per weight',16,1,32,1],['Extra runtime memory (GB)',40,0,100000,1],['Memory reserve (%)',20,0,100,1],['GPU memory (GB)',80,1,10000,1],['Usable GPU memory (%)',90,1,100,1]],['Weights (GB)','Required memory (GB)','Minimum GPUs']],
    ['economics','GPU hosting economics','Illustrative annual gross revenue less fixed operating cost and average facility electricity. Excludes capital recovery, financing, taxes and variable non-energy costs. Occupancy is billable GPU time, not electrical utilization.',[['GPU count',128,1,1000000,1],['Billable occupancy (%)',65,0,100,1],['Price per GPU-hour ($)',2,0.01,1000,.01],['Fixed annual OPEX ($)',300000,0,1e12,1],['Average facility power (kW)',120,0,1e7,.1],['Electricity ($/kWh)',.12,0,10,.01]],['Annual revenue ($)','Annual cost ($)','Operating margin ($)','Break-even occupancy (%)']],
    ['cashflow','Discounted infrastructure costs','End-of-year operating payments, annual escalation and nominal discount rate. Capital is paid at year zero. Excludes revenue, financing, taxes and salvage.',[['Initial capital ($)',2000000,0,1e12,1],['Year-one OPEX ($)',250000,0,1e12,1],['Annual escalation (%)',3,0,100,.1],['Discount rate (%)',8,0,100,.1],['Years',5,1,30,1]],['Nominal cost ($)','Present value of cost ($)']],
    ['electrical','Electrical and rack capacity','Utility allocation is assumed to be usable real power before planning reserve. PUE converts facility to IT load. Rack count is a power-only upper bound, not a physical or electrical design approval.',[['Utility allocation (MW)',2,.01,10000,.01],['Facility reserve (%)',20,0,99,1],['PUE',1.25,1,3,.01],['IT load per rack (kW)',80,1,1000,1]],['Usable facility power (kW)','IT power (kW)','Power-limited racks','Rack IT load (kW)']]
  ];
  ADVANCED=ADVANCED.concat([["construction", "Construction estimator", "Preliminary USD budget; land and utility costs are user assumptions, not quotations.", [["IT capacity (MW)", 10, 0.01, 10000, 0.01], ["Building and MEP ($/MW IT)", 10000000, 0, 10000000000.0, 1], ["Land and site ($)", 5000000, 0, 1000000000000.0, 1], ["Utility connection ($)", 3000000, 0, 1000000000000.0, 1], ["Contingency (%)", 20, 0, 100, 1]], ["Base cost ($)", "Contingency ($)", "Total budget ($)"]], ["ownership", "Cloud versus ownership", "Equal workload hours; excludes financing, taxes and residual value.", [["GPUs", 128, 1, 1000000, 1], ["Billable use (%)", 65, 0, 100, 1], ["Cloud ($/GPU-hour)", 2, 0, 1000, 0.01], ["Owned capital ($)", 2000000, 0, 1000000000000.0, 1], ["Owned annual OPEX ($)", 300000, 0, 1000000000000.0, 1], ["Years", 5, 1, 30, 1]], ["Cloud cost ($)", "Owned cost ($)", "Cloud minus owned ($)"]], ["returns", "Project returns", "Constant annual net cash flow, no terminal value, financing or taxes. IRR is not applicable if no positive cash flow.", [["Initial investment ($)", 10000000, 1, 1000000000000.0, 1], ["Annual net cash flow ($)", 2000000, 0, 1000000000000.0, 1], ["Discount rate (%)", 8, 0, 100, 0.1], ["Years", 10, 1, 30, 1]], ["Simple ROI (%)", "NPV ($)", "IRR (%)"]], ["scenarios", "Capacity scenarios", "Compare facility power for three IT capacity scenarios using common PUE and capital intensity.", [["Scenario A IT (MW)", 1, 0.01, 10000, 0.01], ["Scenario B IT (MW)", 10, 0.01, 10000, 0.01], ["Scenario C IT (MW)", 100, 0.01, 10000, 0.01], ["PUE", 1.25, 1, 3, 0.01], ["Capital ($/MW IT)", 10000000, 0, 10000000000.0, 1]], ["A facility MW", "B facility MW", "C facility MW", "A capital ($)", "B capital ($)", "C capital ($)"]], ["renewables", "Renewable energy planning", "Annual energy matching only; does not establish hourly clean power or emissions certification.", [["Average facility MW", 10, 0.01, 10000, 0.01], ["Renewable share (%)", 60, 0, 100, 1], ["Renewable capacity factor (%)", 30, 1, 100, 1]], ["Annual demand (MWh)", "Renewable target (MWh)", "Indicative generation MW", "Unmatched energy (MWh)"]], ["layout", "Rack layout planner", "Rectangular grid only; excludes egress, structural, electrical and mechanical clearances. Not a construction drawing.", [["Rack rows", 4, 1, 100, 1], ["Racks per row", 12, 1, 100, 1], ["Rack width (m)", 0.6, 0.1, 3, 0.1], ["Row pitch (m)", 3, 1, 10, 0.1], ["End clearance each side (m)", 2, 0, 20, 0.1], ["IT kW per rack", 80, 1, 1000, 1]], ["Rack count", "Estimated area (m²)", "IT load (kW)"]]]);
  function advancedPanels(){return ADVANCED.map(function(m){return studioPanel(m[0],m[1],'<p>'+m[2]+'</p><div class="studio-fields">'+m[3].map(function(f,i){return field.apply(null,['adv-'+m[0]+'-'+i].concat(f));}).join('')+'</div><div class="advanced-metrics" id="adv-'+m[0]+'-out" aria-live="polite"></div><div class="advanced-actions"><button type="button" class="btn-ghost" id="adv-'+m[0]+'-export">Export assessment (JSON)</button><button type="button" class="btn" id="adv-'+m[0]+'-attach">Add to project inquiry</button></div>');}).join('');}
  function initEngineering(){
    var host=$('engineering');if(!host)return;
    function values(ids){var els=ids.map($);return els.every(function(e){return e.value!==''&&e.checkValidity()&&Number.isFinite(+e.value);})?els.map(function(e){return +e.value;}):null;}
    function money(n){return '$'+fmt(n,0);}
    function show(id,scroll){host.querySelectorAll('.studio-panel').forEach(function(p){p.hidden=p.id!=='studio-'+id;});host.querySelectorAll('[data-studio]').forEach(function(a){var active=a.dataset.studio===id;a.classList.toggle('selected',active);if(active)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});if(scroll)$('studio-'+id).scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});}
    host.querySelectorAll('[data-studio]').forEach(function(a){on(a,'click',function(e){e.preventDefault();if(env().mode!=='gas')history.replaceState(null,'','#studio-'+a.dataset.studio);show(a.dataset.studio,true);});});
    var initial=location.hash.replace('#','').split('/').pop();var deep=STUDIO.some(function(x){return 'studio-'+x[0]===initial;});show(deep?initial.slice(7):'compare',false);if(deep)setTimeout(function(){var el=$('studio-'+initial.slice(7));if(el)el.scrollIntoView({behavior:'auto',block:'start'});},60);
    var ti=['tc-cap','tc-kw','tc-load','tc-rate','tc-ops','tc-years'],ai=['ar-gpu','ar-node','ar-rack','ar-w','ar-oh','ar-pue'];var architecture='';
    function tc(){var v=values(ti);if(!v){$('tc-out').textContent='Enter valid values in every field.';return;}var r=tcoModel.apply(null,v);$('tc-out').textContent=money(r.total)+' total · '+money(r.annual)+'/year operating · '+fmt(r.energy/1000,1)+' MWh/year';}
    function ar(){var v=values(ai);architecture='';if(!v){$('ar-out').textContent='Enter valid values in every field.';$('ar-use').disabled=true;return;}var r=architectureModel.apply(null,v);architecture='Estimated architecture: '+r.installed+' installed GPUs, '+r.nodes+' nodes, '+r.racks+' racks, '+fmt(r.it,1)+' kW IT, '+fmt(r.facility,1)+' kW facility.';$('ar-out').textContent=architecture;$('ar-use').disabled=false;}
    function readiness(){var n=host.querySelectorAll('[data-site]:checked').length;$('site-out').textContent=n+' of 6 evidence items confirmed · '+(6-n)+' open. Independent engineering and commercial review required.';}
    ti.forEach(function(id){on($(id),'input',tc);});ai.forEach(function(id){on($(id),'input',ar);});host.querySelectorAll('[data-site]').forEach(function(e){on(e,'change',readiness);});tc();ar();readiness();
    var zones=['Compute hall: GPU racks, service clearances and high-speed fabric.','Power chain: utility, switchgear, UPS and distribution; redundancy depends on design.','Cooling loop: heat capture, coolant distribution and heat rejection.','Network fabric: redundant paths, switching and workload-specific interconnect.','Security perimeter: controlled entry, monitoring and tenant boundaries.'];host.querySelectorAll('[data-tour]').forEach(function(b){on(b,'click',function(){ $('tour-info').textContent=zones[+b.dataset.tour];host.querySelectorAll('[data-tour]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});});});
    function inquiry(text){var m=$('f_message');var next=(m.value?m.value+'\n\n':'')+text;if(next.length>5000){m.setCustomValidity('Please shorten your project requirements before adding this estimate.');m.reportValidity();m.setCustomValidity('');return;}m.value=next;$('f_interest').value='GPU capacity';$('contact').scrollIntoView({behavior:reduce?'auto':'smooth'});}
    initProjects(inquiry);initCommercial(inquiry);initLifecycle(inquiry);initRw(inquiry);
    ADVANCED.forEach(function(m){var ids=m[3].map(function(_,i){return 'adv-'+m[0]+'-'+i;}), report=null, out=$('adv-'+m[0]+'-out'), ex=$('adv-'+m[0]+'-export'), attach=$('adv-'+m[0]+'-attach');function update(){var v=values(ids);report=null;ex.disabled=attach.disabled=!v;if(!v){out.textContent='Enter valid values in every field.';return;}var r=advancedModels(m[0],v), nums=Object.keys(r).filter(function(k){return typeof r[k]==='number';}).map(function(k){return r[k];});report={module:m[1],version:SITE.version,assumptions:m[2],inputs:m[3].map(function(f,i){return {label:f[0],value:v[i]};}),results:r};out.innerHTML=m[4].map(function(label,i){return '<div><small>'+esc(label)+'</small><strong>'+(Number.isFinite(nums[i])?fmt(nums[i],2):'N/A')+'</strong></div>';}).join('')+(m[0]==='economics'&&r.breakEvenPercent>100?'<p>Break-even exceeds available billable capacity under these assumptions.</p>':'');}ids.forEach(function(id){on($(id),'input',update);});on(ex,'click',function(){if(!report)return;var url=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));var a=document.createElement('a');a.href=url;a.download='WincomAI-'+m[0]+'-assessment.json';a.click();setTimeout(function(){URL.revokeObjectURL(url);},1000);});on(attach,'click',function(){if(report)inquiry(m[1]+': '+JSON.stringify(report.inputs)+'; results: '+JSON.stringify(Object.fromEntries(Object.entries(report.results).filter(function(x){return typeof x[1]==='number';}))));});update();});
    on($('ar-use'),'click',function(){if(architecture)inquiry(architecture);});on($('rq-use'),'click',function(){var v=values(['rq-gpu']);if(!v){$('rq-gpu').reportValidity();return;}inquiry('Capacity request: '+v[0]+' GPUs; '+$('rq-work').value+'; '+$('rq-region').value+'; '+$('rq-time').value+'.');});
    on($('studio-download'),'click',function(){var text='WINCOMAI DATACENTER | Capability brief\nFounded 1998 | Fairfax, Virginia and Dubai, UAE\n'+SITE.phone+' | '+SITE.domain+'\n\n'+PAGES.map(function(p){return p.title+'\n'+p.summary;}).join('\n\n')+'\n\nPlanning capabilities; no installed capacity or certification is implied.';var url=URL.createObjectURL(new Blob([text],{type:'text/plain'}));var a=document.createElement('a');a.href=url;a.download='WincomAI-capability-brief.txt';a.click();setTimeout(function(){URL.revokeObjectURL(url);},1000);});
  }

  /* Planner */
  var estimate = '';
  function initPlanner() {
    var ids = ['watts', 'overhead', 'pue', 'density', 'price'];
    var gpu = $('gpu'); if (!gpu) return;
    function paint(r) { var p = (r.value - r.min) / (r.max - r.min) * 100; r.style.setProperty('--p', p + '%'); }
    function label(r) {
      var v = +r.value, u = r.getAttribute('data-unit');
      return u === '$/kWh' ? '$' + v.toFixed(2) + '/kWh' : u === '' ? v.toFixed(2) : u === '%' ? v + '%' : fmt(v, 0) + ' ' + u;
    }
    function power(kw) { return kw >= 1000 ? [fmt(kw / 1000, 2), 'MW'] : [fmt(kw, 1), 'kW']; }
    function calc() {
      ids.forEach(function (id) { var r = $(id); paint(r); $(id + 'Out').textContent = label(r); });
      document.querySelectorAll('[data-gpu]').forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-gpu') === +gpu.value); });
      var g = +gpu.value, ok = gpu.value !== '' && Number.isInteger(g) && g >= 1 && g <= 1000000;
      gpu.setAttribute('aria-invalid', !ok);
      if (!ok) { $('oPower').textContent = 'Enter 1 – 1,000,000 GPUs'; $('useEstimate').disabled = true; ['oIt','oOv','oEnergy','oCost','oRacks','oPerRack','oCoolT','oCoolD'].forEach(function(id){ $(id).textContent = '—'; }); if ($('oProto')) $('oProto').textContent = ''; $('barIt').style.width = '0%'; $('barOv').style.width = '0%'; estimate = ''; return; }
      var w = +$('watts').value, o = +$('overhead').value, pue = +$('pue').value, dens = +$('density').value, price = +$('price').value;
      var it = g * w / 1000 * (1 + o / 100), fac = it * pue, ov = fac - it, mwh = fac * 8760 / 1000, cost = fac * 8760 * price;
      var racks = Math.max(1, Math.ceil(it / dens)), perRack = g / racks;
      var P = power(fac), Pi = power(it), Po = power(ov);
      $('oPower').innerHTML = P[0] + '<small>' + P[1] + '</small>';
      $('oIt').textContent = Pi.join(' '); $('oOv').textContent = Po.join(' ');
      $('barIt').style.width = (it / fac * 100) + '%'; $('barOv').style.width = (ov / fac * 100) + '%';
      $('oEnergy').textContent = mwh >= 1000 ? fmt(mwh / 1000, 2) + ' GWh' : fmt(mwh, 0) + ' MWh';
      $('oCost').textContent = cost >= 1e6 ? '$' + fmt(cost / 1e6, 2) + 'M' : '$' + fmt(cost, 0);
      $('oRacks').textContent = fmt(racks, 0); $('oPerRack').textContent = '~' + fmt(Math.round(perRack), 0) + ' avg';
      var cool = dens <= 15 ? ['Air cooling', 'Conventional hot/cold-aisle air cooling is typically considered at this density.'] :
        dens <= 40 ? ['Air + containment / rear-door heat exchangers', 'Containment and rear-door heat exchangers are commonly evaluated in this range.'] :
        dens <= 80 ? ['Direct-to-chip liquid cooling', 'High-density GPU racks in this range usually call for liquid cooling evaluation.'] :
        ['Liquid cooling at extreme density', 'Direct-to-chip with facility water loops or immersion approaches warrant detailed engineering.'];
      $('oCoolT').textContent = cool[0]; $('oCoolD').textContent = ' ' + cool[1];
      var cm = closestProto(it), op = $('oProto');
      if (op && cm.proto) op.innerHTML = '<span>Closest reference prototype</span><a href="' + protoHref(cm.proto.id) + '"><b>' + esc(cm.proto.name) + (cm.halls ? ', scaled to ' + cm.halls + ' halls' : '') + '</b> · ' + esc(cm.proto.code) + ' · ' + esc(cm.line) + ' →</a>';
      estimate = 'Planner estimate: ' + fmt(g, 0) + ' GPUs × ' + w + ' W, +' + o + '% IT, PUE ' + pue.toFixed(2) + ', ' + dens + ' kW/rack → ' + P.join(' ') + ' facility, ~' + fmt(racks, 0) + ' racks, ' + $('oEnergy').textContent + '/yr.';
      $('useEstimate').disabled = false;
    }
    on(gpu, 'input', calc);
    ids.forEach(function (id) { on($(id), 'input', calc); });
    document.querySelectorAll('[data-gpu]').forEach(function (b) { on(b, 'click', function () { gpu.value = b.getAttribute('data-gpu'); calc(); }); });
    on($('useEstimate'), 'click', function () {
      if (!estimate) return;
      setEstimate(estimate);
      var sel = $('f_interest'); if (sel && !sel.value) sel.value = 'GPU capacity';
      $('contact').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      setTimeout(function () { $('f_name').focus({ preventScroll: true }); }, reduce ? 0 : 600);
    });
    calc();
  }
  function setEstimate(t) {
    var pill = $('estPill'); if (!pill) return;
    pill.dataset.value = t || ''; $('estText').textContent = t || ''; pill.classList.toggle('on', !!t);
  }

  /* Inquiry form */
  function applyInterest(slug) {
    var sel = $('f_interest'); if (!sel || !slug) return;
    if (slug === 'partnership') { sel.value = 'Partnership / investment'; return; }
    var opt = sel.querySelector('option[data-slug="' + slug.replace(/[^a-z0-9-]/g, '') + '"]');
    if (opt) {
      sel.value = opt.value;
      var m = $('f_message'); if (m && !m.value) m.value = 'Interested in ' + opt.value + '.\n';
    }
  }
  function initForm() {
    var f = $('inquiry'); if (!f) return;
    try { var gpuDraft=sessionStorage.getItem('wincom-gpu49-inquiry'); if(gpuDraft){$('f_message').value='GPU infrastructure assessment (preliminary):\n'+gpuDraft;sessionStorage.removeItem('wincom-gpu49-inquiry');} } catch(e) {}
    var mode = $('formMode'), E = env();
    var live = isGas() || !!E.endpoint;
    mode.textContent = live ? 'Encrypted in transit · Submit your project requirements' : 'Online inquiry delivery is not configured. Prepare your requirements and email our team directly.';
    on($('estClear'), 'click', function () { setEstimate(''); });
    var clearInvalid = function (e) { var t = e.target; if (t.getAttribute && t.getAttribute('aria-invalid') === 'true' && t.checkValidity()) t.setAttribute('aria-invalid', 'false'); };
    on(f, 'input', clearInvalid); on(f, 'change', clearInvalid);
    on(f, 'submit', function (e) {
      e.preventDefault();
      var n = $('formNotice'); n.className = 'notice'; n.innerHTML = '';
      var bad = Array.prototype.filter.call(f.querySelectorAll('input, select, textarea'), function (x) { x.setAttribute('aria-invalid', !x.checkValidity()); return !x.checkValidity(); });
      if (bad.length) { n.className = 'notice err'; n.textContent = 'Please complete the highlighted fields' + (!$('f_consent').checked ? ' and confirm consent' : '') + '.'; bad[0].focus(); return; }
      var data = {
        name: $('f_name').value.trim(), email: $('f_email').value.trim(), company: $('f_company').value.trim(), phone: $('f_phone').value.trim(),
        interest: $('f_interest').value, timeline: $('f_timeline').value, message: $('f_message').value.trim(),
        estimate: ($('estPill').dataset.value || ''), website: $('f_website').value, consent: $('f_consent').checked,
        source: isGas() ? 'apps-script' : location.hostname || 'local', page: location.href.slice(0, 300)
      };
      if(!data.name || data.message.length<5){n.className='notice err';n.textContent='Enter your name and at least five characters describing your project.';return;}
      var context = [['Project location','f_location'],['Target IT capacity','f_capacity'],['Development stage','f_stage']].map(function(x){var v=$(x[1]).value.trim();return v?x[0]+': '+v:'';}).filter(Boolean).join('\n');
      if(context) data.message=context+'\n\n'+data.message;
      if(data.message.length>5000){n.className='notice err';n.textContent='Please shorten project requirements to fit the 5,000 character limit.';return;}
      var btn = $('submitBtn'); btn.disabled = true; btn.classList.add('busy');
      function done(res) {
        btn.disabled = false; btn.classList.remove('busy');
        if (res && res.ok) {
          n.className = 'notice ok';
          n.innerHTML = '<strong>Thank you, ' + esc(data.name.split(' ')[0]) + '.</strong> Your inquiry has been received' + (res.id ? ' (reference <code>' + esc(res.id) + '</code>)' : '') + '. Our team will be in touch shortly.';
          f.reset(); setEstimate('');
        } else fail(res && res.error);
      }
      function fail(msg) {
        btn.disabled = false; btn.classList.remove('busy');
        n.className = 'notice err';
        n.innerHTML = esc(msg || 'We couldn’t send your inquiry right now.') + ' Copy your prepared inquiry below and email us or call ' + esc(SITE.phone) + '.' + inquiryFallback(data);
      }
      if (isGas() && root.google && google.script && google.script.run) {
        google.script.run.withSuccessHandler(done).withFailureHandler(function (err) { fail(err && err.message); }).submitInquiry(data);
      } else if (E.endpoint) {
        fetch(E.endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data), redirect: 'follow' })
          .then(function (r) { return r.json(); }).then(done).catch(function () { fail(); });
      } else {
        btn.disabled = false; btn.classList.remove('busy');
        n.className = 'notice ok';
        n.innerHTML = '<strong>Inquiry prepared.</strong> Online delivery isn’t configured for this website. Copy the text below and email us or call ' + esc(SITE.phone) + '.' + inquiryFallback(data);
      }
    });
    applyInterest(E.interest || new URLSearchParams(location.search).get('interest'));
  }
  function draft(d) {
    return 'WincomAI project inquiry\nName: ' + d.name + '\nEmail: ' + d.email + '\nOrganization: ' + d.company + '\nPhone: ' + d.phone + '\nInterest: ' + d.interest + '\nTimeline: ' + d.timeline + '\n\n' + d.message + (d.estimate ? '\n\n' + d.estimate : '');
  }

  /* ---------------- Apps Script SPA router ---------------- */
  var SECTIONS = ['home', 'showcase', 'infrastructure', 'solutions', 'technology', 'planner', 'engineering', 'process', 'about', 'partners', 'contact'];
  function parseHash() {
    var h = (location.hash || '').replace(/^#\/?/, ''), q = '', qi = h.indexOf('?');
    if (qi > -1) { q = h.slice(qi + 1); h = h.slice(0, qi); }
    var parts = h.split('/').filter(Boolean), page = parts[0] || 'home', section = parts[1] || '';
    if (page !== 'home' && !BY_SLUG[page]) {
      if (SECTIONS.indexOf(page) > -1) { section = page; page = 'home'; }
      else if (current && document.getElementById(page)) { section = page; page = current; }
      else page = '404';
    }
    return { page: page, section: section, interest: new URLSearchParams(q).get('interest') };
  }
  var current = null;
  function route() {
    var r = parseHash(), app = $('app');
    if (r.page !== current) {
      app.innerHTML = renderMain(r.page);
      app.classList.remove('swap'); void app.offsetWidth; app.classList.add('swap');
      current = r.page;
      var m = meta(r.page); document.title = m.title;
      enhance(r.page);
      if (!r.section) window.scrollTo(0, 0);
      try { if (root.google && google.script && google.script.history) google.script.history.replace(null, r.page === 'home' ? {} : { page: r.page }, ''); } catch (e) {}
    }
    if (r.interest) applyInterest(r.interest);
    if (r.section) {
      var el = $(r.section);
      if (el) setTimeout(function () { el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }, 30);
    }
  }

  function boot() {
    document.documentElement.classList.remove('no-js');
    var E = env();
    if (E.mode === 'gas' && !document.querySelector('.site-header')) {
      document.body.insertAdjacentHTML('afterbegin', header());
      document.body.insertAdjacentHTML('beforeend', footer());
    }
    initChrome();
    if (E.mode === 'gas') {
      if (!location.hash) {
        var start = E.page && (BY_SLUG[E.page] || E.page === 'home') ? E.page : 'home';
        location.replace('#/' + start + (E.section ? '/' + E.section : ''));
      }
      window.addEventListener('hashchange', route);
      route();
    } else {
      var pg = document.body.getAttribute('data-page') || 'home';
      enhance(pg);
    }
  }

  var api = { rwDetail:rwDetail, advisorModel:advisorModel, proposalText:proposalText, pipelineModel:pipelineModel, cleanOpp:cleanOpp, rwCsv:rwCsv, RW_KNOW:RW_KNOW, protoLine:protoLine, protosFor:protosFor, closestProto:closestProto, PROTOS:PROTOS, protoModel:protoModel, protoSpecs:protoSpecs, protoScene:protoScene, procurementModel:procurementModel, procurementCsv:procurementCsv, campusModel:campusModel, twinModel:twinModel, gpu410Model:gpu410Model, gpuSlug:gpuSlug, gpu49Model:gpu49Model, GPU49:GPU49, cleanLifecycle: cleanLifecycle, portfolioModel: portfolioModel, projectModel: projectModel, advancedModels: advancedModels, tcoModel: tcoModel, architectureModel: architectureModel, SITE: SITE, PAGES: PAGES, GPU_WORKSPACES: GPU_WORKSPACES, CORPORATE_PAGES: CORPORATE_PAGES, header: header, footer: footer, renderMain: renderMain, meta: meta, LOGO: LOGO, esc: esc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.WincomSite = api;
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  }
})(typeof window !== 'undefined' ? window : globalThis);
