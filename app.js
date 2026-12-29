/**
 * TSG Operations Checklist — Mobile-First App Logic (v1)
 */

const state = {
  lang: localStorage.getItem('tsg_lang') || 'hi', // Default Hinglish for frontline clarity
  outlet: 'ANDHERI',
  shift: 'OPENING',
  mode: 'CHECKLIST', // CHECKLIST | OWNER
  isOwnerUnlocked: sessionStorage.getItem('tsg_owner_unlocked') === '1',
  activeZoneId: null,
  showAllDays: false,
  scriptUrl: localStorage.getItem('tsg_script_url') || window.TSG_CONFIG.APPS_SCRIPT_URL || '',
  todayStr: getISTDateString(),
  remoteZones: {}, // { SHIFT__ZONE_ID: { staffName, timestamp, itemsDone, itemsProblem, proofPhotoUrl } }
  remoteProblems: [],
  staffList: [...window.TSG_CONFIG.DEFAULT_STAFF.ANDHERI],
  drafts: JSON.parse(localStorage.getItem('tsg_drafts_' + getISTDateString()) || '{}'),
  localSubmissions: JSON.parse(localStorage.getItem('tsg_subs_' + getISTDateString()) || '{}'),
  localProblems: JSON.parse(localStorage.getItem('tsg_probs_' + getISTDateString()) || '[]')
};

function getISTDateString() {
  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000;
  const ist = new Date(now.getTime() + (now.getTimezoneOffset() * 60000) + istOffset);
  return ist.toISOString().slice(0, 10);
}

function getISTDayOfWeek() {
  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000;
  const ist = new Date(now.getTime() + (now.getTimezoneOffset() * 60000) + istOffset);
  return ist.getDay(); // 0=Sun, 1=Mon...
}

function getISTDayNumber() {
  const parts = state.todayStr.split('-').map(Number);
  return Math.floor(Date.UTC(parts[0], parts[1] - 1, parts[2]) / 86400000);
}

function isTaskScheduledToday(task) {
  if (state.showAllDays) return true;
  if (!task.schedule || task.schedule === 'DAILY') return true;
  if (task.schedule === 'DAYS') {
    return (task.days || []).includes(getISTDayOfWeek());
  }
  if (task.schedule === 'ALTERNATE_DAYS') {
    return getISTDayNumber() % 2 === 0;
  }
  return true;
}

function t(obj, field) {
  if (!obj) return '';
  return state.lang === 'hi' ? (obj[field + 'Hi'] || obj[field + 'En'] || obj.hi || obj.en || '') : (obj[field + 'En'] || obj.en || '');
}

function init() {
  const d = new Date();
  const fmt = d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  document.getElementById('todayLabel').textContent = fmt + ' · Mumbai';

  const sel = document.getElementById('outletSelect');
  sel.innerHTML = window.TSG_CONFIG.OUTLETS.map(o =>
    `<option value="${o.id}" ${o.id === state.outlet ? 'selected' : ''}>${o.name}${o.active ? '' : ' (Coming Soon)'}</option>`
  ).join('');

  updateLangBtn();
  updateSyncPill();
  updateOwnerLockBtn();
  render();
  if (state.scriptUrl) fetchRemoteStatus();
}

function updateOwnerLockBtn() {
  const btn = document.getElementById('ownerLockBtn');
  if (!btn) return;
  btn.textContent = state.isOwnerUnlocked ? '🔓' : '🔒';
  btn.title = state.isOwnerUnlocked ? 'Owner Mode Active (Tap to Lock)' : 'Owner Login (PIN)';
}

function onOwnerLockClick() {
  if (state.isOwnerUnlocked) {
    state.isOwnerUnlocked = false;
    state.mode = 'CHECKLIST';
    state.showAllDays = false;
    sessionStorage.removeItem('tsg_owner_unlocked');
    updateOwnerLockBtn();
    render();
    showToast('🔒 Locked — Staff Mode');
  } else {
    document.getElementById('pinInput').value = '';
    document.getElementById('pinError').textContent = '';
    document.getElementById('pinModal').classList.add('open');
    setTimeout(() => document.getElementById('pinInput').focus(), 100);
  }
}

function closePinModal() {
  document.getElementById('pinModal').classList.remove('open');
}

function verifyOwnerPin() {
  const val = (document.getElementById('pinInput').value || '').trim();
  const expected = String(window.TSG_CONFIG.OWNER_PIN || '5500');
  if (val === expected) {
    state.isOwnerUnlocked = true;
    state.mode = 'OWNER';
    sessionStorage.setItem('tsg_owner_unlocked', '1');
    closePinModal();
    updateOwnerLockBtn();
    render();
    showToast('🔓 Owner Mode Unlocked');
  } else {
    document.getElementById('pinError').textContent = 'Wrong PIN — try again';
    document.getElementById('pinInput').value = '';
    document.getElementById('pinInput').focus();
  }
}

function updateLangBtn() {
  document.getElementById('langToggle').textContent = state.lang === 'hi' ? '🇮🇳 Hinglish' : '🇬🇧 English';
}

function toggleLang() {
  state.lang = state.lang === 'hi' ? 'en' : 'hi';
  localStorage.setItem('tsg_lang', state.lang);
  updateLangBtn();
  render();
}

function updateSyncPill() {
  const pill = document.getElementById('syncPill');
  if (state.scriptUrl) {
    pill.textContent = '🟢 Sheet Sync';
    pill.className = 'sync-pill live';
  } else {
    pill.textContent = '🟡 Local Demo';
    pill.className = 'sync-pill demo';
  }
}

function changeOutlet(val) {
  state.outlet = val;
  state.activeZoneId = null;
  render();
  if (state.scriptUrl) fetchRemoteStatus();
}

function getMergedZones() {
  return { ...state.localSubmissions, ...state.remoteZones };
}

function getMergedProblems() {
  return state.scriptUrl ? state.remoteProblems : state.localProblems;
}

async function fetchRemoteStatus() {
  if (!state.scriptUrl) return;
  try {
    const url = `${state.scriptUrl}?action=status&date=${encodeURIComponent(state.todayStr)}&outlet=${encodeURIComponent(state.outlet)}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data && data.ok) {
      state.remoteZones = data.zones || {};
      state.remoteProblems = data.problems || [];
      if (Array.isArray(data.staff) && data.staff.length) {
        state.staffList = data.staff;
      }
      render();
    }
  } catch (err) {
    console.warn('Sync fetch failed, using local state:', err);
  }
}

function render() {
  const root = document.getElementById('appRoot');
  const submitBar = document.getElementById('submitBar');

  if (state.activeZoneId) {
    submitBar.style.display = 'block';
    root.innerHTML = renderActiveZone();
    updateSubmitButton();
    return;
  }

  submitBar.style.display = 'none';

  const outletObj = window.TSG_CONFIG.OUTLETS.find(o => o.id === state.outlet);
  if (!outletObj || !outletObj.active) {
    root.innerHTML = `
      <div class="empty-state" style="margin-top:20px;">
        <div style="font-size:36px; margin-bottom:8px;">🏪</div>
        <div style="font-size:16px; color:#0F172A; font-weight:800;">${outletObj ? outletObj.name : ''} — Coming Soon</div>
        <p style="font-size:13px; margin-top:6px;">This outlet slot is ready and kept blank for now. Switch back to <b>Andheri Lokhandwala</b> above to use the live checklist.</p>
      </div>`;
    return;
  }

  const ownerControlsHtml = state.isOwnerUnlocked ? `
    <div class="owner-banner">
      <span>🔓 Owner Mode</span>
      <div class="owner-banner-btns">
        <button class="owner-mini-btn" onclick="openSettings()">⚙️ Sheet</button>
        <button class="owner-mini-btn" onclick="onOwnerLockClick()">🔒 Lock</button>
      </div>
    </div>
    <div class="mode-tabs">
      <button class="mode-tab ${state.mode === 'CHECKLIST' ? 'active' : ''}" onclick="setMode('CHECKLIST')">
        📋 Staff Checklist
      </button>
      <button class="mode-tab ${state.mode === 'OWNER' ? 'active' : ''}" onclick="setMode('OWNER')">
        👔 Owner View
      </button>
    </div>` : '';

  root.innerHTML = `
    ${ownerControlsHtml}
    ${(!state.isOwnerUnlocked || state.mode === 'CHECKLIST') ? renderDashboard() : renderOwnerView()}
  `;
}

function setMode(mode) {
  state.mode = mode;
  render();
}

function setShift(shiftId) {
  const s = window.TSG_CONFIG.SHIFTS.find(x => x.id === shiftId);
  if (!s || !s.active) {
    showToast(s && s.note ? s.note : 'Coming in Step 2');
    return;
  }
  state.shift = shiftId;
  render();
}

function renderDashboard() {
  const zones = (window.TSG_CONFIG.ZONES[state.outlet] && window.TSG_CONFIG.ZONES[state.outlet][state.shift]) || [];
  const activeZones = zones.filter(z => z.active);
  const merged = getMergedZones();
  const doneZones = activeZones.filter(z => merged[`${state.shift}__${z.id}`]).length;
  const pct = activeZones.length ? Math.round((doneZones / activeZones.length) * 100) : 0;

  const shiftsHtml = window.TSG_CONFIG.SHIFTS.map(s => `
    <button class="shift-pill ${state.shift === s.id ? 'active' : ''} ${s.active ? '' : 'disabled'}" onclick="setShift('${s.id}')">
      ${s.icon} ${state.lang === 'hi' ? s.hi : s.en}
      ${s.active ? '' : '<span class="sub">Step 2</span>'}
    </button>
  `).join('');

  const zoneCards = zones.map(z => {
    if (!z.active) {
      return `
        <div class="zone-card inactive">
          <div class="zone-left">
            <div class="zone-icon">${z.icon}</div>
            <div>
              <div class="zone-name">${state.lang === 'hi' ? z.hi : z.en}${z.mediaBadge ? `<span class="zone-media-pill">${z.mediaBadge}</span>` : ''}</div>
              <div class="zone-role">${state.lang === 'hi' ? z.comingNoteHi : z.comingNoteEn}</div>
            </div>
          </div>
          <span class="zone-badge soon">Step 2</span>
        </div>`;
    }

    const sub = merged[`${state.shift}__${z.id}`];
    const isDone = !!sub;
    const hasProb = sub && sub.itemsProblem > 0;
    const visibleTasks = (z.tasks || []).filter(isTaskScheduledToday).length;
    const cardCls = hasProb ? 'has-prob' : (isDone ? 'done' : '');

    let statusHtml = `<div class="zone-status-line pending">⏳ ${state.lang === 'hi' ? 'Baki hai' : 'Pending'} · ${visibleTasks} ${state.lang === 'hi' ? 'tasks' : 'tasks'}</div>`;
    let badgeHtml = `<span class="zone-badge start">${state.lang === 'hi' ? 'Shuru Karo →' : 'Start →'}</span>`;

    if (isDone) {
      const timeShort = String(sub.timestamp || '').split(',').pop().trim();
      statusHtml = `<div class="zone-status-line ${hasProb ? 'prob' : 'done'}">
        ${hasProb ? '⚠️' : '✅'} ${sub.staffName} · ${timeShort}${hasProb ? ` · ${sub.itemsProblem} Problem` : ''}
      </div>`;
      badgeHtml = `<span class="zone-badge ${hasProb ? 'prob' : 'done'}">${hasProb ? '⚠️ Issue' : '✅ Done'}</span>`;
    }

    return `
      <button class="zone-card ${cardCls}" onclick="openZone('${z.id}')">
        <div class="zone-left">
          <div class="zone-icon">${z.icon}</div>
          <div>
            <div class="zone-name">${state.lang === 'hi' ? z.hi : z.en}${z.mediaBadge ? `<span class="zone-media-pill">${z.mediaBadge}</span>` : ''}</div>
            <div class="zone-role">${state.lang === 'hi' ? z.roleHi : z.roleEn}${z.requiresProofPhoto ? ' · 📸 1 Photo' : ''}</div>
            ${statusHtml}
          </div>
        </div>
        ${badgeHtml}
      </button>`;
  }).join('');

  return `
    <div class="shift-pills">${shiftsHtml}</div>
    <div class="summary-card">
      <div class="summary-row">
        <div class="summary-title">${state.lang === 'hi' ? 'Aaj ka Shift Progress' : "Today's Shift Progress"}</div>
        <div class="summary-date">${doneZones}/${activeZones.length} ${state.lang === 'hi' ? 'Zones Done' : 'Zones Done'}</div>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div class="summary-meta">
        <span>${state.lang === 'hi' ? 'Har staff apna zone select karke submit kare' : 'Each staff member completes their own zone'}</span>
        <span>${pct}%</span>
      </div>
    </div>
    <div class="zone-grid">${zoneCards}</div>
  `;
}

function getActiveZoneObj() {
  const zones = (window.TSG_CONFIG.ZONES[state.outlet] && window.TSG_CONFIG.ZONES[state.outlet][state.shift]) || [];
  return zones.find(z => z.id === state.activeZoneId);
}

function getDraft(zoneId) {
  const key = `${state.outlet}__${state.shift}__${zoneId}`;
  if (!state.drafts[key]) {
    state.drafts[key] = { staffName: '', answers: {}, proofPhotoBase64: '', proofPhotos: {} };
  }
  if (!state.drafts[key].proofPhotos) state.drafts[key].proofPhotos = {};
  return state.drafts[key];
}

function saveDrafts() {
  localStorage.setItem('tsg_drafts_' + state.todayStr, JSON.stringify(state.drafts));
}

function openZone(zoneId) {
  state.activeZoneId = zoneId;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
}

function closeZone() {
  state.activeZoneId = null;
  render();
}

function renderActiveZone() {
  const zone = getActiveZoneObj();
  if (!zone) return '';
  const draft = getDraft(zone.id);
  const tasks = (zone.tasks || []).filter(isTaskScheduledToday);
  const hiddenCount = (zone.tasks || []).length - tasks.length;
  const isStock = zone.mode === 'STOCK';

  const doneLabel = isStock ? (state.lang === 'hi' ? '✅ FULL HAI' : '✅ FULL') : (state.lang === 'hi' ? '✅ DONE' : '✅ DONE');
  const probLabel = isStock ? (state.lang === 'hi' ? '❌ LOW STOCK' : '❌ LOW STOCK') : (state.lang === 'hi' ? '❌ PROBLEM' : '❌ PROBLEM');

  const staffOptions = `<option value="">-- ${state.lang === 'hi' ? 'Apna Naam Chuno' : 'Select Your Name'} --</option>` +
    state.staffList.map(n => `<option value="${escapeHtml(n)}" ${draft.staffName === n ? 'selected' : ''}>${escapeHtml(n)}</option>`).join('');

  const taskCards = tasks.map((task, idx) => {
    const ans = draft.answers[task.id] || {};
    const status = ans.status || '';
    const cardCls = status === 'DONE' ? 'is-done' : (status === 'PROBLEM' ? 'is-prob' : '');

    const trapText = state.lang === 'hi' ? task.trapHi : task.trapEn;
    const trapHtml = trapText ? `<div class="trap-box">⚠️ ${trapText}</div>` : '';

    const schedTag = task.scheduleBadgeEn
      ? `<span class="schedule-tag">📅 ${state.lang === 'hi' ? task.scheduleBadgeHi : task.scheduleBadgeEn}</span>`
      : '';

    let mediaHtml = '';
    if (task.media) {
      if (task.media.kind === 'gallery') {
        const items = task.media.items.slice(0, 4);
        const colsCls = items.length === 2 ? 'cols-2' : '';
        const thumbs = items.map(it => `<img src="${it.src}" alt="Guide" loading="lazy" />`).join('');
        mediaHtml = `
          <button class="media-preview-card" onclick="openMediaModal('${zone.id}', '${task.id}')">
            <div class="thumb-strip ${colsCls}">${thumbs}</div>
            <div class="media-cta-bar">
              <span>🖼️ ${state.lang === 'hi' ? task.media.btnHi : task.media.btnEn}</span>
              <span>↗</span>
            </div>
          </button>`;
      } else if (task.media.kind === 'single_image') {
        mediaHtml = `
          <button class="media-preview-card" onclick="openMediaModal('${zone.id}', '${task.id}')">
            <img class="single-guide-thumb" src="${task.media.thumb}" alt="Marked Guide" loading="lazy" />
            <div class="media-cta-bar">
              <span>🖼️ ${state.lang === 'hi' ? task.media.btnHi : task.media.btnEn}</span>
              <span>↗</span>
            </div>
          </button>`;
      } else {
        mediaHtml = `
          <button class="media-preview-card is-video" onclick="openMediaModal('${zone.id}', '${task.id}')">
            <div class="video-banner">
              <div class="play-circle">▶</div>
              ${task.media.thumb ? `<img class="video-thumb-img" src="${task.media.thumb}" alt="Demo" loading="lazy" />` : ''}
              <div style="flex:1;">
                <div class="media-cta-bar"><span>${state.lang === 'hi' ? task.media.btnHi : task.media.btnEn}</span></div>
                <div class="media-sub-tag">🎬 ${task.media.duration || 'Training Demo'} · Tap to play</div>
              </div>
            </div>
          </button>`;
      }
    }

    let probDrawer = '';
    if (status === 'PROBLEM') {
      const taskReasons = (task.problems && task.problems.length) ? task.problems : window.TSG_CONFIG.DEFAULT_PROBLEM_REASONS;
      const chips = taskReasons.map(r => {
        const lbl = state.lang === 'hi' ? r.hi : r.en;
        return `<button class="reason-chip ${ans.reason === lbl ? 'active' : ''}" onclick="setProblemReason('${task.id}', '${escapeAttr(lbl)}')">${lbl}</button>`;
      }).join('');

      probDrawer = `
        <div class="problem-box">
          <div class="reason-chips">${chips}</div>
          <input class="note-input" type="text" placeholder="${state.lang === 'hi' ? 'Chhota note likho (optional)' : 'Short note (optional)'}"
            value="${escapeAttr(ans.note || '')}" oninput="setProblemNote('${task.id}', this.value)" />
          <label class="camera-btn" style="padding:9px 14px; font-size:13px; background:#991B1B; margin-top:0;">
            📷 ${ans.photoBase64 ? (state.lang === 'hi' ? 'Problem Photo Badlo' : 'Retake Problem Photo') : (state.lang === 'hi' ? 'Problem ka Photo Lo' : 'Take Problem Photo')}
            <input type="file" accept="image/*" capture="environment" style="display:none;" onchange="handlePhotoUpload(event, 'PROBLEM', '${task.id}')" />
          </label>
          ${ans.photoBase64 ? `<img class="photo-preview" src="${ans.photoBase64}" />` : ''}
        </div>`;
    }

    return `
      <div class="task-card ${cardCls}">
        <div class="task-head">
          <span class="task-num">#${idx + 1}</span>
          ${schedTag}
        </div>
        <div class="task-text">${state.lang === 'hi' ? task.hi : task.en}</div>
        ${trapHtml}
        ${mediaHtml}
        <div class="action-btns">
          <button class="btn-choice done ${status === 'DONE' ? 'selected' : ''}" onclick="setTaskStatus('${task.id}', 'DONE')">${doneLabel}</button>
          <button class="btn-choice prob ${status === 'PROBLEM' ? 'selected' : ''}" onclick="setTaskStatus('${task.id}', 'PROBLEM')">${probLabel}</button>
        </div>
        ${probDrawer}
      </div>`;
  }).join('');

  let proofHtml = '';
  if (zone.requiresProofPhoto && zone.proofAngles && zone.proofAngles.length) {
    const takenCount = zone.proofAngles.filter(a => draft.proofPhotos && draft.proofPhotos[a.id]).length;
    const angleCards = zone.proofAngles.map((a, i) => {
      const cap = draft.proofPhotos && draft.proofPhotos[a.id];
      return `
        <div class="proof-angle-card ${cap ? 'captured' : ''}">
          <div class="angle-example-row">
            <img class="angle-example-thumb" src="${a.exampleImg}" alt="Example Angle ${i+1}"
              onclick="openSingleImageModal('${a.exampleImg}', '${escapeAttr(state.lang === 'hi' ? a.hi : a.en)}')" />
            <div>
              <div class="angle-title">${cap ? '✅ ' : '📸 '}${state.lang === 'hi' ? a.hi : a.en}</div>
              <div class="angle-hint">👆 ${state.lang === 'hi' ? 'Example photo pe tap karke bada dekho — bilkul is angle se click karo' : 'Tap example photo to zoom — stand here & click from this angle'}</div>
            </div>
          </div>
          <label class="camera-btn" style="width:100%; margin-top:4px;">
            📷 ${cap ? (state.lang === 'hi' ? `Angle ${i+1} Dobara Lo` : `Retake Angle ${i+1}`) : (state.lang === 'hi' ? `Angle ${i+1} Live Photo Lo` : `Click Angle ${i+1} Live Photo`)}
            <input type="file" accept="image/*" capture="environment" style="display:none;" onchange="handlePhotoUpload(event, 'PROOF_ANGLE', '${a.id}')" />
          </label>
          ${cap ? `<img class="photo-preview" src="${cap}" />` : ''}
        </div>`;
    }).join('');

    proofHtml = `
      <div class="proof-angles-wrap">
        <div style="font-weight:800; font-size:15px; color:#0F172A; padding:0 2px;">
          📸 ${state.lang === 'hi' ? `3 Live Proof Photos Zaroori Hain (${takenCount}/${zone.proofAngles.length})` : `3 Live Proof Photos Required (${takenCount}/${zone.proofAngles.length})`}
        </div>
        ${angleCards}
      </div>`;
  } else if (zone.requiresProofPhoto) {
    proofHtml = `
      <div class="proof-card ${draft.proofPhotoBase64 ? 'captured' : ''}">
        <div style="font-size:28px;">📸</div>
        <div style="font-weight:800; font-size:15px; margin-top:4px;">
          ${state.lang === 'hi' ? 'Zone Proof Photo (Zaroori hai)' : 'Zone Proof Photo (Required)'}
        </div>
        <div style="font-size:13px; color:#475569; margin-top:4px;">
          ${state.lang === 'hi' ? zone.proofPromptHi : zone.proofPromptEn}
        </div>
        <label class="camera-btn">
          📷 ${draft.proofPhotoBase64 ? (state.lang === 'hi' ? 'Dobara Photo Lo' : 'Retake Live Photo') : (state.lang === 'hi' ? 'Camera Se Photo Lo' : 'Open Camera & Snap Photo')}
          <input type="file" accept="image/*" capture="environment" style="display:none;" onchange="handlePhotoUpload(event, 'PROOF', '${zone.id}')" />
        </label>
        ${draft.proofPhotoBase64 ? `<img class="photo-preview" src="${draft.proofPhotoBase64}" />` : ''}
      </div>`;
  }

  return `
    <div class="back-bar">
      <button class="back-btn" onclick="closeZone()">← ${state.lang === 'hi' ? 'Wapas' : 'Back'}</button>
      <div style="font-weight:800; font-size:15px;">${zone.icon} ${state.lang === 'hi' ? zone.hi : zone.en}</div>
    </div>

    <div class="staff-card">
      <label class="staff-label">👤 ${state.lang === 'hi' ? 'Kaun Kar Raha Hai?' : 'Completed By'}</label>
      <select class="staff-select" onchange="setStaffName(this.value)">${staffOptions}</select>
    </div>

    ${state.isOwnerUnlocked && (hiddenCount > 0 || state.showAllDays) ? `
      <div class="filter-row">
        <span>📅 ${state.showAllDays ? 'Showing all days (Owner Preview)' : `${hiddenCount} non-today scheduled task(s) auto-hidden`}</span>
        <button style="border:none; background:none; color:#1D4ED8; font-weight:800; cursor:pointer;" onclick="toggleShowAllDays()">
          ${state.showAllDays ? 'Today Only' : 'Show All Days'}
        </button>
      </div>` : ''}

    <div class="task-list">${taskCards}</div>
    ${proofHtml}
  `;
}

function toggleShowAllDays() {
  state.showAllDays = !state.showAllDays;
  render();
}

function setStaffName(val) {
  const draft = getDraft(state.activeZoneId);
  draft.staffName = val;
  saveDrafts();
  updateSubmitButton();
}

function setTaskStatus(taskId, status) {
  const draft = getDraft(state.activeZoneId);
  // Tap again on the already-selected button to RESET / unselect!
  if (draft.answers[taskId] && draft.answers[taskId].status === status) {
    delete draft.answers[taskId];
    saveDrafts();
    render();
    showToast(state.lang === 'hi' ? '↺ Choice reset ho gaya' : '↺ Selection reset');
    return;
  }
  if (!draft.answers[taskId]) draft.answers[taskId] = {};
  draft.answers[taskId].status = status;
  if (status === 'PROBLEM' && !draft.answers[taskId].reason) {
    const zone = getActiveZoneObj();
    const taskObj = zone && (zone.tasks || []).find(x => x.id === taskId);
    const list = (taskObj && taskObj.problems && taskObj.problems.length) ? taskObj.problems : window.TSG_CONFIG.DEFAULT_PROBLEM_REASONS;
    const first = list[0];
    draft.answers[taskId].reason = state.lang === 'hi' ? first.hi : first.en;
  }
  saveDrafts();
  render();
}

function resetTaskChoice(taskId) {
  const draft = getDraft(state.activeZoneId);
  delete draft.answers[taskId];
  saveDrafts();
  render();
  showToast(state.lang === 'hi' ? '↺ Choice reset ho gaya' : '↺ Selection reset');
}

function setProblemReason(taskId, reason) {
  const draft = getDraft(state.activeZoneId);
  if (!draft.answers[taskId]) draft.answers[taskId] = { status: 'PROBLEM' };
  draft.answers[taskId].reason = reason;
  saveDrafts();
  render();
}

function setProblemNote(taskId, note) {
  const draft = getDraft(state.activeZoneId);
  if (!draft.answers[taskId]) draft.answers[taskId] = { status: 'PROBLEM' };
  draft.answers[taskId].note = note;
  saveDrafts();
}

function handlePhotoUpload(evt, kind, id) {
  const file = evt.target.files && evt.target.files[0];
  if (!file) return;
  showToast(state.lang === 'hi' ? 'Photo compress ho raha hai...' : 'Compressing photo...');
  compressImage(file, 900, 0.72, (dataUrl) => {
    const draft = getDraft(state.activeZoneId);
    if (kind === 'PROOF') {
      draft.proofPhotoBase64 = dataUrl;
    } else if (kind === 'PROOF_ANGLE') {
      if (!draft.proofPhotos) draft.proofPhotos = {};
      draft.proofPhotos[id] = dataUrl;
    } else {
      if (!draft.answers[id]) draft.answers[id] = { status: 'PROBLEM' };
      draft.answers[id].photoBase64 = dataUrl;
    }
    saveDrafts();
    render();
    showToast('✅ Photo ready!');
  });
}

function compressImage(file, maxW, quality, cb) {
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxW / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      cb(canvas.toDataURL('image/jpeg', quality));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function updateSubmitButton() {
  const zone = getActiveZoneObj();
  if (!zone) return;
  const draft = getDraft(zone.id);
  const tasks = (zone.tasks || []).filter(isTaskScheduledToday);
  const answered = tasks.filter(t => draft.answers[t.id] && draft.answers[t.id].status).length;
  const btn = document.getElementById('submitBtn');

  let proofReady = true;
  let proofMsg = '';
  if (zone.requiresProofPhoto && zone.proofAngles && zone.proofAngles.length) {
    const taken = zone.proofAngles.filter(a => draft.proofPhotos && draft.proofPhotos[a.id]).length;
    proofReady = taken === zone.proofAngles.length;
    proofMsg = state.lang === 'hi'
      ? `📸 ${taken}/${zone.proofAngles.length} Proof Photos — Teeno Angle Lo`
      : `📸 ${taken}/${zone.proofAngles.length} Proof Photos — Take All ${zone.proofAngles.length}`;
  } else if (zone.requiresProofPhoto) {
    proofReady = !!draft.proofPhotoBase64;
    proofMsg = state.lang === 'hi' ? '📸 Neeche Live Proof Photo Lo' : '📸 Snap Live Proof Photo to Submit';
  }

  const ready = draft.staffName && answered === tasks.length && proofReady;
  btn.disabled = !ready;

  if (!draft.staffName) {
    btn.textContent = state.lang === 'hi' ? 'Upar Apna Naam Chuno ↑' : 'Select Your Name First ↑';
  } else if (answered < tasks.length) {
    btn.textContent = `${answered}/${tasks.length} ${state.lang === 'hi' ? 'Tasks Complete — Baki Tick Karo' : 'Tasks Marked — Finish Remaining'}`;
  } else if (!proofReady) {
    btn.textContent = proofMsg;
  } else {
    btn.textContent = `✅ ${state.lang === 'hi' ? 'Submit Karo' : 'Submit'} ${zone.en}`;
  }
}

function stitchProofPhotos(angles, photosMap) {
  return new Promise((resolve) => {
    const srcs = angles.map(a => ({ label: a.id.replace('_', ' '), src: photosMap[a.id] })).filter(x => x.src);
    if (!srcs.length) return resolve('');
    if (srcs.length === 1) return resolve(srcs[0].src);

    Promise.all(srcs.map(item => new Promise(res => {
      const img = new Image();
      img.onload = () => res({ label: item.label, img });
      img.onerror = () => res(null);
      img.src = item.src;
    }))).then(loaded => {
      const valid = loaded.filter(Boolean);
      if (!valid.length) return resolve('');
      const targetW = 720;
      const gap = 16;
      const headerH = 38;
      const scaled = valid.map(v => ({
        label: v.label,
        img: v.img,
        h: Math.round(v.img.height * (targetW / v.img.width))
      }));
      const totalH = scaled.reduce((acc, s) => acc + headerH + s.h + gap, gap);
      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = totalH;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      let y = gap;
      const ts = new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
      scaled.forEach((s, idx) => {
        ctx.fillStyle = '#E11D48';
        ctx.fillRect(0, y, targetW, headerH);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText(`ANGLE ${idx + 1} · TSG ANDHERI · ${ts}`, 14, y + 26);
        y += headerH;
        ctx.drawImage(s.img, 0, y, targetW, s.h);
        y += s.h + gap;
      });
      resolve(canvas.toDataURL('image/jpeg', 0.72));
    });
  });
}

async function submitActiveZone() {
  const zone = getActiveZoneObj();
  const draft = getDraft(zone.id);
  const tasks = (zone.tasks || []).filter(isTaskScheduledToday);
  const btn = document.getElementById('submitBtn');

  btn.disabled = true;
  btn.textContent = state.lang === 'hi' ? '⏳ Save ho raha hai...' : '⏳ Submitting...';

  const problems = [];
  let doneCount = 0;
  tasks.forEach(task => {
    const a = draft.answers[task.id] || {};
    if (a.status === 'PROBLEM') {
      problems.push({
        taskId: task.id,
        taskTitle: task.en,
        reason: a.reason || 'Problem',
        note: a.note || '',
        photoBase64: a.photoBase64 || ''
      });
    } else {
      doneCount++;
    }
  });

  const activeZonesCount = ((window.TSG_CONFIG.ZONES[state.outlet] && window.TSG_CONFIG.ZONES[state.outlet][state.shift]) || []).filter(z => z.active).length;

  let finalProofBase64 = draft.proofPhotoBase64 || '';
  if (zone.proofAngles && zone.proofAngles.length) {
    finalProofBase64 = await stitchProofPhotos(zone.proofAngles, draft.proofPhotos || {});
  }

  const payload = {
    date: state.todayStr,
    outlet: state.outlet,
    shift: state.shift,
    zoneId: zone.id,
    zoneName: zone.en,
    staffName: draft.staffName,
    itemsDone: doneCount,
    totalItems: tasks.length,
    totalActiveZones: activeZonesCount,
    proofPhotoBase64: finalProofBase64,
    problems
  };

  const timeNow = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  const subKey = `${state.shift}__${zone.id}`;

  if (state.scriptUrl) {
    try {
      const res = await fetch(state.scriptUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || 'Submit failed');
      state.remoteZones[subKey] = {
        timestamp: data.timestamp || timeNow,
        staffName: draft.staffName,
        itemsDone: doneCount,
        itemsProblem: problems.length,
        totalItems: tasks.length,
        proofPhotoUrl: data.proofPhotoUrl || draft.proofPhotoBase64
      };
      if (data.problems && data.problems.length) {
        data.problems.forEach(p => state.remoteProblems.push({
          ...p, zone: zone.en, staffName: draft.staffName, shift: state.shift, timestamp: data.timestamp || timeNow
        }));
      }
      showToast('✅ Saved to Google Sheet!');
    } catch (err) {
      showToast('⚠️ Sheet sync failed — saved locally');
      saveLocalSubmission(subKey, zone, draft, doneCount, tasks.length, problems, timeNow);
    }
  } else {
    saveLocalSubmission(subKey, zone, draft, doneCount, tasks.length, problems, timeNow);
    showToast('✅ Saved (Local Demo Mode)');
  }

  // Clear draft for this zone
  delete state.drafts[`${state.outlet}__${state.shift}__${zone.id}`];
  saveDrafts();
  state.activeZoneId = null;
  render();
}

function saveLocalSubmission(subKey, zone, draft, doneCount, totalItems, problems, timeNow) {
  state.localSubmissions[subKey] = {
    timestamp: state.todayStr + ', ' + timeNow,
    staffName: draft.staffName,
    itemsDone: doneCount,
    itemsProblem: problems.length,
    totalItems,
    proofPhotoUrl: draft.proofPhotoBase64 || ''
  };
  problems.forEach(p => {
    state.localProblems.push({
      timestamp: timeNow,
      shift: state.shift,
      zone: zone.en,
      taskTitle: p.taskTitle,
      staffName: draft.staffName,
      reason: p.reason,
      note: p.note,
      photoUrl: p.photoBase64 || ''
    });
  });
  localStorage.setItem('tsg_subs_' + state.todayStr, JSON.stringify(state.localSubmissions));
  localStorage.setItem('tsg_probs_' + state.todayStr, JSON.stringify(state.localProblems));
}

function renderOwnerView() {
  const zones = ((window.TSG_CONFIG.ZONES[state.outlet] && window.TSG_CONFIG.ZONES[state.outlet][state.shift]) || []).filter(z => z.active);
  const merged = getMergedZones();
  const problems = getMergedProblems();

  const rowsHtml = zones.map(z => {
    const sub = merged[`${state.shift}__${z.id}`];
    if (!sub) {
      return `<div class="summary-card" style="padding:12px; margin-bottom:8px; display:flex; justify-content:space-between; align-items:center;">
        <div><b>${z.icon} ${z.en}</b><div style="font-size:12px; color:#B45309; font-weight:700;">⏳ Pending</div></div>
        <span class="zone-badge soon">Not Done</span>
      </div>`;
    }
    const photoLink = sub.proofPhotoUrl
      ? (sub.proofPhotoUrl.startsWith('data:')
        ? `<img src="${sub.proofPhotoUrl}" class="photo-preview" style="max-height:150px;" />`
        : `<a href="${sub.proofPhotoUrl}" target="_blank" style="display:inline-block; margin-top:6px; font-size:12px; font-weight:800; color:#1D4ED8;">📸 Open Proof Photo ↗</a>`)
      : '';
    return `<div class="summary-card" style="padding:12px; margin-bottom:8px; border-left:4px solid ${sub.itemsProblem > 0 ? '#DC2626' : '#16A34A'};">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <b>${z.icon} ${z.en}</b>
        <span class="zone-badge ${sub.itemsProblem > 0 ? 'prob' : 'done'}">${sub.itemsProblem > 0 ? `⚠️ ${sub.itemsProblem} Problem` : '✅ All OK'}</span>
      </div>
      <div style="font-size:12px; color:#475569; margin-top:4px;">👤 <b>${sub.staffName}</b> · 🕒 ${sub.timestamp}</div>
      ${photoLink}
    </div>`;
  }).join('');

  const probsHtml = problems.length ? problems.map(p => `
    <div class="problem-card">
      <div style="font-weight:800; color:#991B1B; font-size:14px;">❌ ${p.zone} — ${p.reason}</div>
      <div style="font-size:13px; margin-top:4px; font-weight:600;">${p.taskTitle}</div>
      ${p.note ? `<div style="font-size:12px; color:#7F1D1D; margin-top:4px;">💬 "${escapeHtml(p.note)}"</div>` : ''}
      <div style="font-size:11px; color:#64748B; margin-top:6px;">👤 ${p.staffName} · 🕒 ${p.timestamp}</div>
      ${p.photoUrl ? (p.photoUrl.startsWith('data:')
        ? `<img src="${p.photoUrl}" class="photo-preview" style="max-height:160px;" />`
        : `<a href="${p.photoUrl}" target="_blank" style="display:inline-block; margin-top:6px; font-size:12px; font-weight:800; color:#991B1B;">📷 View Problem Photo ↗</a>`) : ''}
    </div>`).join('')
    : `<div class="empty-state">🎉 Zero Red Flags / Problems reported today!</div>`;

  return `
    <div class="owner-section-title">🚨 Red Flags & Problems (${problems.length})</div>
    ${probsHtml}
    <div class="owner-section-title">📊 Consolidated Shift Status (${state.shift})</div>
    ${rowsHtml}
  `;
}

function renderZoomableImageHtml(src, caption, idx) {
  const imgId = `zoomImg_${idx}`;
  return `
    <div class="media-item">
      <div class="zoom-bar">
        <span>🔍 ${state.lang === 'hi' ? 'Pinch ya + / − se zoom karo' : 'Pinch or tap + / − to zoom'}</span>
        <div class="zoom-btns">
          <button class="zoom-btn" onclick="zoomModalImg('${imgId}', -40)">−</button>
          <button class="zoom-btn" onclick="zoomModalImg('${imgId}', 0)">1×</button>
          <button class="zoom-btn" onclick="zoomModalImg('${imgId}', 40)">+</button>
        </div>
      </div>
      <div class="zoom-stage">
        <img id="${imgId}" data-zoom="100" src="${src}" alt="SOP Guide" onclick="toggleTapZoom('${imgId}')" />
      </div>
      <div class="media-caption">${caption}</div>
    </div>`;
}

function zoomModalImg(imgId, delta) {
  const el = document.getElementById(imgId);
  if (!el) return;
  let cur = Number(el.dataset.zoom || 100);
  cur = delta === 0 ? 100 : Math.max(100, Math.min(300, cur + delta));
  el.dataset.zoom = String(cur);
  el.style.width = cur + '%';
}

function toggleTapZoom(imgId) {
  const el = document.getElementById(imgId);
  if (!el) return;
  const cur = Number(el.dataset.zoom || 100);
  const next = cur > 100 ? 100 : 200;
  el.dataset.zoom = String(next);
  el.style.width = next + '%';
}

function openMediaModal(zoneId, taskId) {
  const zone = getActiveZoneObj();
  const task = (zone.tasks || []).find(x => x.id === taskId);
  if (!task || !task.media) return;

  document.getElementById('mediaModalTitle').textContent = state.lang === 'hi' ? task.media.btnHi : task.media.btnEn;
  document.getElementById('mediaModalBody').innerHTML = task.media.items.map((item, idx) => {
    const cap = state.lang === 'hi' ? item.captionHi : item.captionEn;
    if (item.type === 'video') {
      return `
        <div class="media-item">
          <video src="${item.src}" controls playsinline preload="metadata"></video>
          <div class="media-caption">${cap}</div>
        </div>`;
    }
    return renderZoomableImageHtml(item.src, cap, idx);
  }).join('');

  document.getElementById('mediaModal').classList.add('open');
}

function openSingleImageModal(src, caption) {
  document.getElementById('mediaModalTitle').textContent = state.lang === 'hi' ? 'Example Angle Photo' : 'Example Angle Photo';
  document.getElementById('mediaModalBody').innerHTML = renderZoomableImageHtml(src, escapeHtml(caption), 'single');
  document.getElementById('mediaModal').classList.add('open');
}

function closeMediaModal() {
  document.querySelectorAll('#mediaModal video').forEach(v => v.pause());
  document.getElementById('mediaModal').classList.remove('open');
}

function openSettings() {
  document.getElementById('scriptUrlInput').value = state.scriptUrl;
  document.getElementById('settingsModal').classList.add('open');
}

function closeSettings() {
  document.getElementById('settingsModal').classList.remove('open');
}

function saveScriptUrl() {
  const url = document.getElementById('scriptUrlInput').value.trim();
  state.scriptUrl = url;
  localStorage.setItem('tsg_script_url', url);
  updateSyncPill();
  closeSettings();
  showToast(url ? '🟢 Connected! Syncing...' : '🟡 Switched to Local Demo');
  if (url) fetchRemoteStatus();
}

function resetDemoData() {
  localStorage.removeItem('tsg_subs_' + state.todayStr);
  localStorage.removeItem('tsg_probs_' + state.todayStr);
  localStorage.removeItem('tsg_drafts_' + state.todayStr);
  state.localSubmissions = {};
  state.localProblems = [];
  state.drafts = {};
  closeSettings();
  render();
  showToast('🔄 Cleared today\'s local demo data');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function escapeAttr(s) {
  return escapeHtml(s).replace(/'/g, "\\'");
}

init();
