(() => {
  const panel = document.getElementById("homeFullEvents");
  if (!panel) return;
  const list = document.getElementById("homeFullEventsList");
  const path = "/api/account/commercial/full";
  const formatter = new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: "short" });
  const labels = { speaker: "Speaker", stage: "Stage", screen: "Pantalla", audience: "Público" };
  let requestCount = 0;

  function node(tag, text) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    return element;
  }

  async function request(url, body) {
    const response = await fetch(url, body === undefined ? { cache: "no-store" } : {
      method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "No se pudo guardar la preparación del evento.");
    return result;
  }

  function roleLinks(paths) {
    const links = node("div");
    links.className = "home-full-links";
    for (const [role, title] of Object.entries(labels)) {
      const link = node("a", title);
      link.href = paths[role];
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      links.append(link);
    }
    return links;
  }

  function showEvent(event, decks) {
    const section = node("section");
    section.className = "home-full-event";
    const heading = node("h3", event.name);
    const starts = new Date(event.startsAt);
    const ends = new Date(event.endsAt);
    let period = formatter.format(starts) + " a " + formatter.format(ends);
    if (event.eventDate) {
      const dates = new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeZone: event.timeZone });
      period = event.eventDays === 1 ? dates.format(starts)
        : dates.format(starts) + " al " + dates.format(new Date(ends.getTime() - 1));
    }
    section.append(heading, node("p", period), node("h4", "Evento oficial"), roleLinks(event.links));
    if (event.rehearsalLinks) {
      const rehearsal = node("details");
      rehearsal.className = "home-full-rehearsal";
      rehearsal.append(node("summary", "Ensayo privado"), roleLinks(event.rehearsalLinks));
      section.append(rehearsal);
    } else if (event.preparesAt) {
      const preparation = new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeZone: event.timeZone });
      section.append(node("p", "Preparación y ensayo a partir del " + preparation.format(new Date(event.preparesAt)) + "."));
      return section;
    }
    const form = node("form");
    const fieldset = node("fieldset");
    fieldset.append(node("legend", "Decks del evento"));
    const selected = new Set(event.deckIds);
    const initial = node("select");
    const initialLabel = node("label", "Deck inicial ");
    initialLabel.append(initial);
    initialLabel.hidden = event.started;
    const active = event.started ? event.deckId : null;
    const candidates = new Map(decks.map(({ id, title }) => [id, title]));
    for (const id of selected) {
      if (!candidates.has(id)) candidates.set(id, id);
    }
    function renderInitial(id) {
      initial.replaceChildren(new Option("Elegir en Speaker o Stage", ""), ...[...selected]
        .map((key) => new Option(candidates.get(key), key)));
      initial.value = selected.has(id) ? id : "";
    }
    if (!candidates.size) fieldset.append(node("p", "Sube un Deck en Home. Cuando esté listo, aparecerá aquí."));
    for (const [id, title] of candidates) {
      const label = node("label");
      const checkbox = node("input");
      checkbox.type = "checkbox";
      checkbox.checked = selected.has(id);
      checkbox.disabled = id === active || id === event.rehearsalDeckId;
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) selected.add(id);
        else selected.delete(id);
        renderInitial(initial.value);
      });
      const state = id === active ? " (activo)" : id === event.rehearsalDeckId ? " (en ensayo)" : "";
      label.append(checkbox, document.createTextNode(" " + title + state));
      fieldset.append(label);
    }
    renderInitial(event.deckId);
    const save = node("button", "Guardar Decks");
    save.type = "submit";
    save.disabled = !candidates.size;
    const status = node("p");
    status.setAttribute("role", "status");
    form.append(fieldset, initialLabel, save, status);
    form.addEventListener("submit", async (submit) => {
      submit.preventDefault();
      if (save.disabled) return;
      save.disabled = fieldset.disabled = initial.disabled = true;
      try {
        const updated = await request(path + "/" + encodeURIComponent(event.id) + "/decks", {
          deckIds: [...selected], initialDeckId: initial.value || null, revision: event.revision
        });
        const next = showEvent(updated, decks);
        next.querySelector("[role=status]").textContent = "Decks guardados.";
        section.replaceWith(next);
      } catch (error) {
        status.textContent = error.message;
        status.dataset.error = "true";
      } finally {
        save.disabled = fieldset.disabled = initial.disabled = false;
      }
    });
    section.append(form);
    return section;
  }

  async function load() {
    const sequence = ++requestCount;
    try {
      const { events, decks } = await request(path);
      if (sequence !== requestCount) return;
      panel.hidden = !events.length;
      list.replaceChildren(...events.map((event) => showEvent(event, decks)));
    } catch {
      if (sequence === requestCount && !panel.hidden) {
        list.replaceChildren(node("p", "No se pudieron cargar tus eventos Full."));
      }
    }
  }

  panel.addEventListener("toggle", () => {
    if (panel.open) void load();
  });
  document.getElementById("homeFullRefresh").addEventListener("click", load);
  if (location.hash === "#homeFullEvents") panel.open = true;
  else void load();
})();
