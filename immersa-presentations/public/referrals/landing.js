(() => {
  const mode = document.currentScript?.dataset.referralMode;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function readStorage(storage, key) {
    try { return window[storage].getItem(key) || ""; } catch (_error) { return ""; }
  }

  function writeStorage(storage, key, value) {
    try { window[storage].setItem(key, value); } catch (_error) {}
  }

  async function request(path, body) {
    const options = { cache: "no-store" };
    if (body) {
      options.method = "POST";
      options.headers = { "Content-Type": "application/json" };
      options.body = JSON.stringify(body);
    }
    const response = await fetch(path, options);
    if (!response.ok) throw new Error((await response.json().catch(() => null))?.error || "Referidos no está disponible.");
    return response.json();
  }

  function image(url, className) {
    const photo = element("img", "", className);
    photo.alt = "";
    photo.referrerPolicy = "no-referrer";
    photo.addEventListener("error", () => photo.remove());
    photo.src = url;
    return photo;
  }

  function registration(profile, proof, newTab = false) {
    const form = element("form", "", "referral-registration");
    form.action = "/referidos/registro";
    form.method = "post";
    if (newTab) {
      form.target = "_blank";
      form.rel = "noopener";
    }
    const input = element("input");
    input.type = "hidden";
    input.name = proof ? "proof" : "alias";
    input.value = proof || profile.alias;
    const button = element("button", "Crear mi cuenta gratis", "referral-primary");
    button.type = "submit";
    form.append(input, button);
    if (newTab) form.addEventListener("submit", () => {
      document.dispatchEvent(new CustomEvent("immersa:pulse-action", { detail: { kind: "referral", immediate: true } }));
    });
    return form;
  }

  function card(profile, { proof, onClose, newTab } = {}) {
    const section = element("section", "", "referral-card");
    section.setAttribute("aria-label", "Invitación a IMMERSA");
    const identity = element("div", "", "referral-identity");
    if (profile.photoUrl) identity.append(image(profile.photoUrl, "referral-avatar"));
    identity.append(element("span", profile.publicName));
    const title = element(onClose ? "h2" : "h1", profile.title);
    const message = element("p", profile.message, "referral-message");
    const content = element("div", "", "referral-copy");
    content.append(title, message);
    if (profile.benefit) content.append(element("p", profile.benefit, "referral-gift"));
    content.append(registration(profile, proof, newTab));
    section.append(identity, content);
    if (profile.imageUrl) section.append(image(profile.imageUrl, "referral-promotion"));
    if (onClose) {
      const close = element("button", "×", "referral-close");
      close.type = "button";
      close.setAttribute("aria-label", "Cerrar invitación");
      close.addEventListener("click", onClose);
      section.prepend(close);
    }
    return section;
  }

  function speaker(socket) {
    const toolbar = document.querySelector(".stream-area .top-actions");
    if (!toolbar) return;
    const button = element("button", "", "referral-speaker");
    const star = element("span", "★");
    star.setAttribute("aria-hidden", "true");
    button.append(star, element("span", "Referir"));
    button.type = "button";
    button.hidden = true;
    const status = element("span", "", "referral-speaker-status");
    status.setAttribute("role", "status");
    button.setAttribute("aria-pressed", "false");
    toolbar.prepend(button, status);

    function busy(value) {
      button.disabled = value;
    }
    button.addEventListener("click", () => {
      status.textContent = "";
      busy(true);
      socket.emit("referrals:set-active", button.getAttribute("aria-pressed") !== "true");
    });
    socket.on("referrals:speaker", state => {
      busy(false);
      button.hidden = !state.available;
      button.setAttribute("aria-pressed", String(Boolean(state.active)));
      button.title = state.active ? "Ocultar invitación en Público" : "Invitar al Público a crear una cuenta";
    });
    socket.on("referrals:refresh-speaker", () => socket.emit("referrals:speaker-state"));
    socket.on("referrals:error", message => {
      busy(false);
      status.textContent = message;
    });
    socket.on("disconnect", () => busy(true));
  }

  function audience(socket) {
    const viewer = document.getElementById("viewer");
    if (!viewer) return null;
    const slot = element("aside", "", "referral-slot");
    slot.setAttribute("aria-label", "Invitación de referido");
    slot.hidden = true;
    viewer.prepend(slot);

    let invite = null;
    let expanded = false;
    let pendingAutoOpen = false;
    let priority = false;
    let restorePanel = false;
    let storageDismissed = "";
    const competingUi = [
      ["#qnaComposer", node => !node.classList.contains("hidden")],
      ["#audienceWelcome", node => node.open],
      ["#liveShopAudience", node => node.classList.contains("is-open") || node.querySelector("[data-shop-coupon]:not([hidden])")],
      ["#speakerProfilePanel", node => node.getAttribute("aria-hidden") === "false"]
    ];
    const dismissed = () => invite && (storageDismissed === invite.id || readStorage("localStorage", "immersa:referral-dismissed:" + invite.id));
    const setHeight = () => viewer.style.setProperty("--referral-height", slot.hidden ? "0px" : slot.offsetHeight + "px");
    if (window.ResizeObserver) new ResizeObserver(setHeight).observe(slot);

    function track(event) {
      void request("/api/referidos/sesion", { proof: invite.proof, event }).catch(() => {});
    }

    function close() {
      storageDismissed = invite.id;
      writeStorage("localStorage", "immersa:referral-dismissed:" + invite.id, "1");
      expanded = false;
      render();
      slot.querySelector("button")?.focus({ preventScroll: true });
    }

    function render() {
      const blocked = priority || competingUi.some(([selector, visible]) => {
        const node = document.querySelector(selector);
        return node && visible(node);
      });
      if (!invite || blocked) {
        if (expanded) restorePanel = true;
        expanded = false;
        slot.hidden = true;
        setHeight();
        return;
      }
      let firstOpen = false;
      if (pendingAutoOpen) {
        pendingAutoOpen = false;
        firstOpen = !dismissed();
        expanded = firstOpen;
      } else if (restorePanel) {
        expanded = !dismissed();
      }
      restorePanel = false;
      slot.hidden = false;
      if (expanded) {
        slot.replaceChildren(card(invite.profile, { proof: invite.proof, onClose: close, newTab: true }));
        if (firstOpen) track("impression");
      } else {
        const button = element("button", invite.profile.buttonText, "referral-reopen");
        button.type = "button";
        button.addEventListener("click", () => {
          expanded = true;
          render();
          slot.querySelector(".referral-close")?.focus({ preventScroll: true });
          track("impression");
          track("reopen");
        });
        slot.replaceChildren(button);
      }
      setHeight();
    }

    const changes = new MutationObserver(() => { if (invite) render(); });
    for (const [selector] of competingUi) {
      const node = document.querySelector(selector);
      if (node) changes.observe(node, { attributes: true, attributeFilter: ["class", "hidden", "open", "aria-hidden"], subtree: selector === "#liveShopAudience" });
    }
    socket.on("referrals:priority", active => {
      priority = active;
      if (invite) render();
    });
    socket.on("referrals:invitation", next => {
      if (next?.id === invite?.id) {
        if (next && JSON.stringify(next.profile) !== JSON.stringify(invite.profile)) {
          invite = next;
          render();
        }
        return;
      }
      invite = next;
      expanded = false;
      restorePanel = false;
      pendingAutoOpen = Boolean(next);
      render();
    });
    socket.on("referrals:refresh-invitation", () => socket.emit("referrals:refresh"));
    return { get proof() { return invite?.proof || ""; } };
  }

  async function publicLanding() {
    const mount = document.querySelector("[data-referral-page]");
    const alias = location.pathname.split("/").pop();
    try {
      const profile = await request("/api/referidos/externo/" + encodeURIComponent(alias));
      mount.replaceChildren(card(profile));
      document.title = "Invitación de " + profile.publicName + " · IMMERSA";
    } catch (error) {
      mount.replaceChildren(element("h1", error.message));
    }
  }

  async function completion() {
    const hash = new URLSearchParams(location.hash.slice(1)).get("referencia");
    if (hash) {
      history.replaceState({ ...history.state, referralProof: hash }, "", location.pathname + location.search);
    }
    const proof = hash || history.state?.referralProof;
    if (!proof) return;
    try {
      const profile = await request("/api/referidos/sesion", { proof });
      const host = document.querySelector(".completion");
      if (!host) return;
      host.classList.add("referral-completion");
      host.prepend(card(profile, { proof }));
      host.querySelector(".actions")?.setAttribute("hidden", "");
    } catch (_error) {}
  }

  async function account(welcome = false) {
    const state = await request("/api/referidos/cuenta").catch(() => null);
    if (!state) return;
    if (welcome) {
      const container = document.querySelector("[data-referral-benefit]");
      if (state.benefit) {
        container.querySelector("p").textContent = state.benefit;
        container.hidden = false;
      }
      return;
    }
    const profileButton = document.getElementById("profileButton");
    const accountZone = document.querySelector(".account-zone");
    const planUsage = document.getElementById("planUsage");
    if (state.referrer && accountZone && planUsage) {
      const star = element("span", "★", "referral-star");
      star.title = "Miembro del programa de referidos IMMERSA";
      star.setAttribute("aria-label", star.title);
      accountZone.append(star);
      const link = element("a", "Referidos", "referral-account-link");
      link.href = "/referidos/mis-referidos";
      planUsage.append(link);
    }
    if (state.benefit && profileButton) {
      const link = element("a", "Mi Regalo", "header-pill account-profile-button referral-home-link");
      link.href = "/referidos/beneficio";
      profileButton.before(link);
    }
  }

  window.ImmersaReferrals = { speaker, audience };
  const ready = { public: publicLanding, completion, home: () => account(), welcome: () => account(true) }[mode];
  if (ready) document.addEventListener("DOMContentLoaded", ready, { once: true });
})();
