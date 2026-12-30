/* Cena de trânsito animada (SVG), usada na tela inicial e no login. */
(function () {
  const carro = (cor, cor2) =>
    `<path d="M8 34 L16 16 Q20 6 32 6 H70 Q82 6 90 18 L100 34 Z" fill="${cor}"/>` +
    `<path d="M24 14 H40 V30 H18 Z M46 14 H70 Q78 14 83 22 L87 30 H46 Z" fill="#dbeafe"/>` +
    `<rect x="0" y="28" width="112" height="20" rx="8" fill="${cor2}"/>` +
    `<circle cx="28" cy="48" r="10" fill="#111827"/><circle cx="28" cy="48" r="4" fill="#9ca3af"/>` +
    `<circle cx="86" cy="48" r="10" fill="#111827"/><circle cx="86" cy="48" r="4" fill="#9ca3af"/>` +
    `<rect x="104" y="33" width="7" height="6" rx="2" fill="#fde68a"/>`;

  const nuvem = (x, y, s) =>
    `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".92">` +
    `<ellipse cx="0" cy="0" rx="34" ry="13"/><ellipse cx="-16" cy="-9" rx="18" ry="13"/><ellipse cx="12" cy="-12" rx="22" ry="15"/></g>`;

  const predios = [
    [10, 150, 46], [62, 120, 40], [108, 160, 52], [166, 104, 44], [216, 140, 38], [260, 96, 50],
    [316, 150, 42], [364, 118, 48], [418, 156, 40], [464, 110, 46], [516, 144, 44]
  ];
  const fundo = predios.map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${214 - y}" rx="3"/>`).join("");
  const janelas = predios
    .map(([x, y, w]) => {
      let j = "";
      for (let yy = y + 12; yy < 200; yy += 18) for (let xx = x + 8; xx < x + w - 8; xx += 14) j += `<rect x="${xx}" y="${yy}" width="6" height="8" rx="1"/>`;
      return j;
    })
    .join("");

  const montar = (id) =>
    `<svg class="cena" viewBox="0 0 560 320" role="img" aria-label="Cena de trânsito com carros, semáforo e placas">` +
    `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb8ff"/><stop offset="1" stop-color="#dff2ff"/></linearGradient></defs>` +
    `<rect width="560" height="320" fill="url(#${id})"/>` +
    `<circle cx="478" cy="62" r="46" fill="#ffe58a" opacity=".35"/><circle cx="478" cy="62" r="30" fill="#ffe58a"/>` +
    `<g class="nuvem n1"><g>${nuvem(70, 52, 1)}</g></g><g class="nuvem n2"><g>${nuvem(260, 86, 0.75)}</g></g>` +
    `<g fill="#b3cdec">${fundo}</g><g fill="#e8f3ff" opacity=".75">${janelas}</g>` +
    `<rect y="212" width="560" height="16" fill="#d3dae5"/><rect y="226" width="560" height="3" fill="#aab4c3"/>` +
    `<rect y="229" width="560" height="91" fill="#3f4856"/>` +
    `<line class="faixa-anim" x1="0" y1="274" x2="560" y2="274" stroke="#fde047" stroke-width="5" stroke-dasharray="34 22"/>` +
    /* semáforo */
    `<rect x="58" y="112" width="6" height="102" fill="#374151"/><rect x="44" y="50" width="34" height="80" rx="9" fill="#1f2937"/>` +
    `<circle cx="61" cy="68" r="9" fill="#374151"/><circle cx="61" cy="90" r="9" fill="#374151"/><circle cx="61" cy="112" r="9" fill="#374151"/>` +
    `<circle class="luz luz-v" cx="61" cy="68" r="9" fill="#ef4444"/><circle class="luz luz-a" cx="61" cy="90" r="9" fill="#facc15"/><circle class="luz luz-g" cx="61" cy="112" r="9" fill="#22c55e"/>` +
    /* PARE */
    `<rect x="148" y="116" width="6" height="98" fill="#6b7280"/>` +
    `<polygon points="139,58 163,58 181,76 181,100 163,118 139,118 121,100 121,76" fill="#dc2626" stroke="#fff" stroke-width="4"/>` +
    `<text x="151" y="94" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="17" fill="#fff">PARE</text>` +
    /* velocidade */
    `<rect x="238" y="118" width="6" height="96" fill="#6b7280"/>` +
    `<circle cx="241" cy="88" r="29" fill="#fff" stroke="#dc2626" stroke-width="7"/>` +
    `<text x="241" y="98" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="28" fill="#111827">40</text>` +
    /* advertência */
    `<rect x="330" y="116" width="6" height="98" fill="#6b7280"/>` +
    `<polygon points="333,54 366,87 333,120 300,87" fill="#facc15" stroke="#111827" stroke-width="4" stroke-linejoin="round"/>` +
    `<text x="333" y="99" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="32" fill="#111827">!</text>` +
    /* indicação */
    `<rect x="424" y="130" width="5" height="84" fill="#6b7280"/><rect x="396" y="100" width="62" height="34" rx="5" fill="#15803d" stroke="#fff" stroke-width="3"/>` +
    `<text x="427" y="122" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="12" fill="#fff">CENTRO</text>` +
    /* carros */
    `<g class="carro c1"><g transform="translate(0 211)">${carro("#2563eb", "#1d4ed8")}</g></g>` +
    `<g class="carro c2"><g transform="translate(112 254) scale(-1 1)">${carro("#f59e0b", "#d97706")}</g></g>` +
    `</svg>`;

  document.querySelectorAll("[data-cena]").forEach((n, i) => { n.innerHTML = montar("gCeu" + i); });
})();
