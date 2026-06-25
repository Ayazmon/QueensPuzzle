/* Queens Puzzle — interactive 5×5 demo.
   Boards are the app's machine-verified curated teaching levels 1–4
   (CuratedLevels.swift): each is uniquely solvable by pure logic.
   No dependencies. Click/tap = place or remove a queen; right-click or
   long-press = toggle an "X" note. A board is solved when all 5 queens
   are placed with zero rule conflicts. */
(function () {
  "use strict";

  // region id -> {fill, dark, name}; mirrors RegionPalette.swift
  var PALETTE = [
    { fill: "#d64f7f", dark: "#7c1d45", name: "pink" },
    { fill: "#10b981", dark: "#065f46", name: "green" },
    { fill: "#f59e0b", dark: "#78350f", name: "amber" },
    { fill: "#8b5cf6", dark: "#4c1d95", name: "violet" },
    { fill: "#0ea5e9", dark: "#075985", name: "sky" }
  ];

  // Curated levels 1–4 (region maps). 5 regions each, 5×5.
  var LEVELS = [
    [[3,0,1,1,1],[3,3,1,1,1],[3,2,2,4,1],[3,3,3,4,1],[3,3,4,4,1]],
    [[1,1,0,0,0],[1,1,0,0,4],[3,3,0,2,4],[4,3,3,4,4],[4,4,4,4,4]],
    [[0,0,0,0,0],[0,0,0,1,1],[0,0,2,4,4],[3,3,3,4,4],[3,3,4,4,4]],
    [[1,1,1,0,0],[1,1,1,0,0],[4,4,2,0,0],[4,4,2,4,3],[4,4,4,4,4]]
  ];

  var N = 5;
  var board = document.getElementById("demo-board");
  var statusEl = document.getElementById("demo-status");
  var winCta = document.getElementById("demo-win-cta");
  var resetBtn = document.getElementById("demo-reset");
  var againBtn = document.getElementById("demo-again");
  if (!board) return;

  var levelIndex = 0;
  var regions = LEVELS[levelIndex];
  // state: 0 empty, 1 queen, 2 marked (X note)
  var state = [];
  var cells = [];

  var QUEEN_SVG =
    '<svg class="queen" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M3 9l3.6 2.6L12 4.8l5.4 6.8L21 9l-1.8 9.6H4.8L3 9z"/>' +
    '<rect x="4.6" y="19.2" width="14.8" height="2.4" rx="1.2"/></svg>';
  var MARK_SVG =
    '<svg class="markx" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M5 5l14 14M19 5L5 19" stroke="rgba(255,255,255,.9)" stroke-width="3" ' +
    'stroke-linecap="round" fill="none"/></svg>';

  function adjacent(r1, c1, r2, c2) {
    return Math.abs(r1 - r2) <= 1 && Math.abs(c1 - c2) <= 1 && !(r1 === r2 && c1 === c2);
  }

  // Returns a Set of "r,c" keys that are in conflict, and the queen count.
  function evaluate() {
    var queens = [];
    for (var r = 0; r < N; r++)
      for (var c = 0; c < N; c++)
        if (state[r][c] === 1) queens.push([r, c]);
    var conflicts = {};
    for (var i = 0; i < queens.length; i++) {
      for (var j = i + 1; j < queens.length; j++) {
        var a = queens[i], b = queens[j];
        var sameRow = a[0] === b[0];
        var sameCol = a[1] === b[1];
        var sameRegion = regions[a[0]][a[1]] === regions[b[0]][b[1]];
        if (sameRow || sameCol || sameRegion || adjacent(a[0], a[1], b[0], b[1])) {
          conflicts[a[0] + "," + a[1]] = true;
          conflicts[b[0] + "," + b[1]] = true;
        }
      }
    }
    return { queens: queens.length, conflicts: conflicts, conflictCount: Object.keys(conflicts).length };
  }

  function cellLabel(r, c) {
    var name = PALETTE[regions[r][c] % PALETTE.length].name;
    var s = state[r][c] === 1 ? "queen" : (state[r][c] === 2 ? "marked" : "empty");
    return "Row " + (r + 1) + ", column " + (c + 1) + ", " + name + " region, " + s;
  }

  function render() {
    var ev = evaluate();
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        var btn = cells[r][c];
        var v = state[r][c];
        btn.innerHTML = v === 1 ? QUEEN_SVG : (v === 2 ? MARK_SVG : "");
        var bad = !!ev.conflicts[r + "," + c];
        btn.classList.toggle("conflict", bad);
        btn.setAttribute("aria-label", cellLabel(r, c));
      }
    }
    updateStatus(ev);
  }

  function updateStatus(ev) {
    var solved = ev.queens === N && ev.conflictCount === 0;
    if (solved) {
      statusEl.textContent = "Solved! 👑 You crowned every region.";
      statusEl.classList.add("win");
      winCta.classList.add("show");
    } else {
      statusEl.classList.remove("win");
      winCta.classList.remove("show");
      if (ev.conflictCount > 0) {
        statusEl.textContent = "Some queens break a rule (highlighted in red). Keep adjusting.";
      } else if (ev.queens === 0) {
        statusEl.textContent = "Place one queen in each color — one per row and column, none touching.";
      } else {
        statusEl.textContent = ev.queens + " of " + N + " queens placed.";
      }
    }
  }

  function toggleQueen(r, c) {
    state[r][c] = state[r][c] === 1 ? 0 : 1;
    render();
  }
  function toggleMark(r, c) {
    state[r][c] = state[r][c] === 2 ? 0 : 2;
    render();
  }

  function buildBoard() {
    board.style.gridTemplateColumns = "repeat(" + N + ", 1fr)";
    board.style.gridTemplateRows = "repeat(" + N + ", 1fr)";
    board.innerHTML = "";
    cells = [];
    state = [];
    for (var r = 0; r < N; r++) {
      cells[r] = [];
      state[r] = [];
      for (var c = 0; c < N; c++) {
        state[r][c] = 0;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "demo-cell";
        btn.setAttribute("role", "gridcell");
        btn.style.background = PALETTE[regions[r][c] % PALETTE.length].fill;
        btn.dataset.r = r;
        btn.dataset.c = c;
        bindCell(btn, r, c);
        cells[r][c] = btn;
        board.appendChild(btn);
      }
    }
    render();
  }

  function bindCell(btn, r, c) {
    var lpTimer = null, longPressed = false;

    btn.addEventListener("click", function () {
      if (longPressed) { longPressed = false; return; }
      toggleQueen(r, c);
    });
    btn.addEventListener("contextmenu", function (e) {
      e.preventDefault();
      toggleMark(r, c);
    });
    // touch long-press -> mark note
    btn.addEventListener("touchstart", function () {
      longPressed = false;
      lpTimer = setTimeout(function () { longPressed = true; toggleMark(r, c); }, 420);
    }, { passive: true });
    var clearLp = function () { if (lpTimer) { clearTimeout(lpTimer); lpTimer = null; } };
    btn.addEventListener("touchend", clearLp);
    btn.addEventListener("touchmove", clearLp);

    // keyboard: arrows move focus; Enter/Space handled natively as click
    btn.addEventListener("keydown", function (e) {
      var nr = r, nc = c;
      if (e.key === "ArrowUp") nr = (r + N - 1) % N;
      else if (e.key === "ArrowDown") nr = (r + 1) % N;
      else if (e.key === "ArrowLeft") nc = (c + N - 1) % N;
      else if (e.key === "ArrowRight") nc = (c + 1) % N;
      else return;
      e.preventDefault();
      cells[nr][nc].focus();
    });
  }

  function resetBoard() {
    for (var r = 0; r < N; r++)
      for (var c = 0; c < N; c++)
        state[r][c] = 0;
    render();
  }

  function nextLevel() {
    levelIndex = (levelIndex + 1) % LEVELS.length;
    regions = LEVELS[levelIndex];
    buildBoard();
  }

  if (resetBtn) resetBtn.addEventListener("click", resetBoard);
  if (againBtn) againBtn.addEventListener("click", nextLevel);

  buildBoard();
})();
