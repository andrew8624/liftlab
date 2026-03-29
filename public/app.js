(function () {
  const STORAGE_KEY = "liftLadder_v1";

  // ── Seed data (read-only, used only for first-run seeding) ────────────────

  const SEED_PROGRAMS = [
    {
      day: 1, label: "Push",
      focus: "Push day. Pick your exercises from 10 options and log your ladders.",
      exercisePool: [
        { id: "push_bench_barbell", name: "Barbell bench press", ladder: [5, 5, 5], hint: "Main strength lift." },
        { id: "push_incline_db", name: "Incline dumbbell press", ladder: [8, 8, 6], hint: "Control the eccentric." },
        { id: "push_ohp", name: "Overhead press", ladder: [8, 8, 6], hint: "Keep ribs down." },
        { id: "push_db_shoulder", name: "Seated dumbbell shoulder press", ladder: [10, 8, 8], hint: "Neutral grip if shoulders are cranky." },
        { id: "push_weighted_dip", name: "Dips (assisted/weighted)", ladder: [8, 8, 6], hint: "Stop short of shoulder pinch." },
        { id: "push_cable_fly", name: "Cable fly", ladder: [12, 12, 10], hint: "Soft elbows; squeeze chest." },
        { id: "push_lateral_raise", name: "Lateral raise", ladder: [15, 12, 12], hint: "Slow and strict." },
        { id: "push_tricep_pushdown", name: "Tricep pushdown", ladder: [12, 12, 10], hint: "Full lockout and return." },
        { id: "push_skullcrusher", name: "Skull crusher", ladder: [10, 10, 8], hint: "Elbows stable." },
        { id: "push_pushup", name: "Push-up variation", ladder: [15, 12, 10], hint: "Add weight/elevation as needed." },
      ],
    },
    {
      day: 2, label: "Pull",
      focus: "Pull day. Pick your exercises from 10 options and track load/reps.",
      exercisePool: [
        { id: "pull_barbell_row", name: "Barbell row", ladder: [8, 8, 6], hint: "Pull toward lower ribs." },
        { id: "pull_chest_row", name: "Chest-supported row", ladder: [10, 10, 8], hint: "No momentum." },
        { id: "pull_lat_pulldown", name: "Lat pulldown", ladder: [10, 8, 8], hint: "Drive elbows down." },
        { id: "pull_assisted_chin", name: "Assisted chin-up", ladder: [8, 8, 6], hint: "Full hang if shoulder allows." },
        { id: "pull_single_db_row", name: "Single-arm dumbbell row", ladder: [10, 10, 8], hint: "Pause at top." },
        { id: "pull_face_pull", name: "Face pull", ladder: [15, 15, 12], hint: "External rotation finish." },
        { id: "pull_rear_delt_fly", name: "Rear-delt fly", ladder: [15, 12, 12], hint: "Light and controlled." },
        { id: "pull_barbell_curl", name: "Barbell curl", ladder: [12, 10, 10], hint: "No torso swing." },
        { id: "pull_hammer_curl", name: "Hammer curl", ladder: [12, 10, 10], hint: "Neutral grip." },
        { id: "pull_shrug", name: "Dumbbell shrug", ladder: [12, 12, 10], hint: "Pause at top." },
      ],
    },
    {
      day: 3, label: "Legs",
      focus: "Leg day. Pick your exercises from 10 options with one squat and one hinge preferred.",
      exercisePool: [
        { id: "legs_back_squat", name: "Back squat", ladder: [5, 5, 5], hint: "Depth you can control." },
        { id: "legs_front_squat", name: "Front squat", ladder: [6, 6, 5], hint: "Elbows high." },
        { id: "legs_goblet_squat", name: "Goblet squat", ladder: [12, 10, 10], hint: "Great if equipment is light." },
        { id: "legs_rdl", name: "Romanian deadlift", ladder: [8, 8, 6], hint: "Stretch hamstrings, flat back." },
        { id: "legs_leg_press", name: "Leg press", ladder: [12, 10, 10], hint: "Full range, no bounce." },
        { id: "legs_split_squat", name: "Bulgarian split squat", ladder: [10, 10, 8], hint: "Each leg." },
        { id: "legs_lunge", name: "Walking lunge", ladder: [12, 12, 10], hint: "Long stride for glutes." },
        { id: "legs_ham_curl", name: "Hamstring curl", ladder: [12, 12, 10], hint: "Control the lowering." },
        { id: "legs_leg_ext", name: "Leg extension", ladder: [15, 12, 12], hint: "Squeeze at top." },
        { id: "legs_calf_raise", name: "Calf raise", ladder: [15, 15, 12], hint: "Pause in stretch." },
      ],
    },
    {
      day: 4, label: "Upper",
      focus: "Upper mix day. Pick your exercises from 10 options to balance push and pull.",
      exercisePool: [
        { id: "upper_incline_barbell", name: "Incline barbell press", ladder: [8, 8, 6], hint: "30-45 degree bench." },
        { id: "upper_flat_db_press", name: "Flat dumbbell press", ladder: [10, 8, 8], hint: "Controlled arc." },
        { id: "upper_cable_row", name: "Cable row", ladder: [10, 10, 8], hint: "Pause at belly." },
        { id: "upper_pullup", name: "Pull-up or band-assisted pull-up", ladder: [6, 6, 5], hint: "Smooth reps." },
        { id: "upper_onearm_row", name: "One-arm row", ladder: [10, 10, 8], hint: "Drive elbow back." },
        { id: "upper_machine_press", name: "Machine chest press", ladder: [12, 10, 10], hint: "Use full ROM." },
        { id: "upper_lateral_raise", name: "Lateral raise", ladder: [15, 12, 12], hint: "Do not shrug." },
        { id: "upper_face_pull", name: "Face pull", ladder: [15, 15, 12], hint: "Upper back and rear delt." },
        { id: "upper_tricep_ext", name: "Overhead tricep extension", ladder: [12, 10, 10], hint: "Stretch long head." },
        { id: "upper_curl", name: "Dumbbell curl", ladder: [12, 10, 10], hint: "Supinate as you curl." },
      ],
    },
    {
      day: 5, label: "Full body",
      focus: "Full-body finish. Pick your exercises from 10 options with one heavy compound.",
      exercisePool: [
        { id: "full_trap_deadlift", name: "Trap-bar deadlift", ladder: [3, 3, 3], hint: "Heavy and crisp." },
        { id: "full_conventional_deadlift", name: "Conventional deadlift", ladder: [3, 3, 3], hint: "Choose one deadlift style." },
        { id: "full_goblet_squat", name: "Goblet squat", ladder: [12, 10, 10], hint: "Bracing practice." },
        { id: "full_db_bench", name: "Dumbbell bench press", ladder: [10, 8, 8], hint: "Strong lockout." },
        { id: "full_seal_row", name: "Chest-supported row", ladder: [10, 10, 8], hint: "No hip swing." },
        { id: "full_lunge", name: "Walking lunge", ladder: [12, 12, 10], hint: "Count per side." },
        { id: "full_kb_swing", name: "Kettlebell swing", ladder: [15, 15, 12], hint: "Hinge power." },
        { id: "full_farmer_carry", name: "Farmer carry", ladder: [40, 40, 30], hint: "Meters or seconds." },
        { id: "full_pushup", name: "Push-up variation", ladder: [15, 12, 10], hint: "Quality reps." },
        { id: "full_lat_pulldown", name: "Lat pulldown", ladder: [10, 8, 8], hint: "Shoulders down and back." },
      ],
    },
  ];

  const SEED_WARMUP_STEPS = [
    "4-6 min easy cardio (bike, row, brisk walk, or jump rope light)",
    "Dynamic prep: arm circles, leg swings, hip circles",
    "2-4 ramp-up sets for your first main lift (empty bar to working weight)",
    "Quick mobility: thoracic open-book, 90/90 hips, or band pull-aparts",
  ];

  const ALL_SEED_EXERCISES = SEED_PROGRAMS.flatMap((d) => d.exercisePool);

  const EXERCISE_CATEGORIES = ["Push", "Pull", "Legs", "Upper", "Full Body", "Conditioning", "Mobility", "Accessory"];

  // ── Seed helpers ──────────────────────────────────────────────────────────

  function _seedBuiltinExercises() {
    return SEED_PROGRAMS.flatMap((day) =>
      day.exercisePool.map((ex) => ({
        id: "lib_builtin_" + ex.id,
        name: ex.name,
        category: day.label,
        notes: ex.hint,
      }))
    );
  }

  function _seedBuiltinPrograms() {
    return SEED_PROGRAMS.map((day) => ({
      id: "prog_builtin_" + day.label.toLowerCase().replace(/\s+/g, "_"),
      name: day.label,
      exercises: day.exercisePool.map((ex) => ({
        exerciseId: "lib_builtin_" + ex.id,
        defaultSets: ex.ladder.length,
        defaultReps: ex.ladder[0],
      })),
      warmup: { enabled: true, durationSec: 300, steps: [...SEED_WARMUP_STEPS] },
      cooldown: { enabled: true, durationSec: 300 },
      isBuiltin: true,
    }));
  }

  // ── State ──────────────────────────────────────────────────────────────────

  function loadState() {
    const empty = {
      sessions: [],
      customExercises: _seedBuiltinExercises(),
      customPrograms: _seedBuiltinPrograms(),
      mainSelectionsByProgram: {},
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return empty;
      const data = JSON.parse(raw);
      if (!Array.isArray(data.sessions)) data.sessions = [];
      if (!Array.isArray(data.customExercises)) data.customExercises = [];
      if (!Array.isArray(data.customPrograms)) data.customPrograms = [];
      if (!data.mainSelectionsByProgram || typeof data.mainSelectionsByProgram !== "object") data.mainSelectionsByProgram = {};
      // Seed exercises if empty
      if (!data.customExercises.length) {
        data.customExercises = _seedBuiltinExercises();
      }
      // Seed builtin programs (idempotent)
      const builtinIds = new Set(_seedBuiltinPrograms().map((p) => p.id));
      const hasBuiltins = data.customPrograms.some((p) => builtinIds.has(p.id));
      if (!hasBuiltins) {
        data.customPrograms = [..._seedBuiltinPrograms(), ...data.customPrograms];
      }
      return data;
    } catch {
      return empty;
    }
  }

  function saveState(next) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  // ── Utilities ──────────────────────────────────────────────────────────────

  function ymd(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function parseYmd(s) {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function fmtTimer(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  // ── Module-level state ────────────────────────────────────────────────────

  let state = loadState();
  let chartInstance = null;
  let stretchRemainSec = 300;
  let stretchTimerId = null;
  let warmupRemainSec = 300;
  let warmupTimerId = null;
  let editingExerciseId = null;
  let viewingProgramId = null;
  let editingProgramId = null;
  let libraryActiveTab = "exercises";

  // ── Program helpers ───────────────────────────────────────────────────────

  function currentSelection() {
    if (viewingProgramId) {
      const prog = (state.customPrograms || []).find((p) => p.id === viewingProgramId);
      if (prog) return prog;
    }
    return (state.customPrograms || [])[0] || null;
  }

  function resolveExercise(id) {
    const ex = state.customExercises.find((e) => e.id === id);
    return ex ? { id: ex.id, name: ex.name, notes: ex.notes || "" } : { id, name: id, notes: "" };
  }

  function getMainSelectionForProgram(programId) {
    const key = String(programId);
    const prog = (state.customPrograms || []).find((p) => p.id === programId);
    if (!prog) return [];
    const raw = state.mainSelectionsByProgram[key];
    let ids = Array.isArray(raw) ? raw.filter((id) => prog.exercises.some((pe) => pe.exerciseId === id)) : [];
    if (!ids.length) {
      ids = prog.exercises.map((pe) => pe.exerciseId);
      state.mainSelectionsByProgram[key] = ids;
      saveState(state);
    }
    return ids;
  }

  function setMainSelectionForProgram(programId, ids) {
    state.mainSelectionsByProgram[String(programId)] = ids;
    saveState(state);
  }

  function orderedSelectedMainProgram(programId) {
    const selected = new Set(getMainSelectionForProgram(programId));
    const prog = (state.customPrograms || []).find((p) => p.id === programId);
    if (!prog) return [];
    return prog.exercises.filter((pe) => selected.has(pe.exerciseId));
  }

  function toggleMainExerciseProgram(programId, exerciseId, checked) {
    let ids = getMainSelectionForProgram(programId);
    if (checked && !ids.includes(exerciseId)) ids.push(exerciseId);
    if (!checked) ids = ids.filter((id) => id !== exerciseId);
    setMainSelectionForProgram(programId, ids);
    renderSessionForm();
  }

  function createCustomExerciseKey(name, tag) {
    return `custom::${tag.toLowerCase()}::${name.trim().toLowerCase()}`;
  }

  function getProgressExerciseCatalog() {
    // Build from customExercises (includes all seeded builtins)
    const base = [];
    const seen = new Set();
    for (const ex of state.customExercises) {
      if (seen.has(ex.id)) continue;
      seen.add(ex.id);
      base.push({ id: ex.id, name: `${ex.name} (${ex.category})`, isCustom: false });
    }
    // Also include legacy ALL_SEED_EXERCISES IDs for backward compat with old sessions
    for (const ex of ALL_SEED_EXERCISES) {
      if (seen.has(ex.id)) continue;
      seen.add(ex.id);
      base.push({ id: ex.id, name: ex.name, isCustom: false });
    }
    // Discover from session history (additional exercises from old data)
    for (const s of state.sessions) {
      for (const ex of s.additionalExercises || []) {
        const key = createCustomExerciseKey(ex.name, ex.tag || "Other");
        if (seen.has(key)) continue;
        seen.add(key);
        base.push({ id: key, name: `${ex.name} (${ex.tag || "Other"})`, isCustom: true });
      }
    }
    return base;
  }

  function lastWeightsForExercise(exerciseId) {
    const sorted = [...state.sessions].sort((a, b) => b.date.localeCompare(a.date));
    for (const s of sorted) {
      const ex = s.exercises?.find((e) => e.exerciseId === exerciseId);
      if (ex && ex.sets?.length) return ex.sets.map((st) => st.weight);
    }
    return null;
  }

  // ── Stretch timer ─────────────────────────────────────────────────────────

  function clearStretchTimer() {
    if (stretchTimerId) { clearInterval(stretchTimerId); stretchTimerId = null; }
  }

  function syncStretchDisplay() {
    const el = document.getElementById("stretch-time-display");
    if (el) el.textContent = fmtTimer(stretchRemainSec);
  }

  function bindStretchTimerControls() {
    clearStretchTimer();
    syncStretchDisplay();
    const start = document.getElementById("stretch-start");
    const pause = document.getElementById("stretch-pause");
    const reset = document.getElementById("stretch-reset");
    if (!start || !pause || !reset) return;
    const initSec = stretchRemainSec;
    start.onclick = () => {
      if (stretchTimerId) return;
      stretchTimerId = setInterval(() => {
        stretchRemainSec -= 1;
        syncStretchDisplay();
        if (stretchRemainSec <= 0) { clearStretchTimer(); stretchRemainSec = 0; syncStretchDisplay(); toast("Cool-down timer done."); }
      }, 1000);
    };
    pause.onclick = () => clearStretchTimer();
    reset.onclick = () => { clearStretchTimer(); stretchRemainSec = initSec; syncStretchDisplay(); };
  }

  // ── Warm-up timer ─────────────────────────────────────────────────────────

  function clearWarmupTimer() {
    if (warmupTimerId) { clearInterval(warmupTimerId); warmupTimerId = null; }
  }

  function syncWarmupDisplay() {
    const el = document.getElementById("warmup-time-display");
    if (el) el.textContent = fmtTimer(warmupRemainSec);
  }

  function bindWarmupTimerControls() {
    clearWarmupTimer();
    syncWarmupDisplay();
    const start = document.getElementById("warmup-start");
    const pause = document.getElementById("warmup-pause");
    const reset = document.getElementById("warmup-reset");
    if (!start || !pause || !reset) return;
    const initSec = warmupRemainSec;
    start.onclick = () => {
      if (warmupTimerId) return;
      warmupTimerId = setInterval(() => {
        warmupRemainSec -= 1;
        syncWarmupDisplay();
        if (warmupRemainSec <= 0) { clearWarmupTimer(); warmupRemainSec = 0; syncWarmupDisplay(); toast("Warm-up done! Start your main lifts."); }
      }, 1000);
    };
    pause.onclick = () => clearWarmupTimer();
    reset.onclick = () => { clearWarmupTimer(); warmupRemainSec = initSec; syncWarmupDisplay(); };
  }

  // ── Exercise library ──────────────────────────────────────────────────────

  function renderExercisesView() {
    renderBuiltinExercisesList();
    renderProgramsView();
    switchLibTab(libraryActiveTab);

    const list = document.getElementById("exercises-list");
    if (!list) return;
    const exercises = state.customExercises;

    if (!exercises.length) {
      list.innerHTML = `
        <div class="lib-empty">
          <div class="lib-empty-icon">🏋️</div>
          <p>No custom exercises yet.</p>
          <p class="small">Tap <strong>+ New exercise</strong> to add one.</p>
        </div>`;
      return;
    }

    list.innerHTML = "";
    exercises.forEach((ex) => {
      const item = document.createElement("div");
      item.className = "exercise-lib-item";
      item.innerHTML = `
        <div class="exercise-lib-info">
          <div class="exercise-lib-name">${ex.name}</div>
          <div class="exercise-lib-meta">
            <span class="category-badge">${ex.category}</span>
            ${ex.notes ? `<span style="margin-left:0.5rem;font-size:0.78rem">${ex.notes}</span>` : ""}
          </div>
        </div>
        <div class="exercise-lib-actions">
          <button type="button" class="btn btn-ghost btn-small lib-edit" data-id="${ex.id}">Edit</button>
          <button type="button" class="btn btn-danger btn-small lib-delete" data-id="${ex.id}">Delete</button>
        </div>`;
      list.appendChild(item);
    });

    list.querySelectorAll(".lib-edit").forEach((btn) => {
      btn.addEventListener("click", () => openExerciseEditor(btn.dataset.id));
    });
    list.querySelectorAll(".lib-delete").forEach((btn) => {
      btn.addEventListener("click", () => deleteLibraryExercise(btn.dataset.id));
    });
  }

  function openExerciseEditor(id) {
    editingExerciseId = id || null;
    const wrap = document.getElementById("exercise-editor-wrap");
    const titleEl = document.getElementById("exercise-editor-title");
    const nameEl = document.getElementById("lib-name");
    const catEl = document.getElementById("lib-category");
    const notesEl = document.getElementById("lib-notes");

    if (id) {
      const ex = state.customExercises.find((e) => e.id === id);
      if (!ex) return;
      titleEl.textContent = "Edit exercise";
      nameEl.value = ex.name;
      catEl.value = ex.category;
      notesEl.value = ex.notes || "";
    } else {
      titleEl.textContent = "New exercise";
      nameEl.value = "";
      catEl.value = "Push";
      notesEl.value = "";
    }
    wrap.hidden = false;
    nameEl.focus();
  }

  function closeExerciseEditor() {
    document.getElementById("exercise-editor-wrap").hidden = true;
    editingExerciseId = null;
  }

  function saveLibraryExercise() {
    const name = document.getElementById("lib-name").value.trim();
    const category = document.getElementById("lib-category").value;
    const notes = document.getElementById("lib-notes").value.trim();
    if (!name) { toast("Enter an exercise name."); document.getElementById("lib-name").focus(); return; }

    if (editingExerciseId) {
      const ex = state.customExercises.find((e) => e.id === editingExerciseId);
      if (ex) { ex.name = name; ex.category = category; ex.notes = notes; }
    } else {
      state.customExercises.push({
        id: "lib_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
        name, category, notes,
      });
    }
    saveState(state);
    closeExerciseEditor();
    renderExercisesView();
    toast(editingExerciseId ? "Exercise updated." : "Exercise saved to library.");
    editingExerciseId = null;
  }

  function deleteLibraryExercise(id) {
    state.customExercises = state.customExercises.filter((e) => e.id !== id);
    saveState(state);
    renderExercisesView();
    toast("Exercise removed.");
  }

  // ── Library tab (Programs) ────────────────────────────────────────────────

  function switchLibTab(tab) {
    libraryActiveTab = tab;
    const panelEx = document.getElementById("lib-panel-exercises");
    const panelProg = document.getElementById("lib-panel-programs");
    const btnEx = document.getElementById("lib-tab-exercises");
    const btnProg = document.getElementById("lib-tab-programs");
    if (!panelEx || !panelProg) return;
    panelEx.hidden = tab !== "exercises";
    panelProg.hidden = tab !== "programs";
    btnEx && btnEx.classList.toggle("active", tab === "exercises");
    btnProg && btnProg.classList.toggle("active", tab === "programs");
  }

  function renderBuiltinExercisesList() {
    const host = document.getElementById("builtin-exercises-list");
    if (!host) return;
    host.innerHTML = "";
    ALL_SEED_EXERCISES.forEach((ex) => {
      const item = document.createElement("div");
      item.className = "exercise-lib-item";
      item.innerHTML = `
        <div class="exercise-lib-info">
          <div class="exercise-lib-name">${ex.name}</div>
          <div class="exercise-lib-meta">
            <span class="ladder-badge">Ladder: ${ex.ladder.join(" → ")}</span>
            <span style="margin-left:0.5rem;font-size:0.78rem;color:var(--muted)">${ex.hint}</span>
          </div>
        </div>`;
      host.appendChild(item);
    });
  }

  function renderProgramsView() {
    const host = document.getElementById("programs-list");
    if (!host) return;
    const programs = state.customPrograms || [];

    if (!programs.length) {
      host.innerHTML = `
        <div class="lib-empty">
          <div class="lib-empty-icon">📋</div>
          <p>No programs yet.</p>
          <p class="small">Tap <strong>+ New program</strong> to create one.</p>
        </div>`;
      return;
    }

    host.innerHTML = "";
    programs.forEach((prog) => {
      const item = document.createElement("div");
      item.className = "exercise-lib-item";
      const exCount = prog.exercises.length;
      const badges = [];
      if (prog.warmup?.enabled) badges.push("warm-up");
      if (prog.cooldown?.enabled) badges.push("cool-down");
      const badgeStr = badges.length ? ` · ${badges.join(" · ")}` : "";
      const builtinTag = prog.isBuiltin ? '<span class="category-badge" style="margin-left:0.5rem">Built-in</span>' : "";
      item.innerHTML = `
        <div class="exercise-lib-info">
          <div class="exercise-lib-name">${prog.name}${builtinTag}</div>
          <div class="exercise-lib-meta">${exCount} exercise${exCount !== 1 ? "s" : ""}${badgeStr}</div>
        </div>
        <div class="exercise-lib-actions">
          <button type="button" class="btn btn-ghost btn-small prog-edit" data-id="${prog.id}">Edit</button>
          ${prog.isBuiltin ? "" : `<button type="button" class="btn btn-danger btn-small prog-delete" data-id="${prog.id}">Delete</button>`}
        </div>`;
      host.appendChild(item);
    });

    host.querySelectorAll(".prog-edit").forEach((btn) => {
      btn.addEventListener("click", () => openProgramEditor(btn.dataset.id));
    });
    host.querySelectorAll(".prog-delete").forEach((btn) => {
      btn.addEventListener("click", () => deleteProgramById(btn.dataset.id));
    });
  }

  function openProgramEditor(id) {
    editingProgramId = id || null;
    const wrap = document.getElementById("program-editor-wrap");
    const titleEl = document.getElementById("program-editor-title");
    const nameEl = document.getElementById("prog-name");
    const pickList = document.getElementById("program-exercise-pick-list");
    if (!wrap || !titleEl || !nameEl || !pickList) return;

    const prog = id ? (state.customPrograms || []).find((p) => p.id === id) : null;

    titleEl.textContent = id ? "Edit program" : "New program";
    nameEl.value = prog ? prog.name : "";

    // Exercise pick list
    pickList.innerHTML = "";
    if (!state.customExercises.length) {
      pickList.innerHTML = `<p class="muted small" style="padding:0.5rem 0;">Add exercises in the Exercises tab first.</p>`;
    } else {
      state.customExercises.forEach((ex) => {
        const existing = prog ? prog.exercises.find((pe) => pe.exerciseId === ex.id) : null;
        const defaultSets = existing ? existing.defaultSets : 3;
        const defaultReps = existing ? existing.defaultReps : 10;
        const checked = existing ? "checked" : "";
        const row = document.createElement("div");
        row.className = "program-ex-pick-row";
        row.dataset.exId = ex.id;
        row.innerHTML = `
          <label class="main-option" style="border:none;padding:0;background:none;">
            <input type="checkbox" class="prog-ex-check" ${checked} />
            <span>${ex.name}</span>
          </label>
          <span style="font-size:0.72rem;color:var(--muted);white-space:nowrap;">Sets</span>
          <input class="input program-ex-input prog-sets-input" type="number" inputmode="numeric" min="1" max="20" value="${defaultSets}" placeholder="3" />
          <input class="input program-ex-input prog-reps-input" type="number" inputmode="numeric" min="1" max="100" value="${defaultReps}" placeholder="10" />`;
        pickList.appendChild(row);
      });
    }

    // Warmup options
    const warmupCheck = document.getElementById("prog-warmup-enabled");
    const warmupOpts = document.getElementById("prog-warmup-opts");
    const warmupDur = document.getElementById("prog-warmup-duration");
    const warmupSteps = document.getElementById("prog-warmup-steps");
    warmupCheck.checked = prog?.warmup?.enabled ?? false;
    warmupOpts.hidden = !warmupCheck.checked;
    warmupDur.value = prog?.warmup?.durationSec ?? 300;
    warmupSteps.value = (prog?.warmup?.steps || []).join("\n");
    warmupCheck.onchange = () => { warmupOpts.hidden = !warmupCheck.checked; };

    // Cooldown options
    const cooldownCheck = document.getElementById("prog-cooldown-enabled");
    const cooldownOpts = document.getElementById("prog-cooldown-opts");
    const cooldownDur = document.getElementById("prog-cooldown-duration");
    cooldownCheck.checked = prog?.cooldown?.enabled ?? false;
    cooldownOpts.hidden = !cooldownCheck.checked;
    cooldownDur.value = prog?.cooldown?.durationSec ?? 300;
    cooldownCheck.onchange = () => { cooldownOpts.hidden = !cooldownCheck.checked; };

    wrap.hidden = false;
    nameEl.focus();
  }

  function closeProgramEditor() {
    const wrap = document.getElementById("program-editor-wrap");
    if (wrap) wrap.hidden = true;
    editingProgramId = null;
  }

  function saveProgramEditor() {
    const nameEl = document.getElementById("prog-name");
    const name = nameEl ? nameEl.value.trim() : "";
    if (!name) { toast("Enter a program name."); nameEl && nameEl.focus(); return; }

    const rows = document.querySelectorAll("#program-exercise-pick-list .program-ex-pick-row");
    const exercises = [];
    rows.forEach((row) => {
      const check = row.querySelector(".prog-ex-check");
      if (!check || !check.checked) return;
      exercises.push({
        exerciseId: row.dataset.exId,
        defaultSets: parseInt(row.querySelector(".prog-sets-input")?.value || "3", 10) || 3,
        defaultReps: parseInt(row.querySelector(".prog-reps-input")?.value || "10", 10) || 10,
      });
    });
    if (!exercises.length) { toast("Select at least one exercise."); return; }

    const warmupEnabled = document.getElementById("prog-warmup-enabled").checked;
    const cooldownEnabled = document.getElementById("prog-cooldown-enabled").checked;

    const programData = {
      name,
      exercises,
      warmup: {
        enabled: warmupEnabled,
        durationSec: parseInt(document.getElementById("prog-warmup-duration").value, 10) || 300,
        steps: warmupEnabled
          ? document.getElementById("prog-warmup-steps").value.split("\n").map((s) => s.trim()).filter(Boolean)
          : [],
      },
      cooldown: {
        enabled: cooldownEnabled,
        durationSec: parseInt(document.getElementById("prog-cooldown-duration").value, 10) || 300,
      },
    };

    if (editingProgramId) {
      const prog = (state.customPrograms || []).find((p) => p.id === editingProgramId);
      if (prog) {
        prog.name = programData.name;
        prog.exercises = programData.exercises;
        prog.warmup = programData.warmup;
        prog.cooldown = programData.cooldown;
      }
    } else {
      state.customPrograms = state.customPrograms || [];
      state.customPrograms.push({
        id: "prog_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
        ...programData,
      });
    }

    saveState(state);
    closeProgramEditor();
    renderProgramsView();
    renderDayTypePicker();
    toast(editingProgramId ? "Program updated." : "Program saved.");
    editingProgramId = null;
  }

  function deleteProgramById(id) {
    const prog = (state.customPrograms || []).find((p) => p.id === id);
    if (prog && prog.isBuiltin) { toast("Cannot delete built-in programs."); return; }
    state.customPrograms = (state.customPrograms || []).filter((p) => p.id !== id);
    delete state.mainSelectionsByProgram[id];
    if (viewingProgramId === id) {
      viewingProgramId = state.customPrograms.length ? state.customPrograms[0].id : null;
    }
    saveState(state);
    renderProgramsView();
    renderDayTypePicker();
    toast("Program deleted.");
  }

  // ── Home view ──────────────────────────────────────────────────────────────

  function relativeDate(dateStr) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const d = parseYmd(dateStr);
    const diff = Math.round((today - d) / 86400000);
    if (diff === 0) return "today";
    if (diff === 1) return "yesterday";
    return `${diff}d ago`;
  }

  function renderRecentWorkoutsTable() {
    const host = document.getElementById("recent-workouts-table");
    if (!host) return;
    const sorted = [...state.sessions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

    if (!sorted.length) {
      host.innerHTML = '<p class="muted small" style="margin:0;text-align:center;padding:0.5rem 0;">No workouts logged yet.</p>';
      return;
    }

    const rows = sorted.map((s) => {
      const type = s.dayLabel || "Workout";
      const mainCount = (s.exercises || []).length;
      const extraCount = (s.additionalExercises || []).length;
      const vol = (s.exercises || []).reduce((acc, ex) => acc + ex.sets.reduce((a, st) => a + st.weight * st.reps, 0), 0)
                + (s.additionalExercises || []).reduce((acc, ex) => acc + (ex.weight || 0) * (ex.reps || 0), 0);
      const dateLabel = parseYmd(s.date).toLocaleDateString(undefined, { month: "short", day: "numeric" });
      return { dateLabel, rel: relativeDate(s.date), type, mainCount, extraCount, vol: Math.round(vol) };
    });

    host.innerHTML = `
      <table class="recent-table">
        <thead><tr><th>Date</th><th>Type</th><th>Sets</th><th>Volume</th></tr></thead>
        <tbody>
          ${rows.map((r) => `
            <tr>
              <td><span class="recent-date">${r.dateLabel}</span><span class="recent-rel">${r.rel}</span></td>
              <td><span class="recent-type-badge">${r.type}</span></td>
              <td class="recent-num">${r.mainCount + r.extraCount}</td>
              <td class="recent-num">${r.vol > 0 ? r.vol.toLocaleString() : "—"}</td>
            </tr>`).join("")}
        </tbody>
      </table>`;
  }

  function renderHome() {
    const now = new Date();
    document.getElementById("home-date").textContent = now.toLocaleDateString(undefined, {
      weekday: "long", month: "short", day: "numeric",
    });

    const sorted = [...state.sessions].sort((a, b) => b.date.localeCompare(a.date));
    const last = sorted[0];
    document.getElementById("home-title").textContent = "Ready to train?";
    document.getElementById("home-subtitle").textContent = last
      ? `Last: ${last.dayLabel || "workout"} · ${relativeDate(last.date)}`
      : "Log your first session to start tracking.";
    document.getElementById("go-today").textContent = "Start workout";

    const datesWithWorkout = new Set(state.sessions.map((s) => s.date));
    let streak = 0;
    let d = new Date();
    d.setHours(0, 0, 0, 0);
    if (!datesWithWorkout.has(ymd(d))) d.setDate(d.getDate() - 1);
    for (let i = 0; i < 120; i++) {
      if (datesWithWorkout.has(ymd(d))) { streak++; d.setDate(d.getDate() - 1); }
      else break;
    }
    document.getElementById("streak-current").textContent = String(streak);
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - 6);
    document.getElementById("week-count").textContent = String(state.sessions.filter((s) => s.date >= ymd(weekStart)).length);
    document.getElementById("total-sessions").textContent = String(state.sessions.length);

    const host = document.getElementById("calendar-heat");
    host.innerHTML = "";
    const start = new Date();
    start.setDate(start.getDate() - 20);
    for (let i = 0; i < 21; i++) {
      const cd = new Date(start);
      cd.setDate(start.getDate() + i);
      const key = ymd(cd);
      const cell = document.createElement("div");
      cell.className = "cal-cell";
      if (datesWithWorkout.has(key)) cell.classList.add("has-workout");
      if (key === ymd(new Date())) cell.classList.add("today");
      cell.textContent = String(cd.getDate());
      host.appendChild(cell);
    }

    renderRecentWorkoutsTable();
  }

  // ── Day type picker ───────────────────────────────────────────────────────

  function renderDayTypePicker() {
    const picker = document.getElementById("day-type-picker");
    if (!picker) return;
    picker.innerHTML = "";

    (state.customPrograms || []).forEach((prog) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isActive = viewingProgramId === prog.id;
      btn.className = "day-type-btn" + (isActive ? " active" : "");
      btn.textContent = prog.name;
      btn.addEventListener("click", () => {
        viewingProgramId = prog.id;
        renderDayTypePicker();
        renderSessionForm();
      });
      picker.appendChild(btn);
    });
  }

  // ── Session form ──────────────────────────────────────────────────────────

  function renderSessionForm() {
    clearStretchTimer();
    clearWarmupTimer();
    const prog = currentSelection();
    if (prog) renderSessionFormCustom(prog);
  }

  function renderSessionFormCustom(program) {
    document.getElementById("today-heading").textContent = program.name;
    const exCount = program.exercises.length;
    document.getElementById("today-focus").textContent = `${exCount} exercise${exCount !== 1 ? "s" : ""}`;

    const form = document.getElementById("session-form");
    form.innerHTML = "";

    let sectionNum = 1;

    // Section - Warm-up (if enabled)
    if (program.warmup?.enabled) {
      _appendWarmupSection(form, program.warmup, sectionNum);
      sectionNum++;
    }

    // Section - Main exercise picker
    const selectedIds = new Set(getMainSelectionForProgram(program.id));
    const secPick = document.createElement("div");
    secPick.className = "workout-section";
    secPick.innerHTML = `<p class="workout-section-title">${sectionNum} - Pick your exercises (${selectedIds.size} selected)</p>`;
    form.appendChild(secPick);
    sectionNum++;

    const pickCard = document.createElement("div");
    pickCard.className = "exercise-block";
    pickCard.innerHTML = `<h3>${program.name} (${program.exercises.length} exercises)</h3><p class="ladder-hint">Select which exercises to log today.</p>`;
    const picker = document.createElement("div");
    picker.className = "main-picker";
    program.exercises.forEach((pe) => {
      const ex = resolveExercise(pe.exerciseId);
      const lab = document.createElement("label");
      lab.className = "main-option";
      const on = selectedIds.has(pe.exerciseId);
      lab.innerHTML = `<input type="checkbox" data-main-pick="${pe.exerciseId}" ${on ? "checked" : ""} /><span>${ex.name}</span>`;
      lab.querySelector("input").addEventListener("change", (ev) => {
        toggleMainExerciseProgram(program.id, pe.exerciseId, ev.target.checked);
      });
      picker.appendChild(lab);
    });
    pickCard.appendChild(picker);
    form.appendChild(pickCard);

    // Section - Main workout log
    const secMain = document.createElement("div");
    secMain.className = "workout-section";
    secMain.innerHTML = `<p class="workout-section-title">${sectionNum} - Main workout log</p>`;
    form.appendChild(secMain);
    sectionNum++;

    orderedSelectedMainProgram(program.id).forEach((pe) => {
      const ex = resolveExercise(pe.exerciseId);
      const prevWeights = lastWeightsForExercise(pe.exerciseId);
      const block = document.createElement("div");
      block.className = "exercise-block";
      const hintText = ex.notes || `${pe.defaultSets} sets × ${pe.defaultReps} reps`;
      block.innerHTML = `<h3>${ex.name}</h3><p class="ladder-hint">${hintText}</p><div class="sets-grid" data-ex-id="${pe.exerciseId}"></div>`;
      const grid = block.querySelector(".sets-grid");
      for (let setIdx = 0; setIdx < pe.defaultSets; setIdx++) {
        const w = prevWeights && prevWeights[setIdx] != null ? prevWeights[setIdx] : "";
        const row = document.createElement("div");
        row.className = "set-row";
        row.innerHTML = `<span class="set-label">S${setIdx + 1}</span><input class="input weight-input" type="number" inputmode="decimal" step="0.5" min="0" placeholder="lb/kg" value="${w === "" ? "" : w}" /><input class="input reps-input" type="number" inputmode="numeric" step="1" min="0" placeholder="${pe.defaultReps}" />`;
        grid.appendChild(row);
      }
      form.appendChild(block);
    });

    // Section - Cool-down (if enabled)
    if (program.cooldown?.enabled) {
      _appendStretchSection(form, program.cooldown, sectionNum);
    }
  }

  function _appendWarmupSection(form, warmupConfig, sectionNum) {
    warmupRemainSec = warmupConfig.durationSec || 300;
    const steps = warmupConfig.steps || [];

    const secWarm = document.createElement("div");
    secWarm.className = "workout-section";
    secWarm.innerHTML = `<p class="workout-section-title">${sectionNum} - Warm-up (~${Math.round(warmupRemainSec / 60)} min)</p>`;
    form.appendChild(secWarm);

    const warmCard = document.createElement("div");
    warmCard.className = "exercise-block";
    warmCard.innerHTML = `
      <h3>Prep before lifting</h3>
      <p class="ladder-hint">Start the timer, then work through the checklist.</p>
      <div class="warmup-timer-wrap">
        <div id="warmup-time-display" class="warmup-timer" aria-live="polite">${fmtTimer(warmupRemainSec)}</div>
        <div class="timer-buttons">
          <button type="button" id="warmup-start" class="btn btn-ghost btn-small">Start</button>
          <button type="button" id="warmup-pause" class="btn btn-ghost btn-small">Pause</button>
          <button type="button" id="warmup-reset" class="btn btn-ghost btn-small">Reset</button>
        </div>
      </div>`;

    if (steps.length) {
      const warmList = document.createElement("ul");
      warmList.className = "warmup-list";
      steps.forEach((stepLabel, idx) => {
        const li = document.createElement("li");
        li.innerHTML = `<label class="check-row"><input type="checkbox" class="warmup-step" data-warm-id="wu_${idx}" /><span>${stepLabel}</span></label>`;
        warmList.appendChild(li);
      });
      warmCard.appendChild(warmList);
    }

    form.appendChild(warmCard);
    bindWarmupTimerControls();
  }

  function _appendStretchSection(form, cooldownConfig, sectionNum) {
    stretchRemainSec = cooldownConfig.durationSec || 300;

    const secStretch = document.createElement("div");
    secStretch.className = "workout-section";
    secStretch.innerHTML = `<p class="workout-section-title">${sectionNum} - Cool-down (~${Math.round(stretchRemainSec / 60)} min)</p>`;
    form.appendChild(secStretch);

    const stretchCard = document.createElement("div");
    stretchCard.className = "exercise-block stretch-block";
    stretchCard.innerHTML = `
      <h3>Cool-down stretch</h3>
      <p class="ladder-hint">Use the timer to lock in consistency.</p>
      <div class="stretch-timer-wrap">
        <div id="stretch-time-display" class="stretch-timer" aria-live="polite">${fmtTimer(stretchRemainSec)}</div>
        <div class="timer-buttons">
          <button type="button" id="stretch-start" class="btn btn-ghost btn-small">Start</button>
          <button type="button" id="stretch-pause" class="btn btn-ghost btn-small">Pause</button>
          <button type="button" id="stretch-reset" class="btn btn-ghost btn-small">Reset</button>
        </div>
      </div>
      <label class="check-row stretch-done-row"><input type="checkbox" id="stretch-done" /><span>I finished this stretch block</span></label>
    `;
    form.appendChild(stretchCard);
    bindStretchTimerControls();
  }

  function collectWarmupFromForm() {
    return [...document.querySelectorAll(".warmup-step:checked")].map((el) => el.getAttribute("data-warm-id"));
  }

  function collectMainLiftsFromForm() {
    const prog = currentSelection();
    if (!prog) return [];

    const selectedExercises = orderedSelectedMainProgram(prog.id).map((pe) => {
      const ex = resolveExercise(pe.exerciseId);
      return { id: pe.exerciseId, name: ex.name };
    });

    const exercises = [];
    for (const ex of selectedExercises) {
      const grid = document.querySelector(`.sets-grid[data-ex-id="${ex.id}"]`);
      if (!grid) continue;
      const rows = grid.querySelectorAll(".set-row");
      const sets = [];
      rows.forEach((row, i) => {
        const wIn = row.querySelector(".weight-input");
        const rIn = row.querySelector(".reps-input");
        const weight = wIn && wIn.value !== "" ? Number(wIn.value) : null;
        const reps = rIn && rIn.value !== "" ? Number(rIn.value) : null;
        if (weight != null || reps != null) {
          sets.push({ setIndex: i, targetReps: Number(rIn.placeholder) || 0, weight: weight ?? 0, reps: reps ?? 0 });
        }
      });
      if (sets.length) exercises.push({ exerciseId: ex.id, name: ex.name, sets });
    }
    return exercises;
  }

  function saveSessionSubmit(e) {
    e.preventDefault();
    const exercises = collectMainLiftsFromForm();
    const warmupStepIds = collectWarmupFromForm();
    const stretchCompleted = document.getElementById("stretch-done")?.checked === true;
    if (!exercises.length) {
      toast("Log at least one exercise entry.");
      return;
    }
    const prog = currentSelection();
    const session = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      date: ymd(new Date()),
      programDayIndex: null,
      dayLabel: prog ? prog.name : "Workout",
      customProgramId: viewingProgramId,
      exercises,
      additionalExercises: [],
      warmupStepIds,
      stretchCompleted,
    };
    state.sessions.push(session);
    saveState(state);
    toast("Session saved.");
    renderHistory();
    renderHome();
    refreshProgressIfVisible();
  }

  // ── History view ──────────────────────────────────────────────────────────

  function renderHistory() {
    const host = document.getElementById("history-list");
    const sorted = [...state.sessions].sort((a, b) => b.date.localeCompare(a.date));
    if (!sorted.length) {
      host.innerHTML = '<p class="muted pad-x">No sessions yet - complete a workout to build your log.</p>';
      return;
    }
    host.innerHTML = "";
    sorted.forEach((s) => {
      const item = document.createElement("article");
      item.className = "history-item";
      const dayLabel = s.dayLabel || "Workout";
      const main = s.exercises || [];
      const extrasLogged = s.additionalExercises || [];
      const volMain = main.reduce((acc, ex) => acc + ex.sets.reduce((a, st) => a + st.weight * st.reps, 0), 0);
      const volExtra = extrasLogged.reduce((acc, ex) => acc + (ex.weight || 0) * (ex.reps || 0), 0);
      const vol = volMain + volExtra;
      const warm = Array.isArray(s.warmupStepIds) ? s.warmupStepIds.length : 0;
      const extras = [];
      if (warm) extras.push(`warm-up ${warm} steps`);
      if (s.stretchCompleted) extras.push("stretch done");
      const extraStr = extras.length ? " · " + extras.join(" · ") : "";
      item.innerHTML = `<time datetime="${s.date}">${parseYmd(s.date).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" })}</time><div class="history-meta">${dayLabel} · ${main.length} exercise${main.length !== 1 ? "s" : ""} · ${Math.round(vol)} vol${extraStr}</div>`;
      host.appendChild(item);
    });
  }

  // ── Progress view ─────────────────────────────────────────────────────────

  function fillProgressExerciseSelect() {
    const sel = document.getElementById("progress-exercise");
    const catalog = getProgressExerciseCatalog();
    const cur = sel.value || (catalog.length ? catalog[0].id : "");
    sel.innerHTML = "";
    catalog.forEach((ex) => {
      const o = document.createElement("option");
      o.value = ex.id;
      o.textContent = ex.name;
      sel.appendChild(o);
    });
    if (catalog.length) sel.value = catalog.some((e) => e.id === cur) ? cur : catalog[0].id;
  }

  function sessionsForExercise(exerciseId) {
    const isCustom = exerciseId.startsWith("custom::");
    return state.sessions
      .filter((s) => {
        if (isCustom) {
          return (s.additionalExercises || []).some((e) => createCustomExerciseKey(e.name, e.tag || "Accessory") === exerciseId);
        }
        return s.exercises?.some((e) => e.exerciseId === exerciseId);
      })
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  function renderProgressChart() {
    const exerciseId = document.getElementById("progress-exercise").value;
    if (!exerciseId) return;
    const metric = document.querySelector('input[name="metric"]:checked').value;
    const sessions = sessionsForExercise(exerciseId);
    const exName = getProgressExerciseCatalog().find((e) => e.id === exerciseId)?.name || exerciseId;
    const isCustom = exerciseId.startsWith("custom::");
    const labels = [];
    const values = [];
    sessions.forEach((s) => {
      let v = 0;
      if (isCustom) {
        const matches = (s.additionalExercises || []).filter(
          (e) => createCustomExerciseKey(e.name, e.tag || "Accessory") === exerciseId,
        );
        if (!matches.length) return;
        v = metric === "weight"
          ? Math.max(...matches.map((m) => m.weight || 0), 0)
          : matches.reduce((acc, m) => acc + (m.weight || 0) * (m.reps || 0), 0);
      } else {
        const ex = s.exercises?.find((e) => e.exerciseId === exerciseId);
        if (!ex) return;
        const weights = ex.sets.map((st) => st.weight);
        v = metric === "weight"
          ? Math.max(...weights.filter((w) => w > 0), 0)
          : ex.sets.reduce((acc, st) => acc + st.weight * st.reps, 0);
      }
      labels.push(s.date.slice(5));
      values.push(v);
    });

    const hint = document.getElementById("progress-hint");
    hint.textContent = labels.length
      ? metric === "weight"
        ? `Peak weight per session for ${exName}.`
        : `Total weight × reps (volume) for ${exName} per session.`
      : "Log this lift in Workout to see a trend.";

    const ctx = document.getElementById("progress-chart");
    if (typeof Chart === "undefined") return;
    if (chartInstance) chartInstance.destroy();
    chartInstance = null;
    if (!labels.length) return;
    chartInstance = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [{ data: values, borderColor: "#00CFFF", backgroundColor: "rgba(0, 207, 255, 0.12)", fill: true, tension: 0.3, pointRadius: 4, pointBackgroundColor: "#00CFFF" }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: "rgba(255,255,255,0.06)" }, ticks: { color: "rgba(255,255,255,0.45)", maxRotation: 45 } },
          y: { grid: { color: "rgba(255,255,255,0.06)" }, ticks: { color: "rgba(255,255,255,0.45)" }, beginAtZero: true },
        },
      },
    });
  }

  function refreshProgressIfVisible() {
    if (document.getElementById("view-progress").classList.contains("active")) {
      fillProgressExerciseSelect();
      renderProgressChart();
    }
  }

  // ── Routing ───────────────────────────────────────────────────────────────

  function showView(name) {
    const wasToday = document.getElementById("view-today").classList.contains("active");
    if (wasToday && name !== "today") {
      clearStretchTimer();
      clearWarmupTimer();
    }
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    const viewEl = document.getElementById(`view-${name}`);
    if (viewEl) viewEl.classList.add("active");
    const tab = document.querySelector(`.tab[data-view="${name}"]`);
    if (tab) tab.classList.add("active");
    if (name === "home") renderHome();
    if (name === "today") {
      // Guard deleted program
      if (viewingProgramId) {
        const still = (state.customPrograms || []).find((p) => p.id === viewingProgramId);
        if (!still) viewingProgramId = null;
      }
      if (!viewingProgramId && state.customPrograms.length) {
        viewingProgramId = state.customPrograms[0].id;
      }
      renderDayTypePicker();
      renderSessionForm();
    }
    if (name === "history") renderHistory();
    if (name === "progress") {
      fillProgressExerciseSelect();
      renderProgressChart();
    }
    if (name === "exercises") {
      renderExercisesView();
    }
  }

  function onHashChange() {
    const h = (location.hash || "#home").slice(1).toLowerCase();
    const allowed = ["home", "today", "progress", "history", "exercises"];
    showView(allowed.includes(h) ? h : "home");
  }

  // ── Event bindings ────────────────────────────────────────────────────────

  document.getElementById("session-form").addEventListener("submit", saveSessionSubmit);
  document.getElementById("progress-exercise").addEventListener("change", renderProgressChart);
  document.querySelectorAll('input[name="metric"]').forEach((r) => r.addEventListener("change", renderProgressChart));
  window.addEventListener("hashchange", onHashChange);

  // Exercise library editor bindings
  document.getElementById("open-add-exercise").addEventListener("click", () => openExerciseEditor(null));
  document.getElementById("lib-save").addEventListener("click", saveLibraryExercise);
  document.getElementById("lib-cancel").addEventListener("click", closeExerciseEditor);

  // Library tab toggle bindings
  document.getElementById("lib-tab-exercises").addEventListener("click", () => switchLibTab("exercises"));
  document.getElementById("lib-tab-programs").addEventListener("click", () => switchLibTab("programs"));

  // Program editor bindings
  document.getElementById("open-add-program").addEventListener("click", () => openProgramEditor(null));
  document.getElementById("prog-save").addEventListener("click", saveProgramEditor);
  document.getElementById("prog-cancel").addEventListener("click", closeProgramEditor);

  if (!location.hash) location.hash = "#home";
  onHashChange();
})();
