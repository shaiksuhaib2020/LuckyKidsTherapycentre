/* =========================================================================
   LUCKY KIDS LEARNING CENTER — Admin Panel
   Password-gated client-side CMS · persists to localStorage
   ========================================================================= */

(function () {
  const ADMIN_PASSWORD = "LKLC@Admin2024";
  const SESSION_KEY    = "lklc_admin_session";
  const SETTINGS_KEY   = "lklc_settings";

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function safeJSON(str, fb) { try { return JSON.parse(str); } catch (e) { return fb; } }
  function escapeHTML(s = "") {
    return String(s).replace(/[&<>"']/g, m => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  }
  function uid() { return "id_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); }

  /* --------------------- TOAST ---------------------------------------- */
  let toastTimer;
  function toast(msg, type = "") {
    const el = $("#toast");
    if (!el) return;
    el.className = "toast" + (type ? " toast--" + type : "");
    el.textContent = msg;
    requestAnimationFrame(() => el.classList.add("is-visible"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2400);
  }

  /* --------------------- OPEN / CLOSE / AUTH -------------------------- */
  function isAuthed() {
    return sessionStorage.getItem(SESSION_KEY) === "yes";
  }

  function open() {
    const adminEl = $("#admin");
    adminEl.classList.add("is-open");
    document.body.style.overflow = "hidden";
    if (isAuthed()) showDashboard();
    else showLogin();
  }

  function close() {
    $("#admin").classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function showLogin() {
    $("#adminLogin").style.display = "block";
    $("#adminDashboard").style.display = "none";
    setTimeout(() => $("#adminPassword")?.focus(), 100);
  }

  function showDashboard() {
    $("#adminLogin").style.display = "none";
    $("#adminDashboard").style.display = "flex";
    activatePane(currentPane);
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    showLogin();
    toast("Signed out");
  }

  function bindAuth() {
    $("#adminLoginForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const pw = $("#adminPassword").value;
      const err = $("#adminLoginError");
      if (pw === ADMIN_PASSWORD) {
        sessionStorage.setItem(SESSION_KEY, "yes");
        $("#adminPassword").value = "";
        err.style.display = "none";
        showDashboard();
        toast("Welcome back", "success");
      } else {
        err.style.display = "block";
        $("#adminPassword").focus();
        $("#adminPassword").select();
      }
    });

    $("#adminLoginCancel")?.addEventListener("click", close);
    $("#adminLogoutBtn")?.addEventListener("click", logout);
    $$("[data-close-admin]").forEach(el => el.addEventListener("click", e => {
      e.preventDefault();
      close();
      const href = el.getAttribute("href");
      if (href && href.startsWith("#")) {
        const target = document.getElementById(href.slice(1));
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }
    }));

    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && $("#admin").classList.contains("is-open") && isAuthed()) {
        close();
      }
    });
  }

  /* --------------------- PANE ROUTING --------------------------------- */
  let currentPane = "submissions";
  function activatePane(name) {
    currentPane = name;
    $$(".admin__nav-item").forEach(n => {
      n.classList.toggle("is-active", n.dataset.adminPane === name);
    });
    const main = $("#adminMain");
    if (name === "submissions") main.innerHTML = renderSubmissionsPane();
    if (name === "settings")    main.innerHTML = renderSettingsPane();
    if (name === "guide")       main.innerHTML = renderGuidePane();
    bindPaneActions(name);
  }

  function bindNav() {
    $$(".admin__nav-item").forEach(btn => {
      btn.addEventListener("click", () => activatePane(btn.dataset.adminPane));
    });
  }

  /* --------------------- SUBMISSIONS PANE ----------------------------- */
  function getSubs()  { return safeJSON(localStorage.getItem("lklc_submissions"), []) || []; }
  function setSubs(arr) { localStorage.setItem("lklc_submissions", JSON.stringify(arr)); }

  function renderSubmissionsPane() {
    const subs = getSubs();
    const rows = subs.length ? subs.map((s, i) => `
      <tr>
        <td>${escapeHTML(new Date(s._ts).toLocaleDateString())}</td>
        <td>${escapeHTML(s.parent_name || "")}</td>
        <td>${escapeHTML(s.phone || "")}</td>
        <td>${escapeHTML(s.type === "consultation" ? "Consultation" : "Query")}</td>
        <td>${escapeHTML(s.location || "—")}</td>
        <td>
          <select class="form-select" data-sub-status="${i}" style="padding: 0.4rem; font-size: 0.8rem;">
            ${["new", "contacted", "resolved"].map(st =>
              `<option value="${st}" ${s.status === st ? "selected" : ""}>${st[0].toUpperCase() + st.slice(1)}</option>`
            ).join("")}
          </select>
        </td>
      </tr>
    `).join("") : `<tr><td colspan="6" style="text-align: center; padding: 2rem;">No submissions yet.</td></tr>`;

    return `
      <div class="admin__pane is-active">
        <div class="admin__pane-head">
          <div>
            <h2>Form Submissions</h2>
            <p>Local backup of submitted contact & consultation forms.</p>
          </div>
          <div style="display: flex; gap: 0.6rem;">
            <button class="btn btn--ghost" id="exportSubs"><i class="ph ph-download-simple"></i> Export CSV</button>
            <button class="btn btn--ghost" id="clearSubs" style="border-color: var(--color-danger); color: var(--color-danger);">
              <i class="ph ph-trash"></i> Clear All
            </button>
          </div>
        </div>
        <div style="overflow-x: auto;">
          <table class="admin-submissions">
            <thead>
              <tr>
                <th>Date</th>
                <th>Parent</th>
                <th>Phone</th>
                <th>Type</th>
                <th>Location</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function exportSubsCSV() {
    const subs = getSubs();
    if (!subs.length) { toast("No submissions to export"); return; }
    const keys = ["_ts", "type", "status", "parent_name", "child_name", "child_age", "phone", "email", "location", "concern", "time_slot", "source", "message", "notes"];
    const head = keys.join(",");
    const rows = subs.map(s => keys.map(k =>
      `"${String(s[k] || "").replace(/"/g, '""')}"`
    ).join(","));
    const csv = [head, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "lklc-submissions-" + new Date().toISOString().slice(0, 10) + ".csv";
    a.click();
    URL.revokeObjectURL(url);
    toast("Exported CSV", "success");
  }

  /* --------------------- SETTINGS PANE -------------------------------- */
  function getSettings()  { return safeJSON(localStorage.getItem(SETTINGS_KEY), {}) || {}; }
  function setSettings(s) { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); }

  function renderSettingsPane() {
    const s = getSettings();
    const locs = (window.DATA_CONFIG?.locations) || [];
    const locFields = locs.map((loc, i) => `
      <div class="form-group">
        <label class="form-label">${escapeHTML(loc.name)} – Address</label>
        <input class="form-input" name="locationAddresses_${i}" value="${escapeHTML((s.locationAddresses || [])[i] || loc.address)}">
      </div>
      <div class="form-group">
        <label class="form-label">${escapeHTML(loc.name)} – Google Maps URL</label>
        <input class="form-input" name="locationMaps_${i}" value="${escapeHTML((s.locationMaps || [])[i] || loc.mapsUrl)}">
      </div>
    `).join("");

    return `
      <div class="admin__pane is-active">
        <div class="admin__pane-head">
          <div>
            <h2>Site Settings</h2>
            <p>Override values from DATA_CONFIG without editing source files.</p>
          </div>
        </div>
        <form class="admin-settings" id="settingsForm">
          <h3>Contact Information</h3>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Phone</label>
              <input class="form-input" name="phone" value="${escapeHTML(s.phone || window.DATA_CONFIG?.business?.phone || "")}">
            </div>
            <div class="form-group">
              <label class="form-label">Email</label>
              <input class="form-input" name="email" value="${escapeHTML(s.email || window.DATA_CONFIG?.business?.email || "")}">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Operating Hours</label>
            <input class="form-input" name="hours" value="${escapeHTML(s.hours || window.DATA_CONFIG?.business?.hours || "")}">
          </div>

          <h3>Founder Photo</h3>
          <div class="form-group">
            <label class="form-label">Founder photo URL</label>
            <input class="form-input" name="founderPhoto" value="${escapeHTML(s.founderPhoto || "")}" placeholder="https://...">
          </div>

          <h3>Locations</h3>
          ${locFields}

          <h3>Social</h3>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Instagram Handle</label>
              <input class="form-input" name="instagram" value="${escapeHTML(s.instagram || "luckykidslearningcenter")}">
            </div>
            <div class="form-group">
              <label class="form-label">Facebook Handle</label>
              <input class="form-input" name="facebook" value="${escapeHTML(s.facebook || "luckykidslearningcenter")}">
            </div>
          </div>

          <h3>EmailJS</h3>
          <p style="font-size: var(--text-sm); color: var(--color-text-secondary); margin-bottom: 1rem;">
            Public key from your EmailJS dashboard. See the <strong>Setup Guide</strong> tab.
          </p>
          <div class="form-group">
            <label class="form-label">EmailJS Public Key</label>
            <input class="form-input" name="_emailjsKey" value="${escapeHTML(window.LKLC_Email?.getKey?.() || '')}" placeholder="user_xxx...">
          </div>

          <button type="submit" class="btn btn--primary" style="margin-top: 1.5rem; width: 100%; justify-content: center;">
            Save Settings <i class="ph ph-floppy-disk"></i>
          </button>
        </form>
      </div>
    `;
  }

  /* --------------------- SETUP GUIDE PANE ----------------------------- */
  function renderGuidePane() {
    return `
      <div class="admin__pane is-active">
        <div class="admin__pane-head">
          <div>
            <h2>Setup Guide</h2>
            <p>One-time configuration checklist for the LKLC website.</p>
          </div>
        </div>

        <div style="max-width: 760px;">
          <h3 style="font-family: var(--font-display); font-size: 1.6rem; margin-bottom: 1rem;">EmailJS Configuration</h3>
          <ol style="padding-left: 1.5rem; line-height: 1.85; color: var(--color-text-secondary); font-size: var(--text-base);">
            <li>Sign up at <a href="https://www.emailjs.com" target="_blank" style="color: var(--color-primary); font-weight: 700;">emailjs.com</a> (free tier is fine).</li>
            <li>Add a <strong>Gmail service</strong> — connect <code>Luckykidslearning@gmail.com</code>. Note the <strong>Service ID</strong>: this site expects <code>lklc_gmail</code>.</li>
            <li>Create two templates:
              <ul style="margin: 0.5rem 0 0 1rem;">
                <li><strong>Template ID:</strong> <code>lklc_consultation</code><br>
                  Subject: <code>[LKLC] Free Consultation — {{child_name}}, Age {{child_age}}</code></li>
                <li><strong>Template ID:</strong> <code>lklc_contact</code><br>
                  Subject: <code>[LKLC Website] Query from {{parent_name}}</code></li>
              </ul>
              Template body should include all available <code>{{variables}}</code>: parent_name, child_name, child_age, child_dob, phone, email, location, concern, time_slot, notes, source, message, subject.
            </li>
            <li>Copy your <strong>Public Key</strong> from the EmailJS dashboard.</li>
            <li>Paste it into <strong>Site Settings → EmailJS Public Key</strong> and save.</li>
            <li>Test both forms on the public site. Submissions land in <code>Luckykidslearning@gmail.com</code>.</li>
          </ol>

          <h3 style="font-family: var(--font-display); font-size: 1.6rem; margin: 2.5rem 0 1rem;">Content Checklist</h3>
          <ul style="padding-left: 1.5rem; line-height: 1.85; color: var(--color-text-secondary);">
            <li>Upload founder photo URL via <strong>Settings → Founder Photo</strong>.</li>
            <li>Verify each location address &amp; Maps URL.</li>
            <li>Publish your first blog post.</li>
            <li>Add at least 6 photos to the gallery.</li>
            <li>Add 2-3 short videos showcasing your work.</li>
            <li>Submit the production sitemap to Google Search Console.</li>
          </ul>

          <h3 style="font-family: var(--font-display); font-size: 1.6rem; margin: 2.5rem 0 1rem;">Admin Password</h3>
          <p style="color: var(--color-text-secondary); font-size: var(--text-sm);">
            The current admin password is hard-coded in <code>admin.js</code>. To change it, edit the <code>ADMIN_PASSWORD</code> constant at the top of that file and redeploy.
          </p>

          <h3 style="font-family: var(--font-display); font-size: 1.6rem; margin: 2.5rem 0 1rem;">Data Export</h3>
          <p style="color: var(--color-text-secondary); font-size: var(--text-sm);">
            All CMS content (blog, photos, videos, settings, submissions) lives in this browser's <code>localStorage</code>.
            To migrate to another device, export submissions via the Submissions tab, and copy your localStorage keys (prefixed <code>lklc_</code>).
          </p>
        </div>
      </div>
    `;
  }

  /* --------------------- PANE ACTION BINDINGS ------------------------- */
  function bindPaneActions(name) {
    if (name === "submissions") {
      $("#exportSubs")?.addEventListener("click", exportSubsCSV);
      $("#clearSubs")?.addEventListener("click", () => {
        if (!confirm("Permanently delete all stored submissions?")) return;
        setSubs([]);
        activatePane("submissions");
        toast("Submissions cleared");
      });
      $$("[data-sub-status]").forEach(sel => sel.addEventListener("change", () => {
        const subs = getSubs();
        const idx = parseInt(sel.dataset.subStatus, 10);
        if (subs[idx]) { subs[idx].status = sel.value; setSubs(subs); toast("Status updated", "success"); }
      }));
    }

    if (name === "settings") {
      $("#settingsForm")?.addEventListener("submit", e => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.target));
        const existing = getSettings();
        const out = { ...existing };
        out.phone = data.phone;
        out.email = data.email;
        out.hours = data.hours;
        out.founderPhoto = data.founderPhoto;
        out.instagram = data.instagram;
        out.facebook = data.facebook;
        out.locationAddresses = [];
        out.locationMaps = [];
        (window.DATA_CONFIG?.locations || []).forEach((_, i) => {
          out.locationAddresses[i] = data[`locationAddresses_${i}`] || "";
          out.locationMaps[i] = data[`locationMaps_${i}`] || "";
        });
        setSettings(out);
        if (data._emailjsKey !== undefined) {
          window.LKLC_Email?.setKey(data._emailjsKey.trim());
        }
        window.LKLC?.refresh();
        toast("Settings saved", "success");
      });
    }
  }

  /* --------------------- BOOTSTRAP ------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    bindAuth();
    bindNav();
  });

  // Expose
  window.LKLC_Admin = { open, close };
})();
