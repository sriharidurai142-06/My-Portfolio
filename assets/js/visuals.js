/* Hand-drawn, theme-aware UI mockups for the work cards.
   Illustrative only: generic labels, no company, client, product or real project data. */
window.VISUALS = (function () {
  var open = '<svg class="mk" viewBox="0 0 640 328" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect class="bg" width="640" height="328"/>';
  var close = "</svg>";
  function chrome(title) {
    return (
      '<rect class="win" x="36.5" y="30.5" width="567" height="330" rx="12"/>' +
      '<path class="s2" d="M48.5 31h543a11.5 11.5 0 0 1 11.5 11.5V58H37V42.5A11.5 11.5 0 0 1 48.5 31z"/>' +
      '<rect class="ln" x="37" y="58" width="566" height="1"/>' +
      '<circle class="ln2" cx="56" cy="44.5" r="4"/><circle class="ln2" cx="69" cy="44.5" r="4"/><circle class="ln2" cx="82" cy="44.5" r="4"/>' +
      '<text class="tx" x="104" y="48">' + title + "</text>"
    );
  }

  /* ---------- Chart digitisation ---------- */
  function fy(base, x) { var d = x - 76; return base - 0.12 * d - 0.0003 * d * d; }
  var curves = "", overlays = "", dots = "", labels = "";
  var bases = [296, 258, 220, 182], names = ["Series A", "Series B", "Series C", "Series D"];
  bases.forEach(function (b, k) {
    var pts = [];
    for (var x = 76; x <= 388; x += 8) pts.push(x + "," + fy(b, x).toFixed(1));
    curves += '<polyline points="' + pts.join(" ") + '" style="fill:none;stroke:var(--text);stroke-width:2.6;stroke-linecap:round;opacity:.82"/>';
    overlays += '<polyline points="' + pts.join(" ") + '" style="fill:none;stroke:#facc15;stroke-width:1;stroke-linecap:round"/>';
    [100, 156, 212, 268, 324, 380].forEach(function (x) {
      dots += '<circle cx="' + x + '" cy="' + fy(b, x).toFixed(1) + '" r="2.8" style="fill:#2563eb;stroke:#fff;stroke-width:.8"/>';
    });
    labels += '<text class="tx" x="300" y="' + (fy(b, 300) - 7).toFixed(1) + '" style="font-size:7.5px">' + names[k] + "</text>";
  });
  var grid = "";
  for (var gx = 76; gx <= 388; gx += 26) grid += '<rect x="' + gx + '" y="104" width="1" height="206" style="fill:var(--border)"/>';
  for (var gy = 104; gy <= 310; gy += 20.6) grid += '<rect x="76" y="' + gy.toFixed(1) + '" width="312" height="1" style="fill:var(--border)"/>';
  function stepPill(x, n, label, state) {
    var cls = state === "done" ? "oks" : state === "on" ? "ac" : "s2";
    var tcls = state === "done" ? "ct ok" : state === "on" ? "aci" : "tx";
    return '<rect class="' + cls + '" x="' + x + '" y="68" width="72" height="20" rx="10"/>' +
      (state === "off" ? '<rect class="bd" x="' + x + '" y="68" width="72" height="20" rx="10"/>' : "") +
      '<text class="' + tcls + '" x="' + (x + 36) + '" y="81.5" text-anchor="middle" style="font-size:8px">' + (state === "done" ? "✓ " : n + " ") + label + "</text>";
  }
  function check(y, text, cls) {
    return '<circle class="' + (cls || "ok") + '" cx="440" cy="' + y + '" r="3"/><text class="tx2" x="450" y="' + (y + 3) + '" style="font-size:8.5px">' + text + "</text>";
  }
  var digitizer = open + chrome("Chart digitiser — local web app") +
    stepPill(52, 1, "Pages", "done") + stepPill(130, 2, "Axes", "done") + stepPill(208, 3, "Points", "on") + stepPill(286, 4, "Export", "off") +
    '<rect class="s2" x="52" y="96" width="350" height="234" rx="8"/><rect class="bd" x="52" y="96" width="350" height="234" rx="8"/>' +
    grid + curves + overlays + dots + labels +
    '<rect class="ln2" x="76" y="310" width="312" height="1.4"/><rect class="ln2" x="76" y="104" width="1.4" height="206"/>' +
    '<text class="tx" x="232" y="324" text-anchor="middle" style="font-size:7.5px">X AXIS</text>' +
    '<text class="tx" x="66" y="210" text-anchor="middle" transform="rotate(-90 66 210)" style="font-size:7.5px">Y AXIS</text>' +
    '<rect class="ln" x="414" y="59" width="1" height="300"/>' +
    '<text class="tx" x="428" y="80" style="font-size:7.5px">DETECTED</text>' +
    '<rect class="bgf" x="428" y="88" width="160" height="72" rx="8"/><rect class="bd" x="428" y="88" width="160" height="72" rx="8"/>' +
    check(102, "X axis · read from labels") + check(118, "Y axis · OCR + linear fit") + check(134, "Curves traced &amp; named") + check(150, "Layout matched to template", "ac") +
    '<text class="tx" x="428" y="180" style="font-size:7.5px">SELF-CHECK</text>' +
    '<rect class="bgf" x="428" y="188" width="160" height="56" rx="8"/><rect class="bd" x="428" y="188" width="160" height="56" rx="8"/>' +
    '<path class="sok" d="M438 204l3 3 6-6" style="stroke-width:1.6"/><text class="tx2" x="454" y="207" style="font-size:8.5px">Overlay aligned to ink</text>' +
    '<path class="sok" d="M438 222l3 3 6-6" style="stroke-width:1.6"/><text class="tx2" x="454" y="225" style="font-size:8.5px">Points within tolerance</text>' +
    '<rect class="ac" x="428" y="256" width="160" height="26" rx="7"/><text class="aci" x="508" y="272.5" text-anchor="middle" style="font-size:9px">Export Excel + project files</text>' +
    '<rect class="bd" x="428" y="288" width="160" height="26" rx="7"/><text class="tx2" x="508" y="304.5" text-anchor="middle" style="font-size:8.5px">Live link → Excel</text>' +
    close;

  /* ---------- Data cleaning & QC web tool ---------- */
  function fileRow(y, name, state) {
    var badge = state === "done" ? '<rect class="oks" x="186" y="' + (y + 6) + '" width="48" height="14" rx="7"/><text class="ct ok" x="210" y="' + (y + 16) + '" text-anchor="middle" style="font-size:7.5px">Done ✓</text>'
      : state === "run" ? '<rect class="acs" x="186" y="' + (y + 6) + '" width="48" height="14" rx="7"/><text class="ct ac" x="210" y="' + (y + 16) + '" text-anchor="middle" style="font-size:7.5px">Running</text>'
      : '<rect class="s2" x="186" y="' + (y + 6) + '" width="48" height="14" rx="7"/><text class="tx" x="210" y="' + (y + 16) + '" text-anchor="middle" style="font-size:7.5px">Queued</text>';
    return '<rect class="bgf" x="52" y="' + y + '" width="190" height="26" rx="7"/>' +
      '<rect class="oks" x="60" y="' + (y + 6) + '" width="14" height="14" rx="3"/><text class="ct ok" x="67" y="' + (y + 16) + '" text-anchor="middle" style="font-size:6.5px">X</text>' +
      '<text class="tx2" x="82" y="' + (y + 16.5) + '" style="font-size:8.5px">' + name + "</text>" + badge +
      (state === "run" ? '<rect class="ln" x="82" y="' + (y + 21) + '" width="96" height="2" rx="1"/><rect class="ac" x="82" y="' + (y + 21) + '" width="68" height="2" rx="1"/>' : "");
  }
  var steps = "";
  for (var s = 0; s < 12; s++) {
    steps += '<rect class="' + (s < 7 ? "ok" : s === 7 ? "ac" : "ln") + '" x="' + (268 + s * 27) + '" y="94" width="22" height="15" rx="4"/>';
  }
  var cleaner = open + chrome("Data cleaner — office network") +
    '<rect x="52" y="70" width="190" height="66" rx="9" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.2;stroke-dasharray:4 4"/>' +
    '<path class="sac" d="M147 96v-12m-5 5 5-5 5 5M138 100h18" style="stroke-width:1.6"/>' +
    '<text class="ct ac" x="147" y="116" text-anchor="middle">Drop raw workbooks here</text><text class="tx" x="147" y="127" text-anchor="middle" style="font-size:7px">.xlsx · shared queue</text>' +
    fileRow(144, "input_01.xlsx", "done") + fileRow(174, "input_02.xlsx", "run") + fileRow(204, "input_03.xlsx", "queued") + fileRow(234, "input_04.xlsx", "queued") +
    '<rect class="ac" x="52" y="272" width="60" height="24" rx="7"/><text class="aci" x="82" y="287.5" text-anchor="middle">▶ Start</text>' +
    '<rect class="bd" x="118" y="272" width="58" height="24" rx="7"/><text class="tx2" x="147" y="287.5" text-anchor="middle" style="font-size:8.5px">Pause</text>' +
    '<rect class="bd" x="182" y="272" width="60" height="24" rx="7"/><text class="tx2" x="212" y="287.5" text-anchor="middle" style="font-size:8.5px">Stop</text>' +
    '<rect class="ln" x="256" y="59" width="1" height="300"/>' +
    '<text class="tx" x="268" y="82" style="font-size:7.5px">CLEANING PIPELINE</text>' + steps +
    '<text class="tx" x="268" y="124" style="font-size:7px">align · format · standardise · validate · lookup · rules · finish</text>' +
    '<text class="tx" x="268" y="148" style="font-size:7.5px">QC AGAINST THE SPEC</text>' +
    '<rect class="oks" x="268" y="156" width="100" height="50" rx="9"/><path class="sok" d="M280 176l4 4 8-8" style="stroke-width:2"/><text class="ct ok" x="280" y="197">rules passed</text>' +
    '<rect class="acs" x="376" y="156" width="100" height="50" rx="9"/><path class="sac" d="M394 168v9m0 4v.5" style="stroke-width:2.2"/><text class="ct ac" x="388" y="197">flagged for review</text>' +
    '<rect class="ins" x="484" y="156" width="104" height="50" rx="9"/><path class="sin" d="M496 172h14m-14 5h10m-10 5h12" style="stroke-width:1.8"/><text class="ct in" x="496" y="197">every fix logged</text>' +
    '<text class="tx" x="268" y="228" style="font-size:7.5px">ACTIVITY</text>' +
    '<rect class="bgf" x="268" y="236" width="320" height="86" rx="8"/><rect class="bd" x="268" y="236" width="320" height="86" rx="8"/>' +
    '<text class="tx" x="278" y="254" style="font-size:7.5px">align rows      shifted rows re-aligned to header</text>' +
    '<text class="tx" x="278" y="270" style="font-size:7.5px">lookup          values matched from reference sheet</text>' +
    '<text class="tx" x="278" y="286" style="font-size:7.5px">rules           finishing rules applied, edits logged</text>' +
    '<text class="tx" x="278" y="302" style="font-size:7.5px"><tspan class="ok">qc + auto-fix   ✓ ready for delivery</tspan></text>' +
    close;

  /* ---------- Webcam reading bot (evidence report) ---------- */
  function camCard(x, status) {
    var blank = status === "unknown";
    var cam = '<rect x="' + (x + 8) + '" y="140" width="160" height="100" rx="6" style="fill:' + (blank ? "#2a2c33" : "#7fa6c9") + '"/>';
    if (!blank) {
      cam += '<path d="M' + (x + 8) + ' 214 Q' + (x + 50) + " 200 " + (x + 90) + " 208 T" + (x + 168) + " 202 V240 H" + (x + 8) + 'Z" style="fill:#f4f7fb"/>' +
        '<path d="M' + (x + 8) + " 176 L" + (x + 40) + " 158 L" + (x + 66) + " 172 L" + (x + 98) + " 150 L" + (x + 136) + " 176 L" + (x + 168) + ' 164 V200 H' + (x + 8) + 'Z" style="fill:#5b7896;opacity:.8"/>';
      for (var k = 0; k < 9; k++) {
        cam += '<rect x="' + (x + 84) + '" y="' + (150 + k * 8) + '" width="8" height="8" style="fill:' + (k % 2 ? "#111" : "#f8d34a") + '"/>';
      }
      cam += '<rect x="' + (x + 70) + '" y="205" width="36" height="1.6" style="fill:#ef4444"/><text x="' + (x + 110) + '" y="208" style="fill:#fff;font-family:var(--font-mono);font-size:7.5px;paint-order:stroke;stroke:#0008;stroke-width:2">AI reading</text>';
    } else {
      cam += '<text x="' + (x + 88) + '" y="194" text-anchor="middle" style="fill:#8b8d95;font-family:var(--font-mono);font-size:8px">blank frame</text>';
    }
    var badge = status === "review" ? '<rect class="acs" x="' + (x + 112) + '" y="248" width="56" height="16" rx="8"/><text class="ct ac" x="' + (x + 140) + '" y="259" text-anchor="middle" style="font-size:7.5px">REVIEW</text>'
      : status === "ready" ? '<rect class="oks" x="' + (x + 112) + '" y="248" width="56" height="16" rx="8"/><text class="ct ok" x="' + (x + 140) + '" y="259" text-anchor="middle" style="font-size:7.5px">READY</text>'
      : '<rect class="s2" x="' + (x + 112) + '" y="248" width="56" height="16" rx="8"/><rect class="bd" x="' + (x + 112) + '" y="248" width="56" height="16" rx="8"/><text class="tx" x="' + (x + 140) + '" y="259" text-anchor="middle" style="font-size:7.5px">UNKNOWN</text>';
    return '<rect class="bgf" x="' + x + '" y="132" width="176" height="192" rx="10"/><rect class="bd" x="' + x + '" y="132" width="176" height="192" rx="10"/>' + cam +
      '<rect class="ln2" x="' + (x + 8) + '" y="252" width="70" height="6" rx="3"/>' + badge +
      '<text class="tx" x="' + (x + 8) + '" y="280" style="font-size:7.5px">' + (blank ? "auto-flagged · no reading" : "vision ✓  OCR ✓  geometry ✓") + "</text>" +
      '<text class="tx" x="' + (x + 8) + '" y="296" style="font-size:7.5px">' + (blank ? "evidence saved to log" : "within allowed range &amp; step") + "</text>" +
      '<rect class="ln" x="' + (x + 8) + '" y="306" width="' + (blank ? 90 : 130) + '" height="5" rx="2.5"/>';
  }
  function tile(x, big, small, cls) {
    return '<rect class="bgf" x="' + x + '" y="68" width="128" height="52" rx="9"/><rect class="bd" x="' + x + '" y="68" width="128" height="52" rx="9"/>' +
      '<text class="tt' + (cls ? " " + cls : "") + '" x="' + (x + 12) + '" y="94" style="font-size:16px">' + big + '</text><text class="tx" x="' + (x + 12) + '" y="110" style="font-size:7.5px">' + small + "</text>";
  }
  var snow = open + chrome("Hourly evidence report") +
    tile(52, "All cams", "CAPTURED THIS RUN") + tile(188, "Hourly", "SCHEDULED RUNS") + tile(324, "Human", "APPROVES BEFORE SUBMIT", "ac") + tile(460, "Auto", "BLANK FRAMES FLAGGED") +
    camCard(52, "review") + camCard(236, "ready") + camCard(420, "unknown") +
    close;

  /* ---------- Monthly price & product tracking ---------- */
  var cols = [["Brand", 66], ["Category", 70], ["Item", 118], ["Price", 46], ["Last mo.", 50], ["Δ %", 44]];
  var tbl = '<rect class="s2" x="52" y="66" width="394" height="20" rx="4"/><text class="tx" x="60" y="79.5" style="font-size:8px;font-style:italic">fx</text><text class="tx" x="78" y="79.5" style="font-size:8px">=IFERROR((D2−E2)/E2,"")</text>';
  var cx = 52;
  cols.forEach(function (cl) {
    tbl += '<rect class="s2" x="' + cx + '" y="94" width="' + cl[1] + '" height="20"/><rect class="bd" x="' + cx + '" y="94" width="' + cl[1] + '" height="20"/><text class="tx2" x="' + (cx + 6) + '" y="107.5" style="font-size:8px;font-weight:600">' + cl[0] + "</text>";
    cx += cl[1];
  });
  var rowsData = [
    ["", "4.49", "4.49", ""], ["new", "6.99", "", "NEW"], ["up", "5.29", "4.99", "+6.0%"], ["", "3.10", "3.10", ""],
    ["down", "8.50", "8.95", "−5.0%"], ["gone", "—", "7.25", "N/F"], ["up", "2.65", "2.45", "+8.2%"], ["", "11.95", "11.95", ""], ["new", "5.75", "", "NEW"]
  ];
  var fills = { "new": "rgba(34,197,94,.16)", up: "rgba(250,204,21,.22)", down: "rgba(250,204,21,.22)", gone: "rgba(239,68,68,.15)", "": "transparent" };
  rowsData.forEach(function (r, ri) {
    var y = 114 + ri * 22, x = 52;
    tbl += '<rect x="52" y="' + y + '" width="394" height="22" style="fill:' + fills[r[0]] + '"/>';
    cols.forEach(function (cl, ci) {
      tbl += '<rect class="bd" x="' + x + '" y="' + y + '" width="' + cl[1] + '" height="22"/>';
      if (ci === 0) tbl += '<rect class="ln2" x="' + (x + 6) + '" y="' + (y + 8) + '" width="' + (30 + (ri * 7) % 22) + '" height="6" rx="3"/>';
      if (ci === 1) tbl += '<rect class="ln" x="' + (x + 6) + '" y="' + (y + 8) + '" width="' + (34 + (ri * 5) % 18) + '" height="6" rx="3"/>';
      if (ci === 2) tbl += '<rect class="ln" x="' + (x + 6) + '" y="' + (y + 8) + '" width="' + (60 + (ri * 13) % 44) + '" height="6" rx="3"/>';
      if (ci === 3) tbl += '<text class="tx2" x="' + (x + cl[1] - 6) + '" y="' + (y + 14.5) + '" text-anchor="end" style="font-size:8px">' + r[1] + "</text>";
      if (ci === 4) tbl += '<text class="tx" x="' + (x + cl[1] - 6) + '" y="' + (y + 14.5) + '" text-anchor="end" style="font-size:8px">' + r[2] + "</text>";
      if (ci === 5) tbl += '<text class="tx2" x="' + (x + cl[1] - 6) + '" y="' + (y + 14.5) + '" text-anchor="end" style="font-size:8px;font-weight:600">' + r[3] + "</text>";
      x += cl[1];
    });
  });
  function legend(y, color, label) {
    return '<rect x="460" y="' + y + '" width="10" height="10" rx="2" style="fill:' + color + '"/><text class="tx2" x="476" y="' + (y + 8.5) + '" style="font-size:8.5px">' + label + "</text>";
  }
  var chart = "";
  [1, .88, .8, .73].forEach(function (v, bi) {
    var y = 226 + bi * 24;
    chart += '<text class="tx" x="460" y="' + (y - 3) + '" style="font-size:7px">CATEGORY ' + String.fromCharCode(65 + bi) + '</text><rect class="ln" x="460" y="' + y + '" width="128" height="8" rx="4"/><rect class="in" x="460" y="' + y + '" width="' + Math.round(v * 128) + '" height="8" rx="4"/>';
  });
  var menu = open + chrome("Price_Tracker.xlsx — monthly delta") + tbl +
    '<rect class="ln" x="452" y="59" width="1" height="300"/>' +
    '<text class="tx" x="460" y="80" style="font-size:7.5px">MONTH-ON-MONTH</text>' +
    '<text class="tt" x="460" y="104" style="font-size:15px">Change flags</text>' +
    legend(118, "rgba(34,197,94,.55)", "New item") + legend(136, "rgba(250,204,21,.7)", "Price changed") +
    legend(154, "rgba(239,68,68,.5)", "Not found") + legend(172, "var(--border-strong)", "Unchanged") +
    '<text class="tx" x="460" y="212" style="font-size:7.5px">ROWS BY CATEGORY</text>' + chart +
    close;

  /* ---------- AI chatbot + client workspace ---------- */
  var bot = '<circle cx="406" cy="93" r="11" style="fill:#fff"/><rect x="399" y="88" width="14" height="10" rx="4" style="fill:#1e293b"/><circle cx="403.5" cy="93" r="1.6" style="fill:#5eead4"/><circle cx="408.5" cy="93" r="1.6" style="fill:#5eead4"/><rect x="405" y="82" width="2" height="4" rx="1" style="fill:#cbd5e1"/>';
  var chatbot = open + chrome("Website + AI assistant") +
    '<text class="tt" x="62" y="96" style="font-size:19px">AI that answers,</text>' +
    '<text class="tt" x="62" y="119" style="font-size:19px">qualifies <tspan class="ac">&amp; hands off.</tspan></text>' +
    '<rect class="ln" x="62" y="132" width="230" height="6" rx="3"/><rect class="ln" x="62" y="144" width="176" height="6" rx="3"/>' +
    '<rect class="ac" x="62" y="162" width="92" height="24" rx="7"/><text class="aci" x="108" y="177.5" text-anchor="middle">Start a project</text>' +
    '<rect class="bd" x="162" y="162" width="70" height="24" rx="7"/><text class="tx2" x="197" y="177.5" text-anchor="middle" style="font-size:9px">Explore</text>' +
    '<rect class="s2" x="62" y="204" width="142" height="56" rx="9"/><rect class="bd" x="62" y="204" width="142" height="56" rx="9"/>' +
    '<rect class="acs" x="72" y="214" width="20" height="20" rx="6"/><path class="sac" d="M78 224l3 3 6-6" style="stroke-width:1.6"/>' +
    '<text class="tx2" x="100" y="228" style="font-size:9.5px;font-weight:600">Lead inbox</text><rect class="ln" x="72" y="242" width="110" height="5" rx="2.5"/>' +
    '<rect class="s2" x="212" y="204" width="142" height="56" rx="9"/><rect class="bd" x="212" y="204" width="142" height="56" rx="9"/>' +
    '<rect class="vis" x="222" y="214" width="20" height="20" rx="6"/><circle class="vi" cx="232" cy="224" r="4"/>' +
    '<text class="tx2" x="250" y="228" style="font-size:9.5px;font-weight:600">Live agents</text><rect class="ln" x="222" y="242" width="104" height="5" rx="2.5"/>' +
    '<rect class="s2" x="62" y="268" width="142" height="56" rx="9"/><rect class="bd" x="62" y="268" width="142" height="56" rx="9"/>' +
    '<rect class="ins" x="72" y="278" width="20" height="20" rx="6"/><rect class="in" x="77" y="288" width="3" height="6"/><rect class="in" x="82" y="284" width="3" height="10"/><rect class="in" x="87" y="286" width="3" height="8"/>' +
    '<text class="tx2" x="100" y="292" style="font-size:9.5px;font-weight:600">Project status</text>' +
    '<rect class="s2" x="212" y="268" width="142" height="56" rx="9"/><rect class="bd" x="212" y="268" width="142" height="56" rx="9"/>' +
    '<rect class="oks" x="222" y="278" width="20" height="20" rx="6"/><rect class="ok" x="227" y="283" width="10" height="10" rx="2"/>' +
    '<text class="tx2" x="250" y="292" style="font-size:9.5px;font-weight:600">Client portal</text>' +
    '<rect class="bgf" x="386" y="72" width="198" height="270" rx="14"/><rect class="bd" x="386" y="72" width="198" height="270" rx="14"/>' +
    '<path class="ac" d="M400 72h170a14 14 0 0 1 14 14v28H386V86a14 14 0 0 1 14-14z"/>' + bot +
    '<text class="aci" x="424" y="91" style="font-size:10px">AI Assistant</text><text class="aci" x="424" y="103" style="font-size:7.5px;font-weight:400;opacity:.8">Online · replies instantly</text>' +
    '<rect class="win" x="398" y="124" width="150" height="36" rx="10"/><text class="tx2" x="408" y="139" style="font-size:8.5px">Hi! What would you like</text><text class="tx2" x="408" y="151" style="font-size:8.5px">help with today?</text>' +
    '<rect class="acs" x="398" y="168" width="62" height="18" rx="9"/><text class="ct ac" x="429" y="180" text-anchor="middle">Automation</text>' +
    '<rect class="acs" x="464" y="168" width="56" height="18" rx="9"/><text class="ct ac" x="492" y="180" text-anchor="middle">Dashboards</text>' +
    '<rect class="acs" x="398" y="190" width="50" height="18" rx="9"/><text class="ct ac" x="423" y="202" text-anchor="middle">Chatbot</text>' +
    '<rect class="acs" x="452" y="190" width="60" height="18" rx="9"/><text class="ct ac" x="482" y="202" text-anchor="middle">Data entry</text>' +
    '<rect class="ins" x="474" y="218" width="98" height="24" rx="10"/><text class="ct in" x="523" y="233.5" text-anchor="middle">Excel automation ✓</text>' +
    '<rect class="win" x="398" y="250" width="44" height="20" rx="10"/><circle class="ln2" cx="410" cy="260" r="2.4"/><circle class="ln2" cx="420" cy="260" r="2.4"/><circle class="ln2" cx="430" cy="260" r="2.4"/>' +
    '<rect class="oks" x="398" y="276" width="96" height="16" rx="8"/><circle class="ok" cx="407" cy="284" r="3"/><text class="ct ok" x="414" y="287">Talk to an agent</text>' +
    '<rect class="win" x="396" y="302" width="178" height="26" rx="13"/><text class="tx" x="408" y="318.5" style="font-size:8px">Type a message…</text><circle class="ac" cx="560" cy="315" r="8"/><path d="M557 315h6m-2.5-3 3 3-3 3" style="stroke:var(--accent-ink);fill:none;stroke-width:1.4;stroke-linecap:round"/>' +
    close;

  /* ---------- Team chat & calling ---------- */
  function chatItem(y, avatarCls, nameW, prevW, active, badge) {
    return (
      (active ? '<rect class="bgf" x="82" y="' + (y - 4) + '" width="148" height="40" rx="8"/>' : "") +
      '<circle class="' + avatarCls + '" cx="102" cy="' + (y + 16) + '" r="12"/>' +
      '<rect class="ln2" x="122" y="' + (y + 7) + '" width="' + nameW + '" height="6" rx="3"/>' +
      '<rect class="ln" x="122" y="' + (y + 19) + '" width="' + prevW + '" height="5" rx="2.5"/>' +
      (badge ? '<circle class="ac" cx="216" cy="' + (y + 16) + '" r="7"/><text class="aci" x="216" y="' + (y + 19.5) + '" text-anchor="middle" style="font-size:8px">' + badge + "</text>" : '<rect class="ln" x="202" y="' + (y + 8) + '" width="18" height="4" rx="2"/>')
    );
  }
  var chat = open + chrome("Team chat — office network") +
    '<rect class="bgf" x="300" y="37" width="190" height="15" rx="7.5"/><text class="tx" x="312" y="47.5" style="font-size:7.5px">Search people, chats, messages</text>' +
    '<circle class="vis" cx="580" cy="44.5" r="7"/><circle class="ok" cx="585" cy="49" r="3"/>' +
    '<rect class="s2" x="37" y="59" width="38" height="300"/><rect class="ln" x="75" y="59" width="1" height="300"/>' +
    '<rect class="vis" x="45" y="72" width="22" height="22" rx="6"/><path d="M50 79h12v7h-6l-3 3v-3h-3z" style="fill:none;stroke:var(--violet);stroke-width:1.4;stroke-linejoin:round"/>' +
    '<rect class="ln2" x="49" y="110" width="14" height="14" rx="4"/><rect class="ln2" x="49" y="140" width="14" height="14" rx="4"/><rect class="ln2" x="49" y="170" width="14" height="14" rx="4"/><rect class="ln2" x="49" y="200" width="14" height="14" rx="4"/>' +
    '<text class="tt" x="88" y="80" style="font-size:11px">Chats</text>' +
    '<text class="tx" x="88" y="98" style="font-size:7px">PINNED</text>' +
    chatItem(104, "vis", 64, 92, true, "") + chatItem(148, "acs", 54, 80, false, "3") +
    '<text class="tx" x="88" y="200" style="font-size:7px">RECENT</text>' +
    chatItem(206, "ins", 70, 96, false, "") + chatItem(250, "oks", 48, 74, false, "") + chatItem(294, "acs", 60, 86, false, "") +
    '<rect class="ln" x="236" y="59" width="1" height="300"/>' +
    '<circle class="vis" cx="260" cy="80" r="11"/><text class="tt" x="278" y="78" style="font-size:11px">Project team</text><text class="tx" x="278" y="89" style="font-size:7px">5 members · typing…</text>' +
    '<rect class="bd" x="536" y="70" width="22" height="20" rx="6"/><path class="sin" d="M542 76c0 5 3 8 8 8l2-2-2.5-2-1.5 1c-1.2-.6-2.4-1.8-3-3l1-1.5-2-2.5z" style="stroke-width:1.2"/>' +
    '<rect class="bd" x="564" y="70" width="26" height="20" rx="6"/><rect x="569" y="76" width="10" height="8" rx="2" style="fill:none;stroke:var(--info);stroke-width:1.2"/><path d="M579 79l5-3v8l-5-3" style="fill:none;stroke:var(--info);stroke-width:1.2;stroke-linejoin:round"/>' +
    '<rect class="ln" x="237" y="100" width="366" height="1"/>' +
    '<circle class="acs" cx="258" cy="124" r="9"/><rect class="s2" x="274" y="112" width="168" height="34" rx="10"/><rect class="bd" x="274" y="112" width="168" height="34" rx="10"/>' +
    '<text class="tx2" x="284" y="126" style="font-size:8.5px">Today’s output is ready for QC —</text><text class="tx2" x="284" y="138" style="font-size:8.5px">can someone pick it up?</text>' +
    '<rect class="win" x="424" y="140" width="28" height="14" rx="7"/><text class="tx" x="438" y="150" text-anchor="middle" style="font-size:7.5px">👍 3</text>' +
    '<rect class="vis" x="388" y="164" width="202" height="24" rx="10"/><text class="tx2" x="398" y="179.5" style="font-size:8.5px">On it. Sharing the tracker now.</text>' +
    '<path d="M570 181l2 2 4-4m-1 4 4-4" style="fill:none;stroke:var(--info);stroke-width:1.2;stroke-linecap:round"/>' +
    '<rect class="win" x="440" y="194" width="150" height="40" rx="10"/><rect class="oks" x="450" y="202" width="24" height="24" rx="6"/><text class="ct ok" x="462" y="217.5" text-anchor="middle">XLSX</text>' +
    '<text class="tx2" x="482" y="212" style="font-size:8.5px;font-weight:600">tracker.xlsx</text><text class="tx" x="482" y="224" style="font-size:7px">Delivered · Seen</text>' +
    '<circle class="ins" cx="258" cy="258" r="9"/><rect class="s2" x="274" y="246" width="120" height="24" rx="10"/><rect class="bd" x="274" y="246" width="120" height="24" rx="10"/><text class="tx2" x="284" y="261.5" style="font-size:8.5px">Joining the call 📞</text>' +
    '<rect class="bgf" x="248" y="296" width="344" height="28" rx="9"/><rect class="bd" x="248" y="296" width="344" height="28" rx="9"/><text class="tx" x="260" y="313.5" style="font-size:8px">Type a new message</text>' +
    '<path d="M572 304l10 6-10 6 2-6z" style="fill:var(--violet)"/>' +
    close;

  /* ---------- Offline AI video editor ---------- */
  var bars = "";
  for (var i = 0; i < 46; i++) {
    var h = 3 + Math.round(Math.abs(Math.sin(i * 1.7) * 9 + Math.cos(i * .6) * 4));
    bars += '<rect class="ac" x="' + (262 + i * 6.6).toFixed(1) + '" y="' + (267 - h / 2).toFixed(1) + '" width="3.2" height="' + h + '" rx="1.6" opacity=".85"/>';
  }
  function okRow(y, text) {
    return '<circle class="oks" cx="60" cy="' + y + '" r="6"/><path class="sok" d="M57 ' + y + 'l2 2 4-4" style="stroke-width:1.4"/><text class="tx2" x="72" y="' + (y + 3) + '" style="font-size:8.5px">' + text + "</text>";
  }
  var video = open + chrome("AI video editor — runs offline") +
    '<text class="tx" x="52" y="78" style="font-size:7.5px">EDITING INSTRUCTIONS</text>' +
    '<rect class="bgf" x="52" y="84" width="150" height="66" rx="8"/><rect class="bd" x="52" y="84" width="150" height="66" rx="8"/>' +
    '<text class="tx2" x="60" y="100" style="font-size:8.5px">Make a 30s promo with a</text><text class="tx2" x="60" y="112" style="font-size:8.5px">warm voice-over, upbeat</text><text class="tx2" x="60" y="124" style="font-size:8.5px">music, subtitles and a</text><text class="tx2" x="60" y="136" style="font-size:8.5px">vertical export.</text>' +
    '<text class="tx" x="52" y="170" style="font-size:7.5px">PROCESSING PIPELINE</text>' +
    okRow(184, "Scenes &amp; faces") + okRow(202, "Script from footage") + okRow(220, "Voice-over") +
    '<circle class="acs" cx="60" cy="238" r="6"/><circle class="ac" cx="60" cy="238" r="2.5"/><text class="tx2" x="72" y="241" style="font-size:8.5px;font-weight:600">Rendering 1080p</text>' +
    '<rect class="ln" x="52" y="250" width="150" height="5" rx="2.5"/><rect class="ac" x="52" y="250" width="104" height="5" rx="2.5"/>' +
    '<rect class="ln" x="214" y="59" width="1" height="300"/>' +
    '<defs><linearGradient id="vgrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6c5ce7" stop-opacity=".55"/><stop offset="1" stop-color="#fb923c" stop-opacity=".35"/></linearGradient></defs>' +
    '<rect x="230" y="72" width="216" height="148" rx="8" style="fill:#17181d"/><rect x="230" y="72" width="216" height="148" rx="8" style="fill:url(#vgrad)"/>' +
    '<circle cx="338" cy="138" r="18" style="fill:rgba(255,255,255,.18)"/><path d="M332 128l16 10-16 10z" style="fill:#fff"/>' +
    '<rect x="282" y="194" width="112" height="16" rx="4" style="fill:rgba(0,0,0,.55)"/><text x="338" y="205" text-anchor="middle" style="fill:#fff;font-family:var(--font-sans);font-size:8.5px">Auto-timed subtitles</text>' +
    '<text class="tx" x="456" y="80" style="font-size:7.5px">EDIT PLAN</text>' +
    '<rect class="vis" x="456" y="88" width="134" height="20" rx="6"/><text class="ct vi" x="464" y="101">Voice · warm · translated</text>' +
    '<rect class="acs" x="456" y="112" width="134" height="20" rx="6"/><text class="ct ac" x="464" y="125">Music · upbeat · ducked</text>' +
    '<rect class="ins" x="456" y="136" width="134" height="20" rx="6"/><text class="ct in" x="464" y="149">Subtitles · SRT</text>' +
    '<rect class="oks" x="456" y="160" width="134" height="20" rx="6"/><text class="ct ok" x="464" y="173">Zoom · face-centred</text>' +
    '<rect class="bd" x="456" y="188" width="134" height="32" rx="7"/><text class="tx" x="464" y="201" style="font-size:7px">EXPORT</text><text class="tx2" x="464" y="213" style="font-size:8.5px;font-weight:600">MP4 · 9:16 · 1080p</text>' +
    '<rect class="ln" x="215" y="232" width="388" height="1"/>' +
    '<text class="tx" x="226" y="252" style="font-size:7px">VIDEO</text>' +
    '<rect class="vis" x="262" y="243" width="70" height="14" rx="3"/><rect class="vis" x="335" y="243" width="96" height="14" rx="3"/><rect class="vis" x="434" y="243" width="58" height="14" rx="3"/><rect class="vis" x="495" y="243" width="90" height="14" rx="3"/>' +
    '<text class="tx" x="226" y="270" style="font-size:7px">VOICE</text>' + bars +
    '<text class="tx" x="226" y="292" style="font-size:7px">MUSIC</text>' +
    '<path class="sok" d="M262 288c20-8 30 8 50 0s30-8 50 0 30 8 50 0 30-8 50 0 30 8 50 0 20-6 23-3" style="stroke-width:1.6"/>' +
    '<text class="tx" x="226" y="314" style="font-size:7px">SUBS</text>' +
    '<rect class="ins" x="262" y="305" width="54" height="12" rx="3"/><rect class="ins" x="320" y="305" width="70" height="12" rx="3"/><rect class="ins" x="396" y="305" width="62" height="12" rx="3"/><rect class="ins" x="464" y="305" width="76" height="12" rx="3"/>' +
    '<rect class="ac" x="404" y="238" width="2" height="90"/><path class="ac" d="M400 236h10l-5 6z"/>' +
    close;

  return { digitizer: digitizer, cleaner: cleaner, snow: snow, menu: menu, chatbot: chatbot, chat: chat, video: video };
})();
