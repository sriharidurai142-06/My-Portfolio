/* Content for the portfolio. Edit here — the page renders from this file.
   Kept deliberately generic: no company, client, product or project-specific details.
   To use a real screenshot for a card, set  image: "./assets/images/your-file.png"  and remove its  visual:  line. */
(function () {
  var V = window.VISUALS || {};

  window.HERO_LEAD =
    "I keep data accurate for a living — and I build the automation, internal tools and dashboards that take the repetitive work out of it. " +
    "If a task is manual, rule-based and done every day, I turn it into a tool the whole team can run.";

  window.WORK_LEAD =
    "Each of these started as a slow, manual process. Open a card to see the kind of problem, what the tool does, how it works and how I approached it.";

  window.TERMINAL_LINES = [
    '<span class="p">$</span> python clean_batch.py ./input',
    '<span class="ok">✓</span> rows aligned · lookups filled',
    '<span class="ok">✓</span> QC passed <span class="dim">→ 3 flagged for review</span>',
    '<span class="p">$</span> python digitize.py ./charts.pdf',
    '<span class="ok">✓</span> curves traced · Excel exported',
    '<span class="p">$</span> npm run start',
    '<span class="ok">✓</span> LAN HTTPS ready · realtime online'
  ];

  window.PROCESS = [
    ["Understand the manual process", "I start with the work itself — the SOP or spec, every rule in it, and finished examples I can use as the answer key."],
    ["Automate the repetitive core", "Python scripts and pipelines take over the copy-paste, formatting, lookups, OCR and plotting — the parts that are slow and error-prone by hand."],
    ["Build QC into the tool", "Every tool checks its own output: rule checks, accuracy reports against known-good work, and a log of every change it makes."],
    ["Keep a human in the loop", "Uncertain cases go to a review screen instead of being guessed. Nothing is submitted or delivered without sign-off."],
    ["Package it for the team", "Browser dashboards on the office network, one-click launchers, installers and short guides — so anyone on the team can run it."],
    ["Ship small, improve fast", "Versioned releases with changelogs and tests, using AI-assisted development to go from idea to working tool quickly."]
  ];

  window.PROJECTS = [
    /* ------------------------------------------------------------------ */
    {
      featured: true,
      title: "Chart Digitisation Pipeline",
      categories: ["automation", "data"],
      visual: V.digitizer,
      summary:
        "A local web tool that reads charts from scanned and vector PDF manuals, detects the axes and curves, and exports finished Excel workbooks with overlay charts — replacing hand-plotting, curve by curve.",
      tagline: "From PDF chart to checked Excel deliverable: the tool does the plotting, people do the reviewing.",
      kpis: [["PDF → Excel", "end-to-end"], ["OCR + CV", "axis & curve detection"], ["Self-checking", "QC before delivery"]],
      problem:
        "Charts in PDF manuals had to be digitised by hand — every curve plotted point by point, then rebuilt in Excel as data tables with an overlay chart lined up exactly on the original image, following strict formatting rules. Slow, repetitive and easy to get slightly wrong.",
      features: [
        "<b>PDF ingest</b> — renders pages, reads the vector text layer, and falls back to OCR for scanned pages.",
        "<b>Page analysis</b> — finds graph panels and grids, and turns tick labels into calibrated axes.",
        "<b>Calibration</b> — corrects skew and bow in scans, straightens the graph and removes the grid before tracing.",
        "<b>Curve tracing &amp; naming</b> — follows each line, reads its label and snaps it to the centre of the ink.",
        "<b>Rules engine</b> — places points exactly where the output spec expects them, with the required rounding.",
        "<b>Template learning</b> — matches previously finished workbooks to their source pages, so pages with a known layout are recognised automatically.",
        "<b>Export</b> — Excel workbooks with the overlay chart placed on the chart image (via Excel automation), a fallback writer that needs no Excel, and plot-project files.",
        "<b>Live Excel link</b> — reviewers’ corrections write straight into the open workbook.",
        "<b>QC suite</b> — HTML accuracy reports, overlay-alignment checks, Excel-version compatibility checks and workbook diffing."
      ],
      workflow: [
        "<b>Upload</b> a PDF in the browser and select the pages to process.",
        "<b>Recognise</b> each page’s layout against known templates.",
        "<b>Analyse</b> — render, deskew, find panels, read axes, calibrate, trace and name curves, then compute points by the rules.",
        "<b>Review</b> — a person checks axes, lines and points in an editor that mirrors how the output is inspected.",
        "<b>Export</b> the Excel workbook and project files.",
        "<b>QC &amp; deliver</b> — alignment and compatibility checks, compare with previous versions, then deliver with backups."
      ],
      impact: [
        "Learned the manual process and its rules first, and used previously delivered work as the <b>answer key</b> to measure the tool against.",
        "Automated the repetitive plotting but kept a <b>review screen</b>, so a person signs off every page.",
        "Ran it as a <b>browser app on the office network</b>, so colleagues could use it without installing anything."
      ],
      stack: ["Python", "Flask", "OpenCV", "PyMuPDF", "EasyOCR", "NumPy", "Pillow", "openpyxl", "Excel automation (pywin32)", "JavaScript", "HTML/CSS", "PowerShell"]
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Data Cleaning & QC Web Tool",
      categories: ["automation", "data", "dashboard"],
      visual: V.cleaner,
      summary:
        "A browser-based tool on the office network that turns raw spreadsheet exports into delivery-ready Excel files — re-aligning rows, standardising values, filling lookups and checking every rule in the spec.",
      tagline: "Messy workbooks in, clean and QC-checked files out — with every change logged.",
      kpis: [["Batch", "multi-file queue"], ["Rule-based", "spec turned into code"], ["Audited", "every edit logged"]],
      problem:
        "Raw data exports arrived as large batches of workbooks with shifted rows and inconsistent values. Each one had to be cleaned by hand to a multi-page formatting spec — names, phone numbers, addresses, pick-list answers and lookups — and then checked before delivery.",
      features: [
        "<b>Drag-and-drop upload</b> with a shared, fair queue so several teammates can run jobs at the same time.",
        "<b>Row alignment</b> that detects and repairs rows shifted out of line with the header.",
        "<b>Step-by-step cleaning pipeline</b> — name casing, phone and postcode formats, standard pick-list values, merged columns and conditional rules.",
        "<b>VLOOKUP-style matching</b> against reference sheets for categories and locations.",
        "<b>Editable rules workbook</b> that drives the finishing rules, so behaviour can change without touching code.",
        "<b>QC checker</b> that tests every spec rule cell by cell and produces an Excel QC report.",
        "<b>Auto-fix</b> that writes a clean copy and logs each before/after change.",
        "<b>Dashboard</b> with start / pause / stop, file states, an output browser, QC results and an activity log."
      ],
      workflow: [
        "<b>Drop</b> raw files into the dashboard.",
        "<b>Re-align</b> shifted rows to the header.",
        "<b>Clean</b> — run the steps in sequence, each writing to its own stage folder.",
        "<b>Finish</b> — apply lookups and finishing rules, logging every edit.",
        "<b>QC</b> against the spec and auto-fix what is safe to fix.",
        "<b>Re-check</b> until the file is marked ready for delivery."
      ],
      impact: [
        "Turned a written spec into <b>small, single-purpose steps</b> that are easy to test and re-run.",
        "Isolated each job in its own folder so <b>parallel runs never collide</b>.",
        "Flagged anything uncertain for <b>human review</b> instead of guessing."
      ],
      stack: ["Python", "pandas", "openpyxl", "NumPy", "Flask", "waitress", "HTML/CSS/JS", "Batch scripts"]
    },

    /* ------------------------------------------------------------------ */
    {
      title: "AI-Assisted Webcam Reading Bot",
      categories: ["automation", "data"],
      visual: V.snow,
      summary:
        "A scheduled bot that signs in to a reporting portal every hour, captures remote camera images and proposes measurement readings with a vision model running on the PC — and a person approves before anything is submitted.",
      tagline: "Hourly, on-device and honest: it reads what it can and flags what it can’t.",
      kpis: [["Hourly", "scheduled runs"], ["On-device AI", "no cloud API"], ["Approved", "gated submission"]],
      problem:
        "A recurring data-entry job: read measurement gauges on many remote webcams at a fixed time every hour, over a long season, and enter the values into a web portal. Repetitive, time-boxed and easy to miss.",
      features: [
        "<b>Browser automation</b> to sign in, match the reporting hour and capture every camera image.",
        "<b>Local vision model</b> that reads the gauge — two passes must agree before a reading is proposed.",
        "<b>OCR and geometry checks</b> on gauge labels, plus validation against each field’s allowed range and step.",
        "<b>Blank or frozen frames</b> detected and auto-flagged instead of guessed.",
        "<b>Audit trail</b> in SQLite, plus hourly CSV and HTML evidence reports showing the image, reading and checks for each camera.",
        "<b>Time budget and watchdog</b> so every run finishes inside its window.",
        "<b>One-click launchers</b> for Mac and Windows — install, health checks, test run, 24×7 mode, review and export — with OS-level scheduling."
      ],
      workflow: [
        "<b>Trigger</b> on schedule, sign in and confirm the reporting hour.",
        "<b>Capture</b> every camera image and fingerprint it.",
        "<b>Read</b> each gauge with the vision model, then cross-check with OCR and geometry.",
        "<b>Classify</b> each reading as ready, needs review or unknown.",
        "<b>Record</b> everything to the database and the evidence report.",
        "<b>Review &amp; submit</b> — a person approves, then submission is gated and the save is verified."
      ],
      impact: [
        "Chose <b>honesty over automation</b>: uncertain readings go to a review queue and are never auto-submitted.",
        "Kept everything <b>on-device</b> — no API keys, and no images leave the machine.",
        "Built <b>Mac and Windows editions</b> with simple launchers so non-technical teammates can run it."
      ],
      stack: ["Python", "Selenium", "Ollama (vision LLM)", "Tesseract OCR", "Pillow", "SQLite", "HTML reports", "Task Scheduler / launchd", "PowerShell", "Bash"]
    },

    /* ------------------------------------------------------------------ */
    {
      title: "AI Chatbot & Client Workspace",
      categories: ["app", "dashboard", "automation"],
      visual: V.chatbot,
      summary:
        "A full-stack web platform where an AI chatbot answers website visitors, collects requirements through guided questions and hands each lead to a live agent — then on through payment, time-tracked delivery and a client portal.",
      tagline: "One place to take a visitor from their first question to a tracked, delivered project.",
      kpis: [["24/7", "AI first response"], ["Role-based", "admin · agent · client"], ["Full-stack", "React + Node"]],
      problem:
        "Enquiries, requirement gathering, quoting and file exchange were handled by hand over email and calls, with no single place to follow a project from first message to delivery.",
      features: [
        "<b>AI chatbot</b> over a curated knowledge base, with guided requirement wizards per service, email-code sign-in, voice notes, attachments and hand-off to a human agent.",
        "<b>Live chat console</b> for agents — queues, transfers, saved replies and presence.",
        "<b>Project pipeline</b> — company details → payment &amp; agent → access &amp; files, with IDs issued automatically.",
        "<b>Secure payment links</b> — single-use and expiring, with an email check first.",
        "<b>Agent work page</b> — a timer against allocated hours, progress tracking and file exchange.",
        "<b>Client portal</b> — files, requirements, chat with the assigned agent and status updates.",
        "<b>Admin dashboards</b> — to-dos, project status, enquiries, knowledge base, agents, email settings and one-click backup &amp; restore.",
        "<b>Security</b> — two-step sign-in for top admins, captcha, rate limits and role-based access; optional LLM mode with a safe local fallback."
      ],
      workflow: [
        "<b>Visitor asks</b> — the chatbot answers or starts the matching requirement wizard.",
        "<b>Requirement captured</b> — answers, files and verified contact details are saved.",
        "<b>Hand-off</b> — the lead lands in the live console and an agent takes over.",
        "<b>Convert</b> — payment, agent assignment and client access are issued step by step.",
        "<b>Deliver</b> — the agent works against a timer while the client follows progress in the portal."
      ],
      impact: [
        "Shipped in <b>small, documented releases</b>, each mapped back to the written requirements.",
        "Wrote <b>automated tests</b> and ran a code-quality audit before go-live.",
        "Improved <b>page speed</b> by splitting and lazy-loading the heavy parts of the app."
      ],
      stack: ["React", "Vite", "React Router", "Node.js", "Express", "JWT", "Web Push", "Web Audio / MediaRecorder", "LanguageTool", "Node test runner"]
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Self-Hosted Team Chat & Calling",
      categories: ["app", "dashboard"],
      visual: V.chat,
      summary:
        "A Teams-style messaging app that runs entirely on the office network — real-time chat, file sharing, push notifications, a calendar and voice/video calls, plus an admin centre.",
      tagline: "Internal chat and calling without a cloud subscription, installable on a Windows PC in one click.",
      kpis: [["LAN-only", "no cloud service"], ["Realtime", "chat + calls"], ["One-click", "Windows install"]],
      problem:
        "The team needed internal chat, file sharing and calls that stay on the office network, can be managed by admins, and can be installed and upgraded on an ordinary Windows PC.",
      features: [
        "<b>Chats</b> — direct and group chats with pinned, favourites and recent sections; reply, edit, forward, pin, reactions, drafts and typing indicators.",
        "<b>Delivery receipts</b> — sent / delivered / seen, with per-person read times in groups.",
        "<b>File sharing</b> with upload progress and a full-screen image viewer.",
        "<b>Voice &amp; video calls</b> peer-to-peer — ring, accept/decline, mute and camera toggle.",
        "<b>Notifications</b> — browser push, an activity feed and targeted announcements.",
        "<b>Calendar</b> — month view, invites and reminders in-app and as push.",
        "<b>Presence &amp; search</b> — available / busy / do-not-disturb / away, and global search across people, chats and messages.",
        "<b>Admin centre</b> — dashboard, reports, bulk user import from Excel/CSV, departments, teams, audit log, sign-in history, backup &amp; restore and system health.",
        "<b>One-click Windows scripts</b> — automatic setup, local HTTPS certificates, firewall helper and a safe upgrade path."
      ],
      workflow: [
        "<b>Web app</b> served over HTTPS on the LAN, forwarding API and realtime traffic to the server.",
        "<b>API server</b> with protected routes; data stored in a local SQLite database.",
        "<b>Realtime rooms</b> per person and per conversation drive presence, typing, receipts and call signalling.",
        "<b>Calls</b> run peer-to-peer; a service worker shows push notifications and a background job sends reminders."
      ],
      impact: [
        "<b>Secure by default</b> — HTTPS on the LAN, CSRF protection, rate limits and audited admin actions.",
        "<b>Accessible theming</b> (light / dark / system) checked against WCAG AA contrast.",
        "Upgrade scripts that <b>keep existing data</b>, plus one-click backup and restore."
      ],
      stack: ["TypeScript", "React", "Vite", "Node.js", "Express", "Socket.IO", "Prisma", "SQLite", "WebRTC", "Web Push", "zod", "PowerShell"]
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Offline AI Video Editor",
      categories: ["app", "automation"],
      visual: V.video,
      summary:
        "A desktop app for Mac and Windows that turns a one-line instruction into a finished promo video — voice-over written from the footage, subtitles, music, smart zoom and titles — with every AI model running locally.",
      tagline: "Type what you want and get a finished, captioned, voiced clip — no cloud, no API keys.",
      kpis: [["Offline", "no cloud or keys"], ["Desktop", "Mac + Windows"], ["Local AI", "vision · speech · voice"]],
      problem:
        "Short promo videos take hours of manual editing — script, voice-over, subtitles, music and reframing for each platform — and cloud AI tools charge per clip and need private footage uploaded.",
      features: [
        "<b>AI assistant</b> that asks the right questions first — voice-over style, tone, music mood, subtitles, zoom, titles and what to do with the original audio.",
        "<b>Script from the footage</b> — a local vision model watches sampled frames and writes narration sized to the clip.",
        "<b>Speech</b> — natural voices in several languages, translation, and subtitles from existing speech.",
        "<b>Smart audio</b> — narration fitted to the picture and music automatically lowered under speech.",
        "<b>Smart zoom</b> — scene-timed and centred on faces.",
        "<b>Export</b> — hardware-accelerated MP4 in multiple aspect ratios plus a subtitle file, with “edit script &amp; regenerate”.",
        "<b>Projects library</b> and settings with device and AI-capability checks."
      ],
      workflow: [
        "<b>Inspect</b> the video and detect scenes.",
        "<b>Sample frames</b> and find faces.",
        "<b>Transcribe</b> any original speech.",
        "<b>Describe scenes</b> with the vision model, then write the script and titles.",
        "<b>Plan</b> — a rule-based “director” turns the instruction into an edit plan.",
        "<b>Generate</b> the voice-over, subtitles and music.",
        "<b>Render</b> with FFmpeg using a fixed filter set."
      ],
      impact: [
        "<b>Safe by design</b> — model output never becomes a shell command.",
        "<b>Hardware-accelerated export</b> with automatic fallback, so it runs on whatever machine is available.",
        "Covered the pipeline with <b>automated tests</b>."
      ],
      stack: ["Tauri (Rust)", "React", "TypeScript", "Python", "FastAPI", "FFmpeg", "OpenCV", "PySceneDetect", "llama.cpp", "whisper.cpp", "Text-to-speech", "SQLite"]
    },

    /* ------------------------------------------------------------------ */
    {
      title: "Monthly Price & Product Tracking",
      categories: ["data"],
      visual: V.menu,
      summary:
        "A structured monthly data-collection framework for tracking products, prices and attributes across many brands and channels — flagging what’s new, what’s gone and how prices moved.",
      tagline: "Consistent inputs, clear deltas: month-on-month changes you can trust.",
      kpis: [["Monthly", "delta process"], ["Excel", "validated framework"], ["SOP", "step-by-step handbook"]],
      problem:
        "Product and price data from many brand websites and apps had to be collected every month in exactly the same way, so month-on-month changes could be trusted.",
      features: [
        "<b>Data-entry framework</b> in Excel with drop-down validation for every categorical field.",
        "<b>Consistent fields</b> for item name, category, description, size, attribute tags, price and last month’s price.",
        "<b>Automatic price-change %</b> against the previous month.",
        "<b>Colour-coded delta process</b> — new, removed and changed items, each with a reason.",
        "<b>Handbook (SOP)</b> with per-source collection instructions and screenshots."
      ],
      workflow: [
        "<b>Copy</b> last month’s sheet on the first working day.",
        "<b>Collect</b> — open each source at the agreed location and time.",
        "<b>Compare</b> items, prices and attributes with last month.",
        "<b>Flag</b> new and removed items and annotate changes.",
        "<b>Calculate</b> price change % and QC before submitting."
      ],
      impact: [
        "<b>Standardised inputs</b> with validation, so different people produce identical data.",
        "<b>Documented the process</b> so new teammates can pick it up quickly.",
        "Kept <b>month-to-month history</b> so trends are easy to spot."
      ],
      stack: ["Excel (validation & formulas)", "PowerPoint SOP", "Web & app research", "QC checklists"]
    }
  ];

  window.TOOLKIT = [
    ["i-code", "Languages", ["Python", "JavaScript", "TypeScript", "SQL", "HTML / CSS", "PowerShell", "Rust (Tauri)"]],
    ["i-zap", "Automation", ["pandas", "openpyxl", "Excel automation", "Selenium", "PyMuPDF", "OCR (EasyOCR, Tesseract)", "OpenCV", "Batch & shell scripts"]],
    ["i-layers", "Web & apps", ["React", "Vite", "Node.js", "Express", "Flask", "FastAPI", "Socket.IO", "WebRTC", "Prisma"]],
    ["i-chart", "Data & reporting", ["Power BI", "Excel (advanced)", "SQLite", "JSON / .tar datasets", "HTML QC reports"]],
    ["i-spark", "AI", ["Local LLMs (Ollama, llama.cpp)", "Whisper", "Text-to-speech", "OpenAI-compatible APIs", "AI-assisted development (Claude Code)"]],
    ["i-image", "Ops & design", ["Adobe Photoshop", "Annotation platforms", "WordPress", "E-commerce catalogs", "QC workflows"]]
  ];
})();
