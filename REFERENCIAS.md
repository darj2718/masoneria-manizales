# Referencias de experiencia web

Estas referencias se usaron como criterio de diseño. No se copió código de los repositorios: la implementación actual es CSS y JavaScript propios.

- [Swup](https://github.com/swup/swup) — referencia para transiciones entre páginas HTML sin convertir el sitio en una SPA. La maqueta aplica una transición progresiva mediante la View Transitions API nativa.
- [Lenis](https://github.com/darkroomengineering/lenis) — referencia para desplazamiento suave que respeta accesibilidad y la preferencia de movimiento reducido. No se agregó como dependencia aún.
- [GSAP](https://github.com/greensock/gsap) — referencia para animación secuenciada y de alto rendimiento. Las entradas actuales usan CSS para mantener el sitio ligero; GSAP puede incorporarse en una segunda fase si se requieren escenas controladas por scroll.
- [Lucide](https://github.com/lucide-icons/lucide) — referencia para iconografía futura de formularios, biblioteca y acceso privado.

## Decisión de implementación

La capa `immersive.css` crea un menú de pantalla completa tipo portal, profundidad en la portada, parallax con puntero, revelados al desplazarse y una alternativa sin animaciones para visitantes con `prefers-reduced-motion`.
