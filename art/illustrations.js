/**
 * Bespoke Multi-Layered SVG Artwork & Smart Studio Asset Loader
 * - Wires real studio-grade artwork from assets/*.jpg with seamless SVG fallback.
 * - Synthesizes rich editorial illustrations for unseen custom JSON stories (e.g., Victorian Botanical).
 */

export function getSceneSvg(key) {
  switch (key) {
    case 'changan':
      return `
      <svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="tgSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#172220"/>
            <stop offset="55%" stop-color="#263631"/>
            <stop offset="100%" stop-color="#3c3a2f"/>
          </linearGradient>
          <radialGradient id="tgGlow" cx="62%" cy="52%" r="36%">
            <stop offset="0%" stop-color="#e7a654" stop-opacity="0.45"/>
            <stop offset="60%" stop-color="#b38b45" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="#172220" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="960" height="540" fill="url(#tgSky)"/>
        <rect width="960" height="540" fill="url(#tgGlow)"/>
        <!-- Distant pagoda silhouettes -->
        <path d="M680 265 L720 240 L760 265 L748 265 L756 290 L768 290 L738 308 L754 340 L686 340 L702 308 L672 290 L684 290 L692 265 Z" fill="#1e2a27" opacity="0.72"/>
        <!-- Misty cloud bands with gold filigree edge -->
        <path d="M0 320 Q180 280 360 315 T760 300 T960 320 L960 370 L0 370 Z" fill="#d9cbb0" opacity="0.14"/>
        <path d="M0 320 Q180 280 360 315 T760 300 T960 320" fill="none" stroke="#c8a256" stroke-width="1.2" opacity="0.42"/>
        <!-- Tang sweeping timber eaves -->
        <path d="M40 240 Q250 185 470 218 L515 248 L40 278 Z" fill="#141c1a"/>
        <path d="M55 244 Q250 194 468 223" fill="none" stroke="#b38b45" stroke-width="1.8" opacity="0.65"/>
        <rect x="115" y="258" width="16" height="230" fill="#2c1d17"/>
        <rect x="335" y="252" width="16" height="236" fill="#2c1d17"/>
        <rect x="445" y="246" width="14" height="242" fill="#241813"/>
        <!-- Lattice windows -->
        <rect x="148" y="286" width="168" height="118" fill="#2a2219" stroke="#6d5636" stroke-width="2"/>
        <g stroke="#8e6d3f" stroke-width="1" opacity="0.55">
          <line x1="176" y1="286" x2="176" y2="404"/><line x1="204" y1="286" x2="204" y2="404"/>
          <line x1="232" y1="286" x2="232" y2="404"/><line x1="260" y1="286" x2="260" y2="404"/>
          <line x1="288" y1="286" x2="288" y2="404"/><line x1="148" y1="316" x2="316" y2="316"/>
          <line x1="148" y1="346" x2="316" y2="346"/><line x1="148" y1="376" x2="316" y2="376"/>
        </g>
        <!-- Vermilion lanterns -->
        <g>
          <line x1="295" y1="235" x2="295" y2="266" stroke="#b38b45" stroke-width="1.5"/>
          <ellipse cx="295" cy="286" rx="18" ry="23" fill="#b83b2b"/>
          <ellipse cx="295" cy="286" rx="10" ry="18" fill="#f3b15b" opacity="0.72"/>
          <line x1="420" y1="238" x2="420" y2="266" stroke="#b38b45" stroke-width="1.5"/>
          <ellipse cx="420" cy="284" rx="15" ry="19" fill="#a83226"/>
          <ellipse cx="420" cy="284" rx="8" ry="14" fill="#f1a752" opacity="0.68"/>
        </g>
        <!-- Wet courtyard stone slabs -->
        <polygon points="0,445 960,415 960,540 0,540" fill="#1b2321"/>
        <g stroke="#b38b45" stroke-opacity="0.18" stroke-width="1">
          <line x1="0" y1="472" x2="960" y2="452"/><line x1="0" y1="504" x2="960" y2="488"/>
          <line x1="240" y1="438" x2="170" y2="540"/><line x1="510" y1="430" x2="540" y2="540"/>
          <line x1="740" y1="422" x2="830" y2="540"/>
        </g>
      </svg>`;

    case 'kowloon1987':
      return `
      <svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="hkRoom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0b1614"/>
            <stop offset="65%" stop-color="#142320"/>
            <stop offset="100%" stop-color="#1a1612"/>
          </linearGradient>
          <radialGradient id="hkLamp" cx="67%" cy="62%" r="32%">
            <stop offset="0%" stop-color="#df9a38" stop-opacity="0.48"/>
            <stop offset="50%" stop-color="#276e55" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#0b1614" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="960" height="540" fill="url(#hkRoom)"/>
        <!-- Rainy window & neon bokeh -->
        <rect x="240" y="54" width="480" height="270" fill="#172726" stroke="#2c3a34" stroke-width="8"/>
        <circle cx="380" cy="180" r="28" fill="#c84630" opacity="0.42"/>
        <circle cx="430" cy="215" r="20" fill="#df9a38" opacity="0.48"/>
        <circle cx="545" cy="165" r="24" fill="#2d8c70" opacity="0.38"/>
        <!-- Venetian blinds -->
        <g stroke="#0e1817" stroke-width="7" opacity="0.88">
          <line x1="244" y1="74" x2="716" y2="74"/><line x1="244" y1="92" x2="716" y2="92"/>
          <line x1="244" y1="110" x2="716" y2="110"/><line x1="244" y1="128" x2="716" y2="128"/>
          <line x1="244" y1="146" x2="716" y2="146"/>
        </g>
        <!-- Banker's emerald lamp -->
        <rect width="960" height="540" fill="url(#hkLamp)"/>
        <path d="M615 304 Q660 278 705 304 L695 322 L625 322 Z" fill="#1d8a5e" stroke="#a88b48" stroke-width="2"/>
        <rect x="656" y="322" width="8" height="44" fill="#9d7d3e"/>
        <ellipse cx="660" cy="368" rx="34" ry="8" fill="#816531"/>
        <!-- Walnut desk & case dossiers -->
        <polygon points="120,372 840,372 920,540 40,540" fill="#241913" stroke="#423023" stroke-width="2"/>
        <rect x="290" y="390" width="135" height="84" transform="rotate(-4 355 432)" fill="#cbb892" opacity="0.85"/>
        <rect x="445" y="396" width="140" height="88" transform="rotate(3 515 440)" fill="#d6c6a5" opacity="0.9"/>
      </svg>`;

    case 'arctic68':
      return `
      <svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="arcSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#121a25"/>
            <stop offset="60%" stop-color="#293d54"/>
            <stop offset="100%" stop-color="#5d7691"/>
          </linearGradient>
        </defs>
        <rect width="960" height="540" fill="#0f141b"/>
        <!-- Bridge windows -->
        <rect x="64" y="68" width="260" height="240" rx="14" fill="url(#arcSky)" stroke="#232c37" stroke-width="10"/>
        <rect x="350" y="68" width="260" height="240" rx="14" fill="url(#arcSky)" stroke="#232c37" stroke-width="10"/>
        <rect x="636" y="68" width="260" height="240" rx="14" fill="url(#arcSky)" stroke="#232c37" stroke-width="10"/>
        <!-- Pack ice horizon -->
        <path d="M68 232 L170 226 L260 238 L320 230 L320 304 L68 304 Z" fill="#9eb9d0" opacity="0.52"/>
        <path d="M354 236 L470 224 L575 234 L606 230 L606 304 L354 304 Z" fill="#b4cce0" opacity="0.48"/>
        <path d="M640 230 L740 240 L840 226 L892 234 L892 304 L640 304 Z" fill="#95b0c7" opacity="0.5"/>
        <!-- Console deck -->
        <polygon points="0,355 960,355 960,540 0,540" fill="#171e27" stroke="#2c3745" stroke-width="2"/>
        <!-- Sonar display -->
        <rect x="382" y="382" width="196" height="122" rx="6" fill="#0a1118" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1.5"/>
        <circle cx="480" cy="443" r="44" fill="none" stroke="#38bdf8" stroke-opacity="0.32" stroke-width="1"/>
        <circle cx="480" cy="443" r="24" fill="none" stroke="#38bdf8" stroke-opacity="0.42" stroke-width="1"/>
        <line x1="480" y1="443" x2="514" y2="416" stroke="#38bdf8" stroke-width="2"/>
      </svg>`;

    case 'botanical':
    default:
      return `
      <svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="botGlass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#10211a"/>
            <stop offset="55%" stop-color="#1d392d"/>
            <stop offset="100%" stop-color="#2b3a2e"/>
          </linearGradient>
          <radialGradient id="botLamp" cx="50%" cy="44%" r="42%">
            <stop offset="0%" stop-color="#e3c07b" stop-opacity="0.34"/>
            <stop offset="70%" stop-color="#355e49" stop-opacity="0.1"/>
            <stop offset="100%" stop-color="#0f1d17" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="960" height="540" fill="url(#botGlass)"/>
        <rect width="960" height="540" fill="url(#botLamp)"/>
        <!-- Victorian wrought-iron conservatory glass arches -->
        <g fill="none" stroke="#b5904b" stroke-opacity="0.32" stroke-width="2">
          <path d="M90 540 L90 210 Q90 60 280 60 Q470 60 470 210 L470 540"/>
          <path d="M490 540 L490 210 Q490 60 680 60 Q870 60 870 210 L870 540"/>
          <path d="M180 540 L180 120"/><path d="M380 540 L380 120"/>
          <path d="M580 540 L580 120"/><path d="M780 540 L780 120"/>
          <line x1="90" y1="210" x2="870" y2="210"/><line x1="90" y1="315" x2="870" y2="315"/>
        </g>
        <!-- Pressed fern & mandrake silhouette foliage -->
        <g fill="#0c1913" opacity="0.72">
          <path d="M120 540 Q150 380 260 290 Q200 390 195 540 Z"/>
          <path d="M840 540 Q790 365 690 285 Q755 395 765 540 Z"/>
          <path d="M30 540 Q95 430 175 400 Q110 470 95 540 Z"/>
        </g>
        <!-- Herbarium brass specimen bench -->
        <rect x="190" y="420" width="580" height="120" fill="#231c15" stroke="#a88440" stroke-opacity="0.45" stroke-width="1.5"/>
        <rect x="330" y="438" width="160" height="84" fill="#efe8d8" opacity="0.88" stroke="#a88440"/>
        <circle cx="468" cy="502" r="10" fill="#8c2d38"/>
      </svg>`;
  }
}

export function getPortraitSvg(key, characterName = '') {
  const initial = (characterName || '角色').slice(0, 1);
  switch (key) {
    case 'changan':
      return `
      <svg viewBox="0 0 360 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="360" height="480" fill="#5b6255"/>
        <radialGradient id="pTang" cx="50%" cy="46%" r="55%">
          <stop offset="0%" stop-color="#f2ead9" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#1f2824" stop-opacity="0.5"/>
        </radialGradient>
        <rect width="360" height="480" fill="url(#pTang)"/>
        <!-- Scholar silhouette & lantern glow -->
        <path d="M82 480 Q98 310 180 292 Q262 310 278 480 Z" fill="#223747" stroke="#b38b45" stroke-width="2"/>
        <circle cx="180" cy="186" r="56" fill="#e6cbb2"/>
        <path d="M126 178 Q132 106 180 106 Q228 106 234 178 Q210 140 180 142 Q150 140 126 178 Z" fill="#181b1a"/>
        <ellipse cx="180" cy="100" rx="22" ry="14" fill="#181b1a"/>
        <line x1="138" y1="98" x2="222" y2="96" stroke="#85a69b" stroke-width="5" stroke-linecap="round"/>
        <rect x="88" y="302" width="54" height="78" rx="4" fill="#f0b65c" opacity="0.86" stroke="#6d5022" stroke-width="3"/>
      </svg>`;

    case 'kowloon1987':
      return `
      <svg viewBox="0 0 360 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="360" height="480" fill="#101d1b"/>
        <circle cx="72" cy="148" r="24" fill="#df9a38" opacity="0.45"/>
        <circle cx="290" cy="212" r="26" fill="#c84630" opacity="0.38"/>
        <path d="M64 480 Q82 308 180 290 Q278 308 296 480 Z" fill="#2d382c" stroke="#182019" stroke-width="3"/>
        <circle cx="180" cy="188" r="54" fill="#d9ad87"/>
        <path d="M122 192 Q122 114 180 112 Q242 114 238 206 Q220 156 180 154 Q142 156 122 192 Z" fill="#141414"/>
      </svg>`;

    case 'arctic68':
      return `
      <svg viewBox="0 0 360 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="360" height="480" fill="#131921"/>
        <rect x="260" y="130" width="90" height="220" fill="#38bdf8" opacity="0.18"/>
        <path d="M58 480 Q78 308 180 294 Q282 308 302 480 Z" fill="#313942" stroke="#4d5a68" stroke-width="2"/>
        <circle cx="180" cy="192" r="52" fill="#d7b39a"/>
        <path d="M128 176 Q130 112 180 112 Q230 112 232 176 Z" fill="#20252c"/>
      </svg>`;

    case 'botanical':
    default:
      return `
      <svg viewBox="0 0 360 480" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="botPort" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#193026"/>
            <stop offset="100%" stop-color="#2c3e32"/>
          </linearGradient>
        </defs>
        <rect width="360" height="480" fill="url(#botPort)"/>
        <!-- Ornamental botanical engraving frame -->
        <rect x="18" y="18" width="324" height="444" fill="none" stroke="#b5904b" stroke-width="1.5" opacity="0.65"/>
        <rect x="26" y="26" width="308" height="428" fill="none" stroke="#b5904b" stroke-width="0.7" opacity="0.4"/>
        <!-- Cameo botanical wreath & Victorian silhouette -->
        <ellipse cx="180" cy="212" rx="108" ry="132" fill="#efe8d8" fill-opacity="0.1" stroke="#b5904b" stroke-width="1.4"/>
        <path d="M98 446 Q116 322 180 306 Q244 322 262 446 Z" fill="#131f1a" stroke="#b5904b" stroke-width="1.5"/>
        <path d="M150 314 L180 356 L210 314" fill="#efe8d8" opacity="0.88"/>
        <circle cx="180" cy="202" r="50" fill="#e5d5bc"/>
        <path d="M128 202 Q132 132 180 128 Q228 132 232 202 Q212 162 180 162 Q148 162 128 202 Z" fill="#2c1d18"/>
        <circle cx="180" cy="124" r="18" fill="#2c1d18"/>
        <!-- Pressed leaf botanical motif -->
        <g stroke="#b5904b" fill="none" stroke-width="1.3" opacity="0.72">
          <path d="M84 378 Q128 362 152 396"/><path d="M276 378 Q232 362 208 396"/>
          <circle cx="180" cy="404" r="18" fill="#8c2d38" fill-opacity="0.85" stroke="#efe8d8"/>
        </g>
        <text x="180" y="411" text-anchor="middle" fill="#efe8d8" font-size="16" font-family="Georgia, serif">${initial}</text>
      </svg>`;
  }
}

/**
 * Renders either the real raster studio artwork (with instant onerror SVG swap)
 * or direct bespoke SVG for synthesized unseen stories.
 */
export function renderArtworkHtml({ src, svgHtml, alt, className = '' }) {
  if (!src) {
    return `<div class="art-svg-layer ${className}">${svgHtml}</div>`;
  }
  const encodedSvg = encodeURIComponent(svgHtml);
  return `
    <div class="art-media-wrap ${className}">
      <img
        src="${src}"
        alt="${alt || ''}"
        class="art-raster-img"
        loading="eager"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
      />
      <div class="art-svg-layer art-svg-fallback" style="display:none;" data-fallback-svg="${encodedSvg.slice(0, 16)}">${svgHtml}</div>
    </div>
  `;
}
