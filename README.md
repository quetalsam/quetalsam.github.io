<style>
  @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Space+Mono:wght@400;700&display=swap');

  /* Oculta el título automático del repositorio que genera GitHub Pages */
  .markdown-body > h1:not(.snes-title) {
    display: none;
  }

  html, body {
    background-color: #e4e4df !important;
    background-image: radial-gradient(#c6c6bf 1px, transparent 1px) !important;
    background-size: 16px 16px !important;
    margin: 0;
    padding: 0;
  }

  .markdown-body {
    background: transparent !important;
    border: none !important;
    padding: 1.5rem 1rem !important;
  }

  .snes-hub {
    font-family: 'Space Mono', monospace;
    max-width: 460px;
    margin: 2.5rem auto;
    background: #f5f5f2;
    border: 2px solid #26262a;
    box-shadow: 6px 6px 0px #9c9c96;
    color: #26262a;
  }

  /* Barra superior estilo consola */
  .snes-topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.55rem 1.2rem;
    background: #d8d8d2;
    border-bottom: 2px solid #26262a;
    font-size: 0.65rem;
    letter-spacing: 0.08em;
    color: #55555a;
    text-transform: uppercase;
  }

  .snes-dots {
    display: flex;
    gap: 6px;
  }

  .snes-dot {
    width: 10px;
    height: 10px;
    border: 1.5px solid #26262a;
    display: inline-block;
  }

  .dot-r { background: #d92b2b; }
  .dot-y { background: #eab308; }
  .dot-b { background: #1d5fd6; }
  .dot-g { background: #1ea849; }

  .snes-content {
    padding: 2rem 1.5rem 1.75rem 1.5rem;
  }

  /* Cabecera con el gatito y el título */
  .snes-header {
    display: flex;
    align-items: center;
    gap: 1.1rem;
    margin-bottom: 2rem;
  }

  .snes-cat {
    flex-shrink: 0;
    background: #e4e4df;
    border: 2px solid #26262a;
    padding: 8px 6px 6px 6px;
    box-shadow: 3px 3px 0px #b8b8b2;
  }

  .snes-title {
    font-family: 'Press Start 2P', monospace !important;
    font-size: 0.95rem !important;
    line-height: 1.55 !important;
    margin: 0 !important;
    padding: 0 !important;
    border: none !important;
    color: #26262a !important;
    text-transform: lowercase;
  }

  /* Lista vertical de botones */
  .snes-links {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }

  .snes-btn {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.95rem 1.1rem;
    background: #ffffff;
    border: 2px solid #26262a;
    box-shadow: 3px 3px 0px #26262a;
    color: #26262a !important;
    text-decoration: none !important;
    font-size: 0.9rem;
    font-weight: 700;
    transition: transform 0.08s ease, box-shadow 0.08s ease, background-color 0.12s ease;
  }

  .snes-btn-left {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .snes-btn-arrow {
    font-size: 0.85rem;
    color: #76767c;
    font-weight: 400;
  }

  .snes-btn:hover {
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0px #26262a;
  }

  .btn-blue:hover   { background-color: #eef4ff; }
  .btn-yellow:hover { background-color: #fefbe8; }
  .btn-green:hover  { background-color: #eefbf2; }

  .snes-footer {
    margin-top: 2rem;
    padding-top: 1rem;
    border-top: 2px dashed #d0d0c9;
    display: flex;
    justify-content: space-between;
    font-size: 0.7rem;
    color: #76767c;
  }
</style>

<div class="snes-hub">
  <div class="snes-topbar">
    <span>pal-01 // index</span>
    <div class="snes-dots" aria-hidden="true">
      <span class="snes-dot dot-r"></span>
      <span class="snes-dot dot-y"></span>
      <span class="snes-dot dot-b"></span>
      <span class="snes-dot dot-g"></span>
    </div>
  </div>

  <div class="snes-content">
    <div class="snes-header">
      <div class="snes-cat">
        <!-- Gatito Naranja Pixel Art (13x8) -->
        <svg width="52" height="32" viewBox="0 0 13 8" shape-rendering="crispEdges" aria-label="orange pixel cat">
          <!-- Relleno naranja -->
          <rect x="2" y="2" width="2" height="1" fill="#ff922b"/>
          <rect x="9" y="2" width="2" height="1" fill="#ff922b"/>
          <rect x="2" y="3" width="9" height="1" fill="#ff922b"/>
          <rect x="1" y="4" width="11" height="2" fill="#ff922b"/>
          <rect x="2" y="6" width="9" height="1" fill="#ff922b"/>
          <!-- Rayitas atigradas (naranja oscuro) -->
          <rect x="6" y="3" width="1" height="1" fill="#d9480f"/>
          <rect x="1" y="4" width="1" height="1" fill="#d9480f"/>
          <rect x="11" y="4" width="1" height="1" fill="#d9480f"/>
          <!-- Orejas crema y mofletes -->
          <rect x="2" y="1" width="1" height="1" fill="#ffe8cc"/>
          <rect x="10" y="1" width="1" height="1" fill="#ffe8cc"/>
          <rect x="3" y="5" width="1" height="1" fill="#ff6b6b"/>
          <rect x="9" y="5" width="1" height="1" fill="#ff6b6b"/>
          <!-- Nariz -->
          <rect x="6" y="5" width="1" height="1" fill="#c92a2a"/>
          <!-- Contorno y ojos -->
          <rect x="2" y="0" width="1" height="1" fill="#26262a"/>
          <rect x="10" y="0" width="1" height="1" fill="#26262a"/>
          <rect x="1" y="1" width="1" height="2" fill="#26262a"/>
          <rect x="3" y="1" width="1" height="1" fill="#26262a"/>
          <rect x="9" y="1" width="1" height="1" fill="#26262a"/>
          <rect x="11" y="1" width="1" height="2" fill="#26262a"/>
          <rect x="4" y="2" width="5" height="1" fill="#26262a"/>
          <rect x="1" y="3" width="1" height="1" fill="#26262a"/>
          <rect x="11" y="3" width="1" height="1" fill="#26262a"/>
          <rect x="0" y="4" width="1" height="2" fill="#26262a"/>
          <rect x="12" y="4" width="1" height="2" fill="#26262a"/>
          <rect x="4" y="4" width="1" height="1" fill="#26262a"/>
          <rect x="8" y="4" width="1" height="1" fill="#26262a"/>
          <rect x="1" y="6" width="1" height="1" fill="#26262a"/>
          <rect x="11" y="6" width="1" height="1" fill="#26262a"/>
          <rect x="2" y="7" width="9" height="1" fill="#26262a"/>
        </svg>
      </div>
      <h1 class="snes-title">sam's<br>experiments</h1>
    </div>

    <div class="snes-links">
      <a class="snes-btn btn-blue" href="https://quetalsam.github.io/indexart">
        <span class="snes-btn-left">
          <span class="snes-dot dot-b"></span>
          <span>cOlore daedit992</span>
        </span>
        <span class="snes-btn-arrow">→</span>
      </a>

      <a class="snes-btn btn-yellow" href="https://quetalsam.github.io/indexaudio">
        <span class="snes-btn-left">
          <span class="snes-dot dot-y"></span>
          <span>dinAudioMP3+++</span>
        </span>
        <span class="snes-btn-arrow">→</span>
      </a>

      <a class="snes-btn btn-green" href="https://tinyurl.com/send2sam" target="_blank" rel="noopener">
        <span class="snes-btn-left">
          <span class="snes-dot dot-g"></span>
          <span>send2sam</span>
        </span>
        <span class="snes-btn-arrow">↗</span>
      </a>

      <a class="snes-btn btn-red" href="https://aistudio.google.com" target="_blank" rel="noopener">
        <span class="snes-btn-left">
          <span class="snes-dot dot-r"></span>
          <span>Aistudio</span>
        </span>
        <span class="snes-btn-arrow">↗</span>
      </a>
    </div>

    <div class="snes-footer">
      <span>select an experiment</span>
      <span>16-bit</span>
    </div>
  </div>
</div>
