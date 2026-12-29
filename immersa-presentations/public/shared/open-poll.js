(function () {
  const drafts = new WeakMap();
  const sameRound = (active, data) => active?.responseFormat === "text"
    && active.id === data?.interactionId && active.launchedAt === data.launchedAt;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = text;
    return node;
  }

  function renderAudience(card, active, response, socket, locale, onAccepted) {
    const key = active.id + ":" + active.launchedAt;
    let draft = drafts.get(card);
    if (draft?.key !== key) {
      draft = { key, value: response?.text || "" };
      drafts.set(card, draft);
    }
    const english = locale === "en";
    const form = element("form", "", "open-poll-form");
    const label = element("label", "");
    const field = element("textarea", "");
    field.rows = 3;
    field.maxLength = 240;
    field.placeholder = english ? "Write your answer" : "Escribe tu respuesta";
    field.value = draft.value;
    label.append(element("span", english ? "Your answer" : "Tu respuesta"), field);
    const status = element("p", "", "open-poll-status");
    status.setAttribute("role", "status");
    const send = element("button", response
      ? (english ? "Update answer" : "Actualizar respuesta") : (english ? "Send answer" : "Enviar respuesta"), "primary");
    send.type = "submit";
    if (response) status.textContent = english ? "Answer received" : "Respuesta recibida";
    const update = () => {
      send.disabled = draft.sending || !field.value.trim() || field.value.trim() === response?.text;
    };
    field.addEventListener("input", () => {
      draft.value = field.value;
      update();
    });
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (send.disabled) return;
      draft.sending = true;
      field.disabled = true;
      update();
      try {
        const result = await socket.timeout(5000).emitWithAck("interaction:submit_text", {
          interactionId: active.id, launchedAt: active.launchedAt, text: field.value
        });
        if (!result?.ok) throw new Error();
        draft.sending = false;
        draft.value = result.response.text;
        onAccepted(result.response);
      } catch {
        draft.sending = false;
        status.textContent = english ? "Could not send your answer. Try again." : "No se pudo enviar. Intenta de nuevo.";
        field.disabled = false;
        update();
      }
    });
    update();
    form.append(label, send, status);
    card.replaceChildren(
      element("h2", english ? "Open question" : "Pregunta abierta"),
      element("p", (english && active.en?.prompt) || active.prompt),
      form
    );
  }

  function withAnswer(active, results, update) {
    if (!sameRound(active, update)) return results;
    const baseline = sameRound(active, results) ? results : { ...update, responseFormat: "text", answers: [] };
    const answers = baseline.answers.slice();
    const index = answers.findIndex(answer => answer.id === update.answer.id);
    if (index >= 0) answers[index] = update.answer;
    else answers.push(update.answer);
    return { ...baseline, answers, totalResponses: update.totalResponses };
  }

  function renderController(panel, active, results, socket) {
    const current = sameRound(active, results) ? results : null;
    const scroll = panel.querySelector(".open-poll-inbox")?.scrollTop || 0;
    const heading = element("div", "", "interaction-panel-heading");
    heading.append(element("span", "Pregunta abierta"), element("h2", active.prompt));
    const total = current?.totalResponses || 0;
    const count = element("p", total === 1 ? "1 respuesta" : total + " respuestas");
    const list = element("div", "", "open-poll-inbox");
    const round = { interactionId: active.id, launchedAt: active.launchedAt };
    for (const answer of current?.answers || []) {
      const row = element("div", "", "open-poll-answer");
      const projected = answer.revision === current.projectedRevision;
      const project = element("button", projected ? "Quitar de Pantalla" : "Proyectar");
      project.type = "button";
      project.setAttribute("aria-pressed", String(projected));
      project.addEventListener("click", () => socket.emit("interaction:project_text", {
        ...round, revision: projected ? null : answer.revision
      }));
      row.append(element("p", answer.text), project);
      list.appendChild(row);
    }
    const actions = element("div", "", "interaction-panel-actions");
    if (current?.projectedRevision && !current.answers.some(answer => answer.revision === current.projectedRevision)) {
      const hide = element("button", "Quitar de Pantalla");
      hide.type = "button";
      hide.addEventListener("click", () => socket.emit("interaction:project_text", { ...round, revision: null }));
      actions.appendChild(hide);
    }
    const close = element("button", "Cerrar encuesta");
    close.type = "button";
    close.addEventListener("click", () => socket.emit("interaction:close", round));
    actions.appendChild(close);
    panel.replaceChildren(heading, count, list, actions);
    list.scrollTop = scroll;
  }

  function renderScreen(overlay, results, locale) {
    const question = (locale === "en" && results.en?.prompt) || results.prompt;
    overlay.replaceChildren(element("h2", question));
    if (results.selectedText) overlay.appendChild(element("blockquote", results.selectedText, "open-poll-projected"));
  }

  window.ImmersaOpenPoll = { renderAudience, withAnswer, renderController, renderScreen };
})();
