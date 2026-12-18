const $ = s => document.querySelector(s);
const ahora = new Date();
const hoy = ahora.getMonth() === 11 && ahora.getDate() >= 16 && ahora.getDate() <= 24 ? ahora.getDate() : null;
let dia = hoy || 16, vista = hoy ? "leer" : "hoy", letra = 20;
let contadores = {};
try { letra = +localStorage.getItem("letra") || 20; } catch {}
try {
  if (!hoy) {
    dia = +(localStorage.getItem("dia")) || dia;
    vista = localStorage.getItem("vista") || vista;
  }
  contadores = JSON.parse(localStorage.getItem("contadores") || "{}");
} catch {}
if (!hoy) vista = "hoy";
dia = Math.min(24, Math.max(16, dia));

const titulo = t => `<h2>${t}</h2>`;
const parrafo = (t, clase = "") => t ? `<p class="${clase}">${t}</p>` : `<p class="falta">Falta agregar este texto en datos/textos.js</p>`;
const repetir = (n, nombre) => {
  const estado = contadores[dia]?.[nombre] || [];
  return `<div class="cuentas ${estado.length >= n ? "completa" : ""}" role="group" aria-label="${nombre}, ${n} repeticiones">${Array.from({length:n}, (_, i) => {
    const marcada = estado.includes(i + 1);
    return `<button class="cuenta" aria-label="${nombre}: repetición ${i+1} de ${n}" aria-pressed="${marcada}" data-prayer="${nombre}" data-count="${i+1}">${i+1}<span class="sr-only">${marcada ? ", completada" : ""}</span></button>`;
  }).join("")}</div>`;
};
const rezo = r => `<h3>${r.nombre}</h3>${parrafo(r.lector)}${parrafo(r.todos, "todos")}`;
const turno = d => TURNOS.find(t => t.dia === d) || {};
const tarjeta = d => {
  const t = turno(d);
  const hoyEtiqueta = d === hoy ? `<span class="tarjeta-hoy">Hoy</span>` : "";
  const lugar = t.lugar || "Lugar por confirmar";
  const hora = t.hora || "Hora por confirmar";
  return `<div class="tarjeta ${d === hoy ? "actual" : ""}"><div class="tarjeta-fecha"><strong>${d} de diciembre</strong><span>Día ${d-15}</span>${hoyEtiqueta}</div><strong class="tarjeta-lugar">${lugar}</strong><span>${hora}</span>${t.direccion ? `<span>${t.direccion}</span>` : ""}</div>`;
};

const absoluto = path => new URL(path, location.origin).href;
for (const meta of [
  ["og:url", absoluto(location.pathname)],
  ["og:image", absoluto("/compartir/novenas-1200x630.png")],
  ["og:image:secure_url", absoluto("/compartir/novenas-1200x630.png")],
  ["twitter:image", absoluto("/compartir/novenas-1200x630.png")]
]) {
  const [property, content] = meta;
  let tag = document.querySelector(`meta[property="${property}"], meta[name="${property}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(property.startsWith("og:") ? "property" : "name", property);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function lectura() {
  const N = NOVENA;
  const villancico = N.villancicos[(dia - 16) % N.villancicos.length];
  const letraVillancico = villancico
    ? titulo("Villancico")
      + `<h3 class="nombre-villancico">${villancico.titulo}</h3>`
      + villancico.letra.split("\n\n").map(estrofa => `<p class="estrofa-villancico">${estrofa}</p>`).join("")
    : titulo("Villancico") + parrafo("Letra pendiente de agregar.", "falta");
  return titulo(`Día ${dia-15}: oración del día`) + parrafo(N.consideraciones[dia-16])
    + titulo("Oración para todos los días") + parrafo(N.todosLosDias)
    + rezo(N.gloria) + repetir(3, "Gloria")
    + titulo("Oración a la Santísima Virgen") + parrafo(N.virgen)
    + rezo(N.avemaria) + repetir(3, "Avemaría")
    + titulo("Oración a San José") + parrafo(N.sanJose)
    + rezo(N.padrenuestro) + rezo(N.avemaria) + rezo(N.gloria)
    + titulo("Gozos")
    + N.gozos.map((g, i) => parrafo(`${i+1}. ${g}`) + parrafo(N.estribillos[i % N.estribillos.length], "coro")).join("")
    + titulo("Oración al Niño Jesús") + parrafo(N.ninoJesus)
    + letraVillancico;
}

function pintar() {
  $("#velas").innerHTML = [16,17,18,19,20,21,22,23,24].map(d => `<button class="vela ${d <= dia ? "encendida" : ""}" data-dia="${d}" aria-pressed="${d === dia}" aria-label="${d} de diciembre">${d}</button>`).join("");
  document.querySelectorAll("nav [data-vista]").forEach(b => b.setAttribute("aria-current", b.dataset.vista === vista ? "page" : "false"));
  $("#contenido").innerHTML =
    vista === "leer" ? lectura() :
    vista === "turnos" ? titulo("Turnos") + [16,17,18,19,20,21,22,23,24].map(tarjeta).join("") :
    hoy ? titulo("La novena de hoy") + tarjeta(dia) + `<button class="boton" data-vista="leer">Empezar a leer</button>` :
    titulo("La novena aún no comienza") + `<p class="estado-temporada">La novena se reza del 16 al 24 de diciembre.</p>` + tarjeta(dia);
  document.documentElement.style.setProperty("--letra", letra + "px");
  try {
    localStorage.setItem("dia", dia);
    localStorage.setItem("vista", vista);
  } catch {}
}

async function despierta() { try { await navigator.wakeLock.request("screen"); } catch {} }

document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.classList.contains("cuenta")) {
    const marcada = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", marcada);
    const nombre = b.dataset.prayer;
    const count = +b.dataset.count;
    contadores[dia] ||= {};
    contadores[dia][nombre] ||= [];
    contadores[dia][nombre] = marcada
      ? [...new Set([...contadores[dia][nombre], count])]
      : contadores[dia][nombre].filter(n => n !== count);
    try { localStorage.setItem("contadores", JSON.stringify(contadores)); } catch {}
    const sr = b.querySelector(".sr-only");
    if (sr) sr.textContent = marcada ? ", completada" : "";
    const grupo = b.closest(".cuentas");
    const completas = contadores[dia][nombre].length;
    if (completas === 3) {
      grupo?.classList.remove("completa");
      void grupo?.offsetWidth;
      grupo?.classList.add("completa");
      $("#estado").textContent = `${nombre}: tres repeticiones completadas`;
    } else {
      grupo?.classList.remove("completa");
      $("#estado").textContent = marcada
        ? `${nombre}: repetición ${count} de 3 completada`
        : `${nombre}: repetición ${count} de 3 sin completar`;
    }
    return;
  }
  if (b.id === "mas" || b.id === "menos") {
    letra = Math.min(32, Math.max(16, letra + (b.id === "mas" ? 2 : -2)));
    try { localStorage.setItem("letra", letra); } catch {}
    $("#estado").textContent = `Tamaño de letra: ${letra} píxeles`;
    return document.documentElement.style.setProperty("--letra", letra + "px");
  }
  if (b.dataset.dia) {
    dia = +b.dataset.dia;
    if (vista === "leer") requestAnimationFrame(() => {
      scrollTo(0, 0);
      const heading = $("#contenido h2");
      if (heading) heading.setAttribute("tabindex", "-1"), heading.focus({ preventScroll: true });
    });
  }
  if (b.dataset.vista) {
    vista = b.dataset.vista;
    scrollTo(0, 0);
    requestAnimationFrame(() => {
      const heading = $("#contenido h2");
      if (heading) heading.setAttribute("tabindex", "-1"), heading.focus({ preventScroll: true });
      const nombres = { hoy: "Hoy", leer: "Leer", turnos: "Turnos" };
      $("#estado").textContent = `Vista ${nombres[vista]}`;
    });
  }
  if (vista === "leer") despierta();
  pintar();
});
document.addEventListener("visibilitychange", () => { if (!document.hidden && vista === "leer") despierta(); });
$("#compartir")?.addEventListener("click", async () => {
  const compartir = {
    title: "Novenas de la Corraleja",
    text: "Sigue la Novena de Aguinaldos del 16 al 24 de diciembre.",
    url: location.origin + location.pathname
  };
  try {
    if (navigator.share) await navigator.share(compartir);
    else location.href = `https://wa.me/?text=${encodeURIComponent(`${compartir.text} ${compartir.url}`)}`;
  } catch (error) {
    if (error?.name !== "AbortError") {
      location.href = `https://wa.me/?text=${encodeURIComponent(`${compartir.text} ${compartir.url}`)}`;
    }
  }
});

function actualizarConexion() {
  const conexion = $("#conexion");
  if (!conexion) return;
  conexion.textContent = navigator.onLine
    ? ""
    : "Sin conexión: estás usando la novena guardada en este celular.";
}
window.addEventListener("online", actualizarConexion);
window.addEventListener("offline", actualizarConexion);
actualizarConexion();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").then(registro => {
    registro.addEventListener("updatefound", () => {
      const worker = registro.installing;
      worker?.addEventListener("statechange", () => {
        if (worker.state === "installed" && navigator.serviceWorker.controller) {
          $("#conexion").textContent = "Hay una versión nueva. Recarga para actualizar.";
        }
      });
    });
  }).catch(() => {
    $("#conexion").textContent = "No fue posible activar el modo sin conexión.";
  });
}
pintar();
