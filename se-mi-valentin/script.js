// Lógica principal de la propuesta de San Valentín

document.addEventListener("DOMContentLoaded", () => {
  const envelope = document.getElementById("envelope");
  const initialScreen = document.getElementById("initial-screen");
  const questionLayer = document.getElementById("question-layer");
  const successScreen = document.getElementById("success-screen");
  const playground = document.getElementById("playground");
  const yesButton = document.getElementById("yes-button");
  const noButton = document.getElementById("no-button");

  if (
    !envelope ||
    !initialScreen ||
    !questionLayer ||
    !successScreen ||
    !playground ||
    !yesButton ||
    !noButton
  ) {
    // Si algo falta, no seguimos para evitar errores raros
    return;
  }

  let currentScale = 1;
  let hasGameStarted = false;

  /* ----------------- Apertura del sobre ----------------- */

  function openEnvelope() {
    if (hasGameStarted) return;

    hasGameStarted = true;

    envelope.classList.add("envelope-open");

    // Fade-out suave de la pantalla inicial
    initialScreen.classList.add("fade-out");

    // Mostrar la carta y los botones después de la animación del sobre
    setTimeout(() => {
      initialScreen.style.display = "none";
      questionLayer.classList.remove("hidden");
      questionLayer.classList.remove("pointer-events-none");
      questionLayer.style.opacity = "1";
      questionLayer.classList.add("fade-in");
    }, 600);
  }

  // Abrir solo haciendo click en el sobre
  envelope.addEventListener("click", openEnvelope);

  /* ----------------- Botón NO evasivo ----------------- */

  function moveNoButton(event) {
    if (event) {
      if (event.cancelable) {
        event.preventDefault();
      }
      event.stopPropagation();
    }

    // El botón SÍ crece con cada intento
    currentScale += 0.15;
    yesButton.style.transform = `scale(${currentScale})`;

    // Obtenemos las dimensiones del playground (el contenedor)
    const playgroundRect = playground.getBoundingClientRect();
    const btnRect = noButton.getBoundingClientRect();
    
    // Calculamos el espacio disponible dentro del playground
    // Restamos el tamaño del botón y un margen de seguridad
    const margin = 20;
    const maxX = playgroundRect.width - btnRect.width - margin;
    const maxY = playgroundRect.height - btnRect.height - margin;

    // Generamos posición aleatoria dentro de los límites
    const randomX = Math.max(margin, Math.floor(Math.random() * maxX));
    const randomY = Math.max(margin, Math.floor(Math.random() * maxY));

    // Quitamos el transform inicial para que left/top funcionen
    noButton.style.transform = 'translate(0, 0)';
    
    // Aplicamos la posición
    noButton.style.left = `${randomX}px`;
    noButton.style.top = `${randomY}px`;
  }

  // El NO se mueve cuando se hace click en él
  noButton.addEventListener("click", (e) => moveNoButton(e));

  /* ----------------- Estado de éxito ----------------- */

  function launchHeartConfetti() {
    if (typeof confetti !== "function") return;

    const defaults = {
      spread: 80,
      ticks: 200,
      gravity: 0.9,
      startVelocity: 40,
      scalar: 1.4,
      colors: ["#FF4D6D", "#FF8FA3", "#FFC2D1", "#590D22"],
    };

    function fireParticle(ratio, opts) {
      confetti(
        Object.assign({}, defaults, opts, {
          particleCount: Math.floor(200 * ratio),
        })
      );
    }

    fireParticle(0.25, {
      origin: { x: 0.1, y: 0.3 },
      angle: 60,
    });
    fireParticle(0.25, {
      origin: { x: 0.9, y: 0.3 },
      angle: 120,
    });
    fireParticle(0.4, {
      origin: { x: 0.5, y: 0.1 },
      angle: 90,
    });

    // Pequeña lluvia extra
    setTimeout(() => {
      confetti(
        Object.assign({}, defaults, {
          particleCount: 150,
          origin: { x: 0.5, y: 0.2 },
          spread: 100,
          startVelocity: 50,
        })
      );
    }, 500);
  }

  function goToSuccessState() {
    questionLayer.classList.add("fade-out");

    setTimeout(() => {
      questionLayer.style.display = "none";
      successScreen.classList.remove("pointer-events-none");
      successScreen.style.opacity = "1";
      successScreen.classList.add("fade-in");

      launchHeartConfetti();
    }, 600);
  }

  yesButton.addEventListener("click", (e) => {
    // No permitimos pasar al final si, por lo que sea,
    // aún no se abrió realmente la carta
    if (!hasGameStarted) return;

    goToSuccessState();
  });
});