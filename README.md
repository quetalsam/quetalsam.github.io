# quetalsam.github.io


https://quetalsam.github.io/pixelart

https://quetalsam.github.io/posterizart

https://tinyurl.com/send2sam

<style>
  @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Space+Mono:wght@400;700&display=swap');

  /* Oculta el título automático de GitHub Pages si el tema lo añade */
  .markdown-body h1:first-child { display: none; }

  .pixel-hub {
    font-family: 'Space Mono', monospace;
    max-width: 540px;
    margin: 2rem auto;
    padding: 2rem 1.5rem;
    color: #18181b;
    background: #fafafa;
    border: 2px solid #18181b;
    box-shadow: 6px 6px 0px #18181b;
  }

  .pixel-header {
    display: flex;
    align-items: center;
    gap: 1.2rem;
    margin-bottom: 2rem;
    padding-bottom: 1.5rem;
    border-bottom: 2px dashed #d4d4d8;
  }

  .pixel-title {
    font-family: 'Press Start 2P', monospace;
    font-size: 1rem;
    line-height: 1.5;
    margin: 0 0 0.4rem 0;
    color: #18181b;
  }

  .pixel-bio {
    font-size: 0.85rem;
    color: #52525b;
    margin: 0;
  }

  .section-label {
    font-family: 'Press Start 2P', monospace;
    font-size: 0.65rem;
    letter-spacing: 1px;
    color: #71717a;
    margin: 1.8rem 0 0.8rem 0;
    text-transform: uppercase;
  }

  .pixel-links {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .pixel-btn {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.9rem 1.1rem;
    background: #ffffff;
    border: 2px solid #18181b;
    box-shadow: 3px 3px 0px #18181b;
    color: #18181b !important;
    text-decoration: none !important;
    font-size: 0.9rem;
    font-weight: 700;
    transition: transform 0.1s ease, box-shadow 0.1s ease, background 0.1s ease;
  }

  .pixel-btn:hover {
    background: #fef08a; /* Acento amarillo suave al pasar el ratón */
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0px #18181b;
  }

  .pixel-tag {
    font-size: 0.7rem;
    font-weight: 400;
    color: #71717a;
  }

  .pixel-footer {
    margin-top: 2.5rem;
    text-align: center;
    font-size: 0.75rem;
    color: #a1a1aa;
  }
</style>

<div class="pixel-hub">
  <div class="pixel-header">
    <!-- Icono pixel art SVG (8x8 escalado nítido) -->
    <svg width="48" height="48" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">
      <rect width="8" height="8" fill="#18181b"/>
      <rect x="2" y="2" width="1" height="2" fill="#fef08a"/>
      <rect x="5" y="2" width="1" height="2" fill="#fef08a"/>
      <rect x="2" y="5" width="4" height="1" fill="#fafafa"/>
    </svg>
    <div>
      <div class="pixel-title">MI ESPACIO</div>
      <p class="pixel-bio">Pequeños experimentos web, notas y enlaces.</p>
    </div>
  </div>

  <div class="section-label">// En este repositorio</div>
  <div class="pixel-links">
    <a class="pixel-btn" href="./proyecto1.html">
      <span>Proyecto HTML 01</span>
      <span class="pixel-tag">.html →</span>
    </a>
    <a class="pixel-btn" href="./proyecto2.html">
      <span>Proyecto HTML 02</span>
      <span class="pixel-tag">.html →</span>
    </a>
  </div>

  <div class="section-label">// Enlaces externos</div>
  <div class="pixel-links">
    <a class="pixel-btn" href="https://github.com" target="_blank" rel="noopener">
      <span>GitHub</span>
      <span class="pixel-tag">↗</span>
    </a>
    <a class="pixel-btn" href="https://ejemplo.com" target="_blank" rel="noopener">
      <span>Portfolio / Blog</span>
      <span class="pixel-tag">↗</span>
    </a>
  </div>

  <div class="pixel-footer">
    ★ hecho con HTML + pixel vibes ★
  </div>
</div>
