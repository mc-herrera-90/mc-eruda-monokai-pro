eruda.init({
  container: document.querySelector("#console"),
  tool: ["console"],
  inline: true,
  useShadowDom:false,
  autoScale: true
});

eruda.show();
eruda.scale(1.2);


// Ajuste de la pestaña consola
const console = eruda.get("console");


// guardar originales
const originalLog = console.log;

// override limpio
console.log = function (...args) {
  originalLog.apply(console, args);
  return undefined;
};

console.config.set('asyncRender', false);       
console.config.set('jsExecution', true);       // Permitir o no la ejecución de JS interactivo
console.config.set('catchGlobalErr', true)
console.config.set('overrideConsole', false)
console.config.set('displayExtraInfo', false)
console.config.set('displayUnenumerable', false)
console.config.set('displayGetterVal', true)

// Establecer tema
eruda.util.evalCss.setTheme('Monokai Pro')

// Remover
eruda.remove("settings") // Pestaña settings

// Ajustes de la pestaña info
/* const info = eruda.get("info");
info.clear()
info.add('usuario', 'Marco');
info.add('modo', 'desarrollo');
 */

// El selector cuando esta habilitado settings
// const conf = eruda.get('settings');

// Guardar el config original del tema
// const themeCfg = conf._settings.find(s => s.key === 'theme').config;

// Ahora sí limpiar
// conf.clear();

// Crear solo el selector
/*
conf.select(
  themeCfg,
  'theme',
  'Tema',
  [
    'Atom One Light',
    'Monokai Pro'
  ]
);
*/

const prompt = document.getElementById("prompt");

function execute(code) {

  const textarea = document.querySelector(".eruda-js-input textarea");
  const execute = document.querySelector(".eruda-execute");
  textarea.value = code;

  textarea.dispatchEvent(new Event("input", {
    bubbles: true
  }));

  execute.click();

  setTimeout(() => {

    const logs = document.querySelector(".eruda-logs-container");

    if (!logs) return;

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          logs.scrollTop = logs.scrollHeight;
        });
    });

  }, 30);
}


window.addEventListener("message", (event) => {
  const { type, code } = event.data || {};

  if (type === "run") {
    try {
      console.clear();
      // ejecuta como lo hace tu input de eruda
      execute(code);
    } catch (err) {
      console.error(err);
    }
  }

  if (type === "clear") {
    console.clear();
  }
});

// Listener para ejecutar lo de mi prompt (textarea) al presionar enyer
prompt.addEventListener("keydown", e => {

  if (e.key !== "Enter") return;
  if (e.key === "Enter") {
    e.preventDefault();
  }

  execute(prompt.value.trim());

  prompt.value = "";

});


// Notificación
const observer = new MutationObserver(() => {
  const el = document.querySelector('.eruda-notification');

  if (!el) return;

  if (el.textContent.includes("Copied")) {
    el.textContent = "Copiado ✔";

    // 👇 ESTILOS PRO (solo añadidos)
    el.style.cssText = `
      position: fixed;
      top: 0;
      right: 0;
      z-index: 999999;
      height: 48px;

      background: rgba(25, 25, 25, 0.92);
      color: #00ff88;

      padding: 10px 14px;

      font-family: ui-monospace, monospace;
      font-size: 13px;
      letter-spacing: 0.3px;

      box-shadow:
        0 10px 25px rgba(0,0,0,0.35),
        0 0 0 1px rgba(0,255,136,0.2);

      backdrop-filter: blur(8px);

      display: flex;
      align-items: center;

      opacity: 1;
      transform: translateY(0);

      transition: all .25s ease;

      pointer-events: none;
    `;

    // reset visual para que pueda reaparecer siempre
    el.style.opacity = "1";

    clearTimeout(el._t);

    el._t = setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(-10px)";
    }, 800);
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});