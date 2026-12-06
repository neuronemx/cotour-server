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
    if (body !== undefined) {
      options.headers = { "Content-Type": "application/json" };
      options.body = JSON.stringify(body);
    }
    const response = await fetch(endpoint + path, options);
    const result = await response.json();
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
  const businessContract = byId("businessContract");
  const businessEvent = byId("businessEvent");
  const businessTerms = byId("businessTerms");
  const fullDeckChoices = byId("fullDeckChoices");
  const firstFullDeck = byId("firstFullDeck");
  const selectedDecks = [];
  const businessPath = () => "/business/" + encodeURIComponent(businessAccount.value);
  const formatTime = (value) => new Date(value).toLocaleString("es-MX");

  function renderTerms({ terms, decks }) {
    const titles = new Map(decks.map(({ id, title }) => [id, title]));
    const titleFor = (id) => titles.get(id) || id;
    selectedDecks.length = 0;
    firstFullDeck.textContent = "";
    businessTerms.hidden = !terms.length;
    businessTerms.replaceChildren(...terms.map((term) => {
      const full = term.annualPlan ? term.annualPlan.name + " · " + term.annualPlan.connections + " conexiones" : "Sin evento anual incluido";
      const assignment = term.event
        ? " · Asignado del " + formatTime(term.event.startsAt) + " al " + formatTime(term.event.endsAt)
          + " · " + (term.event.deckIds || [term.event.deckId]).map(titleFor).join(", ")
        : term.annualPlan ? " · Disponible para asignar" : "";
      const item = make("li", term.startsOn + " a " + term.endsOn + " · " + term.licenseCount + " licencias · "
        + term.connectionsPerLicense + " conexiones por licencia" + (term.whiteLabel ? " · White Label incluido" : "")
        + " · " + full + assignment);
      if (term.event?.links) {
        const links = make("div", "", "role-links");
        for (const [role, href] of Object.entries(term.event.links)) {
          const link = make("a", roles[role]);
          link.href = href;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          links.append(link);
        }
        item.append(links);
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
    businessEvent.hidden = !(eligible.length && decks.length);
    businessContract.hidden = false;
  }

  businessAccount.addEventListener("change", async () => {
    businessContract.hidden = true;
    businessEvent.hidden = true;
    businessTerms.hidden = true;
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

  function submitBusiness(form, route, values, message) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const button = form.querySelector("button");
      if (button.disabled || !businessAccount.value) return;
      businessAccount.disabled = true;
      button.disabled = true;
      try {
        await request(businessPath() + route, "POST", values(form.elements));
        form.reset();
        renderTerms(await request(businessPath()));
        status("businessStatus", message);
      } catch (error) {
        status("businessStatus", error.message, true);
      } finally {
        businessAccount.disabled = false;
        button.disabled = false;
      }
    });
  }

  submitBusiness(businessContract, "", (fields) => ({
    startsOn: fields.startsOn.value, licenseCount: fields.licenseCount.valueAsNumber
  }), "Contrato registrado.");
  submitBusiness(businessEvent, "/event", (fields) => ({
    startsOn: fields.startsOn.value, deckIds: selectedDecks,
    startsAt: new Date(fields.startsAt.value).toISOString(), endsAt: new Date(fields.endsAt.value).toISOString()
  }), "Evento anual asignado. Usa los enlaces de esta sala a partir del horario reservado.");

  fetch("/api/admin/accounts", { cache: "no-store" }).then(async (response) => {
    if (!response.ok) throw new Error("No se pudieron cargar las cuentas.");
    const { accounts } = await response.json();
    businessAccount.replaceChildren(option("", "Seleccionar cuenta"), ...accounts.map((account) =>
      option(account.workspaceId, account.email ? account.name + " · " + account.email : account.workspaceId)));
    businessAccount.disabled = false;
  }).catch((error) => status("businessStatus", error.message, true));

  request().then((result) => {
    data = result;
    renderCatalog();
  }).catch((error) => status("catalogStatus", error.message, true));
})();
