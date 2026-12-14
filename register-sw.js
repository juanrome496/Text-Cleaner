if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // Si falla el registro (por ejemplo, en un entorno no seguro), la web sigue funcionando
      });
    });
  }