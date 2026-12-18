(() => {
  const byId = (id) => document.getElementById(id);
  const endpoint = "/api/admin/commercial";
  const fields = {
    connections: "Conexiones simultáneas", decks: "Decks", storageMiB: "Almacenamiento (MiB)",
    impacts: "Impactos", validityDays: "Vigencia (días)", monthlyMXN: "Mensual (MXN)",
    annualMXN: "Anual (MXN)", eventMXN: "Por evento (MXN)"
  };
  const roles = { speaker: "Speaker", stage: "Stage", screen: "Pantalla", audience: "Público" };
  let data;
  let productIndex = 0;
  let planIndex = 0;
  let busy = false;

  async function request(path = "", method = "GET", body) {
    const options = { method, cache: "no-store" };
    if (body instanceof FormData) {
      options.body = body;
    } else if (body !== undefined) {
      options.headers = { "Content-Type": "application/json" };
      options.body = JSON.stringify(body);
    }
    const response = await fetch(endpoint + path, options);
    const result = response.status === 204 ? {} : await response.json();
    if (!response.ok) throw new Error(result.error || "No se pudo completar la operación.");
    return result;
  }

  function status(id, message, error = false) {
    const output = byId(id);
    output.textContent = message;
    output.dataset.error = String(error);
  }

  function make(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function record(title, detail) {
    const row = make("li");
    const info = make("div", "", "commercial-record-info");
    info.append(make("div", title, "commercial-record-title"), make("span", detail, "commercial-record-detail"));
    row.append(info);
    return row;
  }

  function recordState(label, state) {
    const badge = make("span", label, "commercial-state");
    badge.dataset.state = state;
    return badge;
  }

  function option(value, text) {
    const node = make("option", text);
    node.value = value;
    return node;
  }

  function labeled(label, input, checkbox = false) {
    const row = make("label", "", checkbox ? "check-option" : "");
    if (checkbox) row.append(input, make("span", label));
    else row.append(make("span", label), input);
    return row;
  }

  function field(label, value, change, type = "text") {
    const input = make("input");
    input.type = type;
    input.value = value ?? "";
    if (type === "number") input.min = "0";
    input.addEventListener("input", () => change(type === "number" && input.value !== "" ? input.valueAsNumber : input.value));
    return labeled(label, input);
  }

  function checkbox(label, checked, change, disabled = false) {
    const input = make("input");
    input.type = "checkbox";
    input.checked = Boolean(checked);
    input.disabled = disabled;
    input.addEventListener("change", () => change(input.checked));
    return labeled(label, input, true);
  }

  function grid(...contents) {
    const wrapper = make("div", "", "commercial-grid");
    wrapper.append(...contents);
    return wrapper;
  }

  function group(title, ...contents) {
    const section = make("section", "", "commercial-group");
    section.append(make("h3", title), ...contents);
    return section;
  }

  function currentProduct() {
    return data.catalog.products[productIndex];
  }

  function uniqueId(items, base) {
    let id = base.slice(0, 32);
    for (let suffix = 2; items.some((item) => item.id === id); suffix++) id = base.slice(0, 32) + "-" + suffix;
    return id;
  }

  function renderProductChoices() {
    const select = byId("catalogProduct");
    select.replaceChildren(...data.catalog.products.map((item, index) => option(index, item.name + (item.active ? "" : " · Inactivo"))));
    select.value = String(productIndex);
  }

  function benefitEditor(product) {
    const content = make("div");
    function render() {
      content.replaceChildren(checkbox("Configurar beneficio por licencias", product.benefit, (selected) => {
        product.benefit = selected ? { minimumLicenses: 3, whiteLabel: true, annualProduct: "full", annualPlan: "full-300" } : null;
        render();
      }));
      if (!product.benefit) return;
      const benefit = product.benefit;
      const annualPlan = make("select");
      for (const entry of data.catalog.products) {
        for (const plan of entry.plans) annualPlan.append(option(entry.id + "/" + plan.id, entry.name + " · " + plan.name));
      }
      annualPlan.value = benefit.annualProduct + "/" + benefit.annualPlan;
      annualPlan.addEventListener("change", () => {
        [benefit.annualProduct, benefit.annualPlan] = annualPlan.value.split("/");
      });
      content.append(grid(
        field("Licencias mínimas", benefit.minimumLicenses, (value) => { benefit.minimumLicenses = value; }, "number"),
        labeled("Plan para evento anual", annualPlan),
        checkbox("White Label", benefit.whiteLabel, (value) => { benefit.whiteLabel = value; })
      ));
    }
    render();
    return group("Beneficio por licencias", content);
  }

  function renderProduct() {
    const product = currentProduct();
    byId("productDetails").replaceChildren(
      group("Producto", grid(
        field("Nombre", product.name, (name) => { product.name = name; renderProductChoices(); }),
        field("Identificador", product.id, (id) => { product.id = id; }),
        checkbox("Activo", product.active, (active) => { product.active = active; renderProductChoices(); }),
        checkbox("Disponible para demo", product.demo, (demo) => { product.demo = demo; }, product.id === "events")
      )),
      group("Capacidades del producto", grid(...Object.entries(data.features).map(([key, label]) =>
        checkbox(label, product.capabilities[key], (enabled) => { product.capabilities[key] = enabled; })
      ))),
      benefitEditor(product)
    );
    renderPlans();
  }

  function renderPlans() {
    const { plans } = currentProduct();
    const current = plans[planIndex];
    const select = make("select");
    const renderOptions = () => {
      select.replaceChildren(...plans.map((item, index) => option(index, item.name + (item.active ? "" : " · Inactivo"))));
      select.value = String(planIndex);
    };
    renderOptions();
    select.addEventListener("change", () => { planIndex = Number(select.value); renderPlans(); });
    const add = make("button", "Nuevo plan");
    add.addEventListener("click", () => {
      plans.push({ id: uniqueId(plans, "plan"), name: "Nuevo plan", active: true, conditions: {}, capabilities: {} });
      planIndex = plans.length - 1;
      renderPlans();
    });
    const copy = make("button", "Duplicar plan");
    copy.disabled = !current;
    copy.addEventListener("click", () => {
      plans.push({ ...structuredClone(current), id: uniqueId(plans, current.id + "-copia"), name: (current.name + " copia").slice(0, 80) });
      planIndex = plans.length - 1;
      renderPlans();
    });
    const toolbar = make("div", "", "commercial-row");
    select.disabled = !current;
    toolbar.append(labeled("Plan", select), add, copy);
    const panel = group("Planes", toolbar);
    if (current) {
      panel.append(group("Condiciones del plan", make("p", "Importes en MXN con IVA incluido."), grid(
        field("Nombre", current.name, (name) => { current.name = name; renderOptions(); }),
        field("Identificador", current.id, (id) => { current.id = id; }),
        checkbox("Activo", current.active, (active) => { current.active = active; renderOptions(); }),
        ...data.conditions.map((key) => field(fields[key], current.conditions[key], (value) => {
          if (value === "") delete current.conditions[key];
          else current.conditions[key] = value;
        }, "number"))
      )));
      const overrides = make("details");
      overrides.append(make("summary", "Excepciones de capacidades por plan"));
      overrides.append(grid(...Object.entries(data.features).map(([key, label]) => {
        const choice = make("select");
        choice.append(option("", "Heredar del producto"), option("true", "Incluir"), option("false", "Excluir"));
        choice.value = Object.hasOwn(current.capabilities, key) ? String(current.capabilities[key]) : "";
        choice.addEventListener("change", () => {
          if (!choice.value) delete current.capabilities[key];
          else current.capabilities[key] = choice.value === "true";
        });
        return labeled(label, choice);
      })));
      panel.append(overrides);
    }
    byId("planDetails").replaceChildren(panel);
  }

  function renderCatalog() {
    productIndex = Math.min(productIndex, data.catalog.products.length - 1);
    planIndex = Math.max(0, Math.min(planIndex, currentProduct().plans.length - 1));
    renderProductChoices();
    renderProduct();
    for (const id of ["saveCatalog", "addProduct", "copyProduct"]) byId(id).disabled = false;
    const currentDemo = byId("demoProduct").value;
    const demo = byId("demoProduct");
    demo.replaceChildren(...data.demoProducts.map((item) => option(item.id, item.name)));
    if (data.demoProducts.some((item) => item.id === currentDemo)) demo.value = currentDemo;
    byId("demoForm").querySelector("button").disabled = false;
    const past = data.revisions.filter((item) => item.revision !== data.revision);
    if (data.revision > 0 && !past.some((item) => item.revision === 0)) past.push({ revision: 0 });
    byId("history").hidden = past.length === 0;
    byId("revisions").replaceChildren(...past.map((item) => option(item.revision,
      item.revision === 0 ? "Catálogo inicial" : "Revisión " + item.revision + " · " + new Date(item.created_at).toLocaleString("es-MX"))));
  }

  async function updateCatalog(path, method, body, successMessage) {
    if (busy) return;
    busy = true;
    byId("saveCatalog").disabled = true;
    try {
      await request(path, method, { revision: data.revision, ...body });
      data = await request();
      renderCatalog();
      status("catalogStatus", successMessage + " Revisión " + data.revision + ".");
    } catch (error) {
      status("catalogStatus", error.message, true);
    } finally {
      busy = false;
      byId("saveCatalog").disabled = false;
    }
  }

  byId("catalogProduct").addEventListener("change", (event) => {
    productIndex = Number(event.target.value);
    planIndex = 0;
    renderProduct();
  });
  byId("addProduct").addEventListener("click", () => {
    const { products } = data.catalog;
    products.push({ id: uniqueId(products, "producto"), name: "Nuevo producto", active: true, demo: false, capabilities: {}, plans: [], benefit: null });
    productIndex = products.length - 1;
    planIndex = 0;
    renderProductChoices();
    renderProduct();
  });
  byId("copyProduct").addEventListener("click", () => {
    const product = currentProduct();
    const { products } = data.catalog;
    products.push({ ...structuredClone(product), id: uniqueId(products, product.id + "-copia"), name: (product.name + " copia").slice(0, 80), active: false });
    productIndex = products.length - 1;
    planIndex = 0;
    renderProductChoices();
    renderProduct();
  });
  byId("saveCatalog").addEventListener("click", () =>
    updateCatalog("", "PUT", { catalog: data.catalog }, "Catálogo guardado."));
  byId("restoreForm").addEventListener("submit", (event) => {
    event.preventDefault();
    updateCatalog("/restore", "POST", { restoreRevision: Number(byId("revisions").value) }, "Catálogo restaurado.");
  });
  byId("demoForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = event.currentTarget.querySelector("button");
    if (button.disabled) return;
    button.disabled = true;
    const links = byId("demoLinks");
    links.hidden = true;
    status("demoStatus", "Creando sesión…");
    try {
      const result = await request("/demo", "POST", { product: byId("demoProduct").value });
      links.replaceChildren(...Object.entries(result.links).map(([role, href]) => {
        const link = make("a", roles[role]);
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        return link;
      }));
      links.hidden = false;
      status("demoStatus", result.product.name + " · Sesión disponible hasta " + new Date(result.expiresAt).toLocaleString("es-MX") + ".");
    } catch (error) {
      status("demoStatus", error.message, true);
    } finally {
      button.disabled = false;
    }
  });

  const businessAccount = byId("businessAccount");
  const businessContracts = byId("businessContracts");
  const businessContract = byId("businessContract");
  const businessEvent = byId("businessEvent");
  const businessTerms = byId("businessTerms");
  const permissionPanel = byId("temporaryPermissions");
  const permissionForm = byId("temporaryPermissionForm");
  const permissionList = byId("temporaryPermissionList");
  const permissionSubmit = permissionForm.querySelector("button");
  let permissionTitles = new Map();
  let permissionFeatures = {};
  const standalonePanel = byId("standaloneFull");
  const standaloneForm = byId("standaloneFullForm");
  const standaloneList = byId("standaloneFullList");
  const standaloneDecks = [];
  let standaloneSubmitting = false;
  const fullDeckChoices = byId("fullDeckChoices");
  const firstFullDeck = byId("firstFullDeck");
  const selectedDecks = [];
  const seatPanel = byId("businessSeats");
  const seatForm = byId("businessSeat");
  const seatDeckChoices = byId("businessSeatDecks");
  const seatList = byId("businessSeatList");
  const selectedSeatDecks = new Set();
  const whiteLabelPanel = byId("businessWhiteLabel");
  const whiteLabelForm = byId("whiteLabelForm");
  const whiteLabelRestore = byId("whiteLabelRestore");
  const whiteLabelDisable = byId("whiteLabelDisable");
  let whiteLabelRevision = 0;
  let whiteLabelLoadedFor = "";
  let whiteLabelRequest = 0;
  let businessAccounts = [];
  let seatAssignments = [];
  let seatDeckRequest = 0;
  const businessPath = () => "/business/" + encodeURIComponent(businessAccount.value);
  const formatTime = (value) => new Date(value).toLocaleString("es-MX", { dateStyle: "medium", timeStyle: "short" });
  const formatDay = (value) => new Date(value).toLocaleDateString("es-MX", { dateStyle: "medium", timeZone: "UTC" });
  const startOfEventDate = (value) => new Date(value + "T00:00:00").toISOString();

  function accountLabel(account) {
    return account.email ? [account.name, account.email].filter(Boolean).join(" · ") : account.workspaceId;
  }

  async function refreshSeatDecks() {
    const fields = seatForm.elements;
    const assignee = fields.assigneeWorkspaceId.value;
    const startsOn = fields.startsOn.value;
    const requestId = ++seatDeckRequest;
    const submit = seatForm.querySelector("button");
    submit.disabled = true;
    selectedSeatDecks.clear();
    seatDeckChoices.replaceChildren();
    if (!assignee || !startsOn) return;
    try {
      const { decks } = await request("/business/" + encodeURIComponent(assignee) + "/decks");
      if (requestId !== seatDeckRequest) return;
      const existing = seatAssignments.find((seat) => seat.assigneeWorkspaceId === assignee && seat.startsOn === startsOn);
      seatDeckChoices.replaceChildren(...decks.map(({ id, title }) => {
        const checked = existing?.deckIds.includes(id) === true;
        if (checked) selectedSeatDecks.add(id);
        return checkbox(title, checked, (enabled) => {
          if (enabled) selectedSeatDecks.add(id);
          else selectedSeatDecks.delete(id);
          submit.disabled = selectedSeatDecks.size === 0;
        });
      }));
      if (!decks.length) seatDeckChoices.textContent = "La cuenta aún no tiene Decks propios.";
      submit.disabled = selectedSeatDecks.size === 0;
    } catch (error) {
      if (requestId === seatDeckRequest) status("businessStatus", error.message, true);
    }
  }

  function renderSeats(terms, seats) {
    seatAssignments = seats;
    const eligible = terms.filter((term) => new Date(term.endsOn) > new Date());
    seatPanel.hidden = eligible.length === 0;
    seatForm.elements.startsOn.replaceChildren(...eligible.map((term) => {
      const used = seats.filter((seat) => seat.startsOn === term.startsOn).length;
      return option(term.startsOn, term.startsOn + " · " + used + " de " + term.licenseCount + " asignadas");
    }));
    seatForm.elements.assigneeWorkspaceId.replaceChildren(option("", "Seleccionar cuenta"), ...businessAccounts.map((account) =>
      option(account.workspaceId, accountLabel(account))));
    const visible = seats.filter((seat) => eligible.some((term) => term.startsOn === seat.startsOn));
    seatList.hidden = visible.length === 0;
    seatList.replaceChildren(...visible.map((seat) => {
      const account = businessAccounts.find((candidate) => candidate.workspaceId === seat.assigneeWorkspaceId);
      const row = record(account ? accountLabel(account) : seat.assigneeWorkspaceId,
        seat.deckIds.length + (seat.deckIds.length === 1 ? " Deck" : " Decks") + " · Desde el " + formatDay(seat.startsOn));
      const edit = make("button", "Editar Decks");
      edit.addEventListener("click", () => {
        seatForm.elements.startsOn.value = seat.startsOn;
        seatForm.elements.assigneeWorkspaceId.value = seat.assigneeWorkspaceId;
        void refreshSeatDecks();
      });
      const release = make("button", "Liberar licencia");
      release.addEventListener("click", async () => {
        if (!window.confirm("¿Liberar esta licencia Business y retirar sus permisos de los Decks asignados?")) return;
        const path = businessPath();
        release.disabled = true;
        try {
          await request(path + "/seat/" + encodeURIComponent(seat.id), "DELETE");
          const next = await request(path);
          if (path !== businessPath()) return;
          renderTerms(next);
          status("businessStatus", "Licencia liberada.");
        } catch (error) {
          if (path === businessPath()) status("businessStatus", error.message, true);
        } finally {
          release.disabled = false;
        }
      });
      const actions = make("div", "", "commercial-record-actions");
      actions.append(edit, release);
      row.append(actions);
      return row;
    }));
    void refreshSeatDecks();
  }

  function renderWhiteLabel({ revision, brand, revisions }) {
    whiteLabelRevision = revision;
    whiteLabelForm.reset();
    const { name, logo, primary, accent } = whiteLabelForm.elements;
    name.value = brand?.name || "";
    primary.value = brand?.primary || "#6636dd";
    accent.value = brand?.accent || "#64e6da";
    logo.required = !brand;
    const preview = byId("whiteLabelPreview");
    if (brand) preview.src = brand.logoSrc;
    else preview.removeAttribute("src");
    preview.hidden = !brand;
    whiteLabelDisable.hidden = !brand;
    whiteLabelForm.hidden = false;
    const history = revisions.filter((entry) => entry.revision !== revision);
    whiteLabelRestore.hidden = !history.length;
    whiteLabelRestore.elements.restoreRevision.replaceChildren(...history.map((entry) =>
      option(entry.revision, (entry.name || "Marca desactivada") + " · " + formatTime(entry.createdAt))));
  }

  async function loadWhiteLabel() {
    const path = businessPath() + "/white-label";
    if (whiteLabelPanel.hidden || !whiteLabelPanel.open || whiteLabelLoadedFor === path) return;
    const requestId = ++whiteLabelRequest;
    status("whiteLabelStatus", "Cargando marca…");
    try {
      const result = await request(path);
      if (requestId !== whiteLabelRequest) return;
      whiteLabelLoadedFor = path;
      renderWhiteLabel(result);
      status("whiteLabelStatus", "");
    } catch (error) {
      if (requestId === whiteLabelRequest) status("whiteLabelStatus", error.message, true);
    }
  }

  async function updateWhiteLabel(body, message) {
    const path = businessPath() + "/white-label";
    if (path !== whiteLabelLoadedFor || whiteLabelForm.querySelector("button").disabled) return;
    const controls = [whiteLabelForm.querySelector("button"), whiteLabelDisable, whiteLabelRestore.querySelector("button")];
    controls.forEach((element) => { element.disabled = true; });
    const requestId = whiteLabelRequest;
    try {
      const result = await request(path, "PUT", body);
      if (requestId !== whiteLabelRequest) return;
      renderWhiteLabel(result);
      status("whiteLabelStatus", message);
    } catch (error) {
      if (requestId === whiteLabelRequest) status("whiteLabelStatus", error.message, true);
    } finally {
      controls.forEach((element) => { element.disabled = false; });
    }
  }

  whiteLabelPanel.addEventListener("toggle", loadWhiteLabel);
  whiteLabelForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const body = new FormData(whiteLabelForm);
    body.set("mode", "save");
    body.set("revision", String(whiteLabelRevision));
    if (!whiteLabelForm.elements.logo.files.length) body.delete("logo");
    void updateWhiteLabel(body, "Marca guardada. Se mostrará al abrir o recargar los enlaces de los Decks autorizados.");
  });
  whiteLabelDisable.addEventListener("click", () => {
    void updateWhiteLabel({ mode: "disable", revision: whiteLabelRevision }, "Marca desactivada.");
  });
  whiteLabelRestore.addEventListener("submit", (event) => {
    event.preventDefault();
    void updateWhiteLabel({ mode: "restore", revision: whiteLabelRevision,
      restoreRevision: Number(whiteLabelRestore.elements.restoreRevision.value) }, "Revisión restaurada.");
  });

  function renderRoleLinks(values) {
    const links = make("div", "", "role-links");
    for (const [role, href] of Object.entries(values)) {
      const link = make("a", roles[role]);
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      links.append(link);
    }
    return links;
  }

  function localDate(value) {
    const date = new Date(value);
    return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
  }

  function renderPermissions(permissions) {
    permissionList.hidden = !permissions.length;
    permissionList.replaceChildren(...permissions.map((permission) => {
      const expiresAt = Date.parse(permission.expiresAt);
      const active = !permission.revokedAt && expiresAt > Date.now();
      const lastDay = new Date(expiresAt - 1).toLocaleDateString("es-MX");
      const scope = permission.deckId ? "Deck " + (permissionTitles.get(permission.deckId) || permission.deckId) : "Toda la cuenta";
      const item = record(permissionFeatures[permission.capability] || permission.capability, scope + " · Hasta el " + lastDay);
      const actions = make("div", "", "commercial-record-actions");
      actions.append(recordState(permission.revokedAt ? "Retirado" : active ? "Vigente" : "Vencido", active ? "active" : "inactive"));
      if (active) {
        const button = make("button", "Retirar permiso");
        button.type = "button";
        button.addEventListener("click", () => updatePermissions(
          "/" + encodeURIComponent(permission.id), "DELETE", undefined, "Permiso retirado."
        ));
        actions.append(button);
      }
      item.append(actions);
      return item;
    }));
  }

  async function updatePermissions(suffix, method, values, message) {
    if (businessAccount.disabled || !businessAccount.value) return;
    businessAccount.disabled = true;
    permissionSubmit.disabled = true;
    status("temporaryPermissionStatus", "");
    try {
      const result = await request(businessPath() + "/temporary-permissions" + suffix, method, values);
      renderPermissions(result.permissions);
      status("temporaryPermissionStatus", message);
    } catch (error) {
      status("temporaryPermissionStatus", error.message, true);
    } finally {
      businessAccount.disabled = false;
      permissionSubmit.disabled = false;
    }
  }

  permissionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const { capability, expiresOn } = permissionForm.elements;
    const expires = new Date(expiresOn.value + "T00:00:00");
    expires.setDate(expires.getDate() + 1);
    void updatePermissions("", "POST", {
      capability: capability.value, expiresAt: expires.toISOString()
    }, "Permiso otorgado.");
  });

  function appendScheduleEditor(item, event, dateLabel) {
    if (!event.id || new Date(event.startsAt).getTime() <= Date.now()) return;
    const url = "/full/" + encodeURIComponent(businessAccount.value) + "/" + encodeURIComponent(event.id) + "/schedule";
    const editor = make("details");
    const form = make("form", "", "commercial-row");
    const feedback = make("p");
    feedback.setAttribute("role", "status");
    let { startsAt, endsAt } = event;
    const label = make("label", "Nueva fecha de inicio");
    const startInput = make("input");
    startInput.type = "date";
    startInput.required = true;
    label.append(startInput);
    const save = make("button", "Guardar fecha", "primary");
    save.type = "submit";
    form.append(label, save);
    editor.append(make("summary", "Cambiar fecha"), form);
    item.append(editor, feedback);
    editor.addEventListener("toggle", () => {
      if (!editor.open || save.disabled) return;
      startInput.value = localDate(startsAt);
      feedback.textContent = "";
    });
    form.addEventListener("submit", async (submission) => {
      submission.preventDefault();
      if (save.disabled) return;
      save.disabled = true;
      feedback.textContent = "";
      try {
        ({ startsAt, endsAt } = await request(url, "PUT", {
          startsAt: startInput.value === localDate(startsAt) ? startsAt : startOfEventDate(startInput.value),
          expectedStartsAt: startsAt, expectedEndsAt: endsAt
        }));
        dateLabel.textContent = formatTime(startsAt) + " a " + formatTime(endsAt);
        editor.open = false;
        feedback.dataset.error = "false";
        feedback.textContent = "Fecha guardada. Los enlaces siguen vigentes.";
      } catch (error) {
        feedback.dataset.error = "true";
        feedback.textContent = error.message;
      } finally {
        save.disabled = false;
      }
    });
  }

  function renderStandalone({ decks, fullPlans, fullEvents }) {
    standalonePanel.hidden = false;
    standaloneForm.hidden = !fullPlans.length;
    standaloneDecks.length = 0;
    const first = byId("standaloneFullFirst");
    first.textContent = "";
    const submit = standaloneForm.querySelector("button");
    submit.disabled = standaloneSubmitting;
    const titleById = new Map(decks.map(({ id, title }) => [id, title]));
    standaloneForm.elements.planId.replaceChildren(...fullPlans.map(({ id, name, connections, validityDays }) =>
      option(id, name + " · " + connections + " conexiones · " + validityDays + " días")));
    byId("standaloneFullDecks").replaceChildren(...decks.map(({ id, title }) => checkbox(title, false, (checked) => {
      if (checked) standaloneDecks.push(id);
      else standaloneDecks.splice(standaloneDecks.indexOf(id), 1);
      first.textContent = standaloneDecks.length ? "Deck inicial · " + titleById.get(standaloneDecks[0]) : "";
      submit.disabled = standaloneSubmitting;
    })));
    standaloneList.hidden = !fullEvents.length;
    standaloneList.replaceChildren(...fullEvents.map((event) => {
      const item = record(event.name, event.plan + " · " + event.connections + " conexiones");
      const dates = make("span", formatTime(event.startsAt) + " a " + formatTime(event.endsAt), "commercial-record-detail commercial-record-event");
      item.append(dates, renderRoleLinks(event.links));
      appendScheduleEditor(item, event, dates);
      return item;
    }));
    status("standaloneFullStatus", fullPlans.length ? ""
      : "Configura un plan Full activo con capacidad y vigencia en el catálogo.");
  }

  standaloneForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const workspaceId = businessAccount.value;
    if (standaloneSubmitting || !workspaceId) return;
    standaloneSubmitting = true;
    const submit = standaloneForm.querySelector("button");
    submit.disabled = true;
    businessAccount.disabled = true;
    try {
      const fields = standaloneForm.elements;
      const name = fields.name.value;
      await request("/full/" + encodeURIComponent(workspaceId), "POST", {
        name, planId: fields.planId.value, deckIds: [...standaloneDecks],
        startsAt: startOfEventDate(fields.eventDate.value)
      });
      standaloneForm.reset();
      renderStandalone(await request(businessPath()));
      status("standaloneFullStatus", "Evento reservado. La cuenta puede preparar sus Decks desde Home.");
    } catch (error) {
      status("standaloneFullStatus", error.message, true);
    } finally {
      standaloneSubmitting = false;
      submit.disabled = false;
      businessAccount.disabled = false;
    }
  });

  function renderTerms({ terms, decks, seats, fullPlans, fullEvents, permissions = [], permissionFeatures: features = {} }) {
    const titles = new Map(decks.map(({ id, title }) => [id, title]));
    const titleFor = (id) => titles.get(id) || id;
    permissionTitles = titles;
    permissionFeatures = features;
    permissionPanel.hidden = !Object.keys(features).length;
    if (!permissionPanel.hidden) {
      const { capability, expiresOn } = permissionForm.elements;
      capability.replaceChildren(...Object.entries(features).map(([id, label]) => option(id, label)));
      const today = new Date();
      expiresOn.min = localDate(today);
      today.setDate(today.getDate() + 6);
      expiresOn.value = localDate(today);
      permissionSubmit.disabled = false;
      renderPermissions(permissions);
    }
    selectedDecks.length = 0;
    firstFullDeck.textContent = "";
    businessTerms.hidden = !terms.length;
    businessTerms.replaceChildren(...terms.map((term) => {
      const licenses = term.licenseCount + (term.licenseCount === 1 ? " licencia" : " licencias");
      const item = record(formatDay(term.startsOn) + " al " + formatDay(term.endsOn),
        licenses + " · " + term.connectionsPerLicense + " conexiones por licencia" + (term.whiteLabel ? " · White Label incluido" : ""));
      if (term.annualPlan || term.event) {
        const eventInfo = make("div", "", "commercial-record-event");
        const plan = term.annualPlan ? term.annualPlan.name + " · " + term.annualPlan.connections + " conexiones" : "Evento Full anual";
        const actions = make("div", "", "commercial-record-actions");
        actions.append(make("span", plan, "commercial-record-detail"),
          recordState(term.event ? "Asignado" : "Disponible para asignar", term.event ? "active" : "pending"));
        eventInfo.append(actions);
        if (term.event) {
          const dates = make("span", formatTime(term.event.startsAt) + " a " + formatTime(term.event.endsAt), "commercial-record-detail");
          const eventDecks = (term.event.deckIds || [term.event.deckId]).filter(Boolean).map(titleFor).join(", ");
          eventInfo.append(dates, make("span", eventDecks || "Decks por agregar", "commercial-record-detail"));
          if (term.event.links) eventInfo.append(renderRoleLinks(term.event.links));
          appendScheduleEditor(eventInfo, term.event, dates);
        }
        item.append(eventInfo);
      } else {
        item.append(recordState("Sin evento anual incluido", "inactive"));
      }
      return item;
    }));
    const eligible = terms.filter((term) => term.annualPlan && !term.event && new Date(term.endsOn) > new Date());
    businessEvent.elements.startsOn.replaceChildren(...eligible.map((term) => option(term.startsOn, term.startsOn)));
    fullDeckChoices.replaceChildren(...decks.map(({ id, title }) => checkbox(title, false, (checked) => {
      if (checked) selectedDecks.push(id);
      else selectedDecks.splice(selectedDecks.indexOf(id), 1);
      firstFullDeck.textContent = selectedDecks.length ? "Deck inicial · " + titleFor(selectedDecks[0]) : "";
    })));
    businessEvent.hidden = !eligible.length;
    businessContracts.hidden = false;
    renderSeats(terms, seats);
    renderStandalone({ decks, fullPlans, fullEvents });
    whiteLabelPanel.hidden = !terms.some((term) => term.whiteLabel && new Date(term.endsOn) > new Date());
    void loadWhiteLabel();
  }

  businessAccount.addEventListener("change", async () => {
    businessContracts.hidden = true;
    businessEvent.hidden = true;
    standalonePanel.hidden = true;
    businessTerms.hidden = true;
    seatPanel.hidden = true;
    permissionPanel.hidden = true;
    permissionPanel.open = false;
    status("temporaryPermissionStatus", "");
    whiteLabelPanel.hidden = true;
    whiteLabelPanel.open = false;
    whiteLabelForm.hidden = true;
    whiteLabelRestore.hidden = true;
    whiteLabelLoadedFor = "";
    whiteLabelRequest += 1;
    seatDeckRequest += 1;
    status("businessStatus", "");
    if (!businessAccount.value) return;
    const path = businessPath();
    try {
      const result = await request(path);
      if (businessPath() === path) renderTerms(result);
    } catch (error) {
      if (businessPath() === path) status("businessStatus", error.message, true);
    }
  });

  function submitBusiness(form, route, values, message, method = "POST") {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const button = form.querySelector("button");
      if (button.disabled || !businessAccount.value) return;
      businessAccount.disabled = true;
      button.disabled = true;
      try {
        await request(businessPath() + route, method, values(form.elements));
        form.reset();
        renderTerms(await request(businessPath()));
        status("businessStatus", message);
      } catch (error) {
        status("businessStatus", error.message, true);
      } finally {
        businessAccount.disabled = false;
        button.disabled = form === seatForm && selectedSeatDecks.size === 0;
      }
    });
  }

  submitBusiness(businessContract, "", (fields) => ({
    startsOn: fields.startsOn.value, licenseCount: fields.licenseCount.valueAsNumber
  }), "Contrato registrado.");
  submitBusiness(businessEvent, "/event", (fields) => ({
    startsOn: fields.startsOn.value, deckIds: selectedDecks,
    startsAt: startOfEventDate(fields.eventDate.value)
  }), "Evento anual reservado. La cuenta puede preparar sus Decks desde Home.");

  seatForm.elements.startsOn.addEventListener("change", refreshSeatDecks);
  seatForm.elements.assigneeWorkspaceId.addEventListener("change", refreshSeatDecks);
  submitBusiness(seatForm, "/seat", (fields) => ({
    startsOn: fields.startsOn.value, assigneeWorkspaceId: fields.assigneeWorkspaceId.value,
    deckIds: [...selectedSeatDecks]
  }), "Licencia Business asignada a los Decks seleccionados.", "PUT");

  fetch("/api/admin/accounts", { cache: "no-store" }).then(async (response) => {
    if (!response.ok) throw new Error("No se pudieron cargar las cuentas.");
    const { accounts } = await response.json();
    businessAccounts = accounts;
    businessAccount.replaceChildren(option("", "Seleccionar cuenta"), ...accounts.map((account) => option(account.workspaceId, accountLabel(account))));
    businessAccount.disabled = false;
  }).catch((error) => status("businessStatus", error.message, true));

  request().then((result) => {
    data = result;
    renderCatalog();
  }).catch((error) => status("catalogStatus", error.message, true));
})();
