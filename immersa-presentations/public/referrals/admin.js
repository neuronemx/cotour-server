(() => {
  const rows = document.querySelector("[data-referrer-list]");
  const status = document.querySelector("[data-admin-status]");
  const editor = document.querySelector("[data-editor]");
  const form = document.querySelector("[data-profile-form]");
  const feedback = document.querySelector("[data-editor-status]");
  const selection = document.querySelector("[data-metrics-profile]");
  const title = document.querySelector("[data-editor-title]");
  const submit = form.querySelector("[type=submit]");
  let editing = null;

  async function api(url, method = "GET", body) {
    const response = await fetch(url, {
      method, cache: "no-store",
      ...(body ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {})
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "No se pudo guardar el referidor.");
    return result;
  }

  function open(profile) {
    editing = profile;
    form.reset();
    feedback.textContent = "";
    title.textContent = profile ? "Editar referidor" : "Autorizar cuenta";
    const email = form.elements.namedItem("email");
    email.readOnly = Boolean(profile);
    if (profile) {
      for (const control of form.elements) {
        if (!control.name) continue;
        if (control.type === "checkbox") control.checked = profile.active;
        else control.value = profile[control.name] || "";
      }
    }
    editor.hidden = false;
    if (profile) form.elements.namedItem("publicName").focus();
    else email.focus();
  }

  async function load({ saved = false } = {}) {
    try {
      const { profiles } = await api("/api/admin/referidos");
      const previous = selection.value;
      selection.replaceChildren(new Option("Todos", ""));
      rows.replaceChildren();
      for (const profile of profiles) {
        selection.add(new Option(profile.publicName, profile.id));
        const row = rows.insertRow();
        row.insertCell().textContent = profile.publicName;
        row.insertCell().textContent = profile.email || "Cuenta no disponible";
        row.insertCell().textContent = "/r/" + profile.alias;
        row.insertCell().textContent = profile.active ? "Activo" : "Inactivo";
        const button = document.createElement("button");
        button.className = "referral-secondary";
        button.type = "button";
        button.textContent = "Editar";
        button.setAttribute("aria-label", "Editar " + profile.publicName);
        button.addEventListener("click", () => open(profile));
        row.insertCell().append(button);
      }
      selection.value = previous;
      status.textContent = saved ? "Referidor guardado." : profiles.length ? "" : "Todavía no hay referidores.";
    } catch (error) {
      status.textContent = saved
        ? "Referidor guardado. No se pudo actualizar la lista. Recarga la página para verlo."
        : "No se pudo cargar la lista de referidores. " + error.message;
    }
  }

  document.querySelector("[data-new-profile]").addEventListener("click", () => open(null));
  document.querySelector("[data-cancel-profile]").addEventListener("click", () => { editor.hidden = true; });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    submit.disabled = true;
    feedback.textContent = "";
    const data = Object.fromEntries(new FormData(form));
    data.active = form.elements.namedItem("active").checked;
    const route = editing ? "/api/admin/referidos/" + encodeURIComponent(editing.id) : "/api/admin/referidos";
    try {
      await api(route, editing ? "PUT" : "POST", data);
      editor.hidden = true;
      await load({ saved: true });
    } catch (error) {
      feedback.textContent = error.message;
    } finally {
      submit.disabled = false;
    }
  });
  void load();
})();
