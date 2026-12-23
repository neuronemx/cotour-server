const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");

test("role clients consume the unified presentation close event", () => {
  const runtime = read("public/shared/presentation-completion.js");
  assert.match(runtime, /presentation:closed/);
  assert.match(runtime, /presenter: "\/presentacion-completada"/);
  assert.match(runtime, /stage: "\/operacion-finalizada"/);
  assert.match(runtime, /audience: "\/gracias-por-participar"/);
  assert.match(runtime, /screen: "\/presentacion-finalizada"/);
  for (const file of ["public/presenter/index.html", "public/stage/index.html", "public/screen/index.html"]) {
    assert.match(read(file), /presentation-completion\.js\?v=[234]/);
  }
  assert.match(read("public/audience/index.html"), /presentation-completion\.js\?v=5/);
});

test("Speaker completion shows the promised basic summary and Metrics CTA", () => {
  const speaker = read("public/completion/speaker.html");
  assert.match(speaker, /Tiempo en vivo/);
  assert.match(speaker, /Asistencia/);
  assert.match(speaker, /Actividad general/);
  assert.match(speaker, /data-metrics-link/);
  assert.match(speaker, /SPEAKER PRO/);
  assert.match(speaker, /Logo-Immersa\.png\?v=2/);
  assert.doesNotMatch(speaker, /brand-mark/);
  assert.doesNotMatch(speaker, /beneficios y cupones|próximas campañas/);
  assert.match(read("public/home/home.js"), /requestedTab === "metrics"/);
});

test("Público completion links to the Immersa website and auth still supports signup mode", () => {
  assert.match(read("public/completion/audience.html"), /href="https:\/\/www\.immersalive\.com\/">Crear mi cuenta gratis<\/a>/);
  assert.match(read("public/auth/auth.js"), /mode"\) === "signup"\) setCreateMode\(true\)/);
});

test("server exposes distinct completion landings and inactivity uses unified closure", () => {
  const server = read("server.js");
  assert.match(server, /\/presentacion-completada/);
  assert.match(server, /\/gracias-por-participar/);
  assert.match(server, /\/presentacion-finalizada/);
  assert.match(server, /\/operacion-finalizada/);
  assert.match(server, /finishInactive\(context\)/);
  assert.match(server, /emitClosed\(context, await presentationCompletionFor/);
});

test("a branded audience receives its own completion even without a recording", () => {
  const vm = require("node:vm");
  const logoSrc = "data:image/webp;base64,QUJD";
  let record;
  let closed;
  let destination;
  const window = {
    document: { querySelector: () => ({ alt: "Marca de prueba", getAttribute: () => logoSrc }) },
    getComputedStyle: () => ({ getPropertyValue: (name) => name === "--brand-primary" ? "#1453ab" : "#ffffff" }),
    sessionStorage: { setItem: (_key, value) => { record = JSON.parse(value); } },
    location: { replace: (url) => { destination = url; } },
    setTimeout: (callback) => callback()
  };
  vm.runInNewContext(read("public/shared/presentation-completion.js"), { window });
  window.ImmersaPresentationCompletion.create({
    role: "audience",
    socket: { on: (event, callback) => { if (event === "presentation:closed") closed = callback; } }
  });
  closed({ recorded: false });
  assert.equal(destination, "/gracias-por-participar#marca");
  assert.deepEqual(record.brand, {
    name: "Marca de prueba", logoSrc, primary: "#1453ab", accent: "#ffffff"
  });
});

test("an unbranded audience receives the exit page even without a recording", () => {
  const vm = require("node:vm");
  let closed, destination;
  const window = {
    document: { querySelector: () => null },
    sessionStorage: { setItem: () => {} },
    location: { replace: url => { destination = url; } },
    setTimeout: callback => callback()
  };
  vm.runInNewContext(read("public/shared/presentation-completion.js"), { window });
  window.ImmersaPresentationCompletion.create({
    role: "audience",
    socket: { on: (event, callback) => { if (event === "presentation:closed") closed = callback; } }
  });
  closed({ recorded: false });
  assert.equal(destination, "/gracias-por-participar");
});
