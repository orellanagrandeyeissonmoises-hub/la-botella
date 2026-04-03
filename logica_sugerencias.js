// ─── LÓGICA DE SUGERENCIAS ────────────────────────────────
// Pega esto en tu index.html junto al resto de tu JS

// Estado del pool (se inicializa al arrancar el juego)
let poolSugerencias = [];

function iniciarPool() {
  // Clona el array y añade un contador de usos restantes a cada una
  poolSugerencias = window.SUGERENCIAS.map(s => ({
    ...s,
    usosRestantes: s.usos === Infinity ? Infinity : s.usos,
  }));
}

function elegirSugerencia(tipo) {
  // Filtra las disponibles del tipo pedido que todavía tengan usos
  const disponibles = poolSugerencias.filter(
    s => s.tipo === tipo && s.usosRestantes > 0
  );

  if (disponibles.length === 0) return null; // no quedan de ese tipo

  // Elige una al azar
  const elegida = disponibles[Math.floor(Math.random() * disponibles.length)];

  // Descuenta un uso (si es Infinity, Infinity - 1 sigue siendo Infinity)
  const idx = poolSugerencias.indexOf(elegida);
  if (poolSugerencias[idx].usosRestantes !== Infinity) {
    poolSugerencias[idx].usosRestantes -= 1;
  }

  return elegida;
}

// Ejemplo de uso:
// iniciarPool();                          // al inicio del juego
// const s = elegirSugerencia('picante');  // cuando necesites una
// if (s) mostrarSugerencia(s.texto);
// else mostrarMensaje('¡Se acabaron las picantes!');
