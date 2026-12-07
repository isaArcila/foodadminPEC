// DEMOSTRACIÓN DE PROMESAS: estados pending / fulfilled / rejected con .then(), .catch() y .finally()
function promesasDemo() {
  view.innerHTML = `<h3>🧪 Promesas</h3>
  <p>Una Promise nace <b>pending</b> (pendiente) y termina <b>fulfilled</b> (cumplida) o <b>rejected</b> (rechazada).</p>
  <div class="d-flex flex-wrap gap-2 mb-3"><button class="btn btn-success" id="bOk">Promesa que se cumple</button>
  <button class="btn btn-danger" id="bFail">Promesa que se rechaza</button><button class="btn btn-primary" id="bApi">Petición real (países)</button></div>
  <div id="log">Presiona un botón...</div>`;
  const log = t => (document.getElementById("log").textContent += "\n" + t);
  const reset = () => (document.getElementById("log").textContent = "");
  const crear = (ok) => new Promise((resolve, reject) => setTimeout(() => ok ? resolve("Todo salió bien") : reject(new Error("Algo falló")), 1500));

  bOk.onclick = bFail.onclick = e => {
    reset(); const ok = e.target.id === "bOk"; const p = crear(ok);
    log("Estado: pending (esperando 1.5 s...)");
    p.then(r => log("fulfilled → .then(): " + r))
      .catch(err => log("rejected → .catch(): " + err.message))
      .finally(() => log(".finally(): la promesa terminó"));
  };
  bApi.onclick = () => {
    reset(); log("Estado: pending (la petición HTTP no entrega el resultado de inmediato)");
    fetch(API_URL + "/countries").then(r => r.json())
      .then(j => log("fulfilled → llegaron " + j.data.length + " países"))
      .catch(err => log("rejected → " + err.message))
      .finally(() => log(".finally(): consulta finalizada"));
  };
}
