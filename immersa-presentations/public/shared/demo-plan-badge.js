(function installDemoPlanBadge(global) {
  const labels = { FREE: "Plan Gratis", SPEAKER: "Plan Speaker", SPEAKER_PRO: "Plan Speaker Pro" };

  function update(root, slide, manifest) {
    if (!root) return;
    let badge = root.querySelector(":scope > .immersa-demo-plan-badge");
    const isPublishedDemo = manifest?.systemDemo?.role === "published";
    const mode = (global.IMMERSA_ROLE_OPEN || global.IMMERSA_PUBLIC_OPEN)?.commercialDemo;
    const label = mode ? "Demo · " + mode.name : labels[String(slide?.planLevel || "")];
    if (!isPublishedDemo || !label) {
      badge?.remove();
      return;
    }
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "immersa-demo-plan-badge";
      badge.setAttribute("aria-label", "Función disponible desde el plan");
      root.appendChild(badge);
    }
    badge.textContent = label;
    if (mode) {
      badge.setAttribute("aria-label", label);
      delete badge.dataset.plan;
    } else {
      badge.dataset.plan = String(slide.planLevel);
    }
  }

  global.ImmersaDemoPlanBadge = { update };
})(window);
