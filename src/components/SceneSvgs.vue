<script setup>
defineProps({
  name: { type: String, required: true },
})
</script>

<template>
  <!-- ACT 1: BEDROOM WALL POSTER (DIEGETIC TEXT CARRIER) -->
  <svg v-if="name === 'bed-poster'" viewBox="0 0 260 175" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Hanging nail & string -->
    <circle cx="130" cy="10" r="5" fill="#5e4338" />
    <path d="M130 10 82 34M130 10 178 34" stroke="#6e5044" stroke-width="2.5" stroke-linecap="round" />
    <!-- Wooden frame & warm paper mat (handwritten, no 01 prefix) -->
    <rect x="16" y="34" width="228" height="128" rx="6" fill="#f6ebd4" stroke="#8f6250" stroke-width="10" />
    <rect x="26" y="44" width="208" height="108" rx="2" fill="none" stroke="#d8bfa3" stroke-width="2" />
    <g transform="rotate(-1 130 98)">
      <text x="115" y="89" text-anchor="middle" fill="#3f2f29" font-family="'ZCOOL KuaiLe', 'Caveat', 'Segoe Print', 'KaiTi', cursive" font-size="25" letter-spacing="1.5">我是冉子杰</text>
      <!-- Goofy hand-drawn self-portrait doodle (mismatched eyes + tongue out + cowlick) -->
      <g transform="translate(204 77) rotate(11)">
        <!-- Messy cowlick hair -->
        <path d="M-3 -13c-1-4 2-6 4-4 1-3 5-3 5 1" stroke="#3f2f29" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <!-- Slightly wobbly doodle head -->
        <path d="M-12 -2c0-8 5-12 12-12s13 4 12 12c0 8-5 13-12 13s-12-5-12-13Z" fill="#fae5a8" stroke="#3f2f29" stroke-width="2.1" stroke-linejoin="round" />
        <!-- Left eye: big derpy wide circle looking sideways -->
        <circle cx="-4.5" cy="-2.5" r="3.1" fill="#fffaf0" stroke="#3f2f29" stroke-width="1.6" />
        <circle cx="-3.4" cy="-2.2" r="1.2" fill="#3f2f29" />
        <!-- Right eye: goofy squeezed wink -->
        <path d="M2.2 -4.5l4.2 2-4.2 2" stroke="#3f2f29" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Goofy blush ticks -->
        <path d="M-9 2.5l2.2-.8M6.5 2.5l2.2-.8" stroke="#df8a74" stroke-width="1.5" stroke-linecap="round" />
        <!-- Crooked grin + playful tongue sticking out -->
        <path d="M-5.5 4.2q5.5 4.2 10.5-0.4" stroke="#3f2f29" stroke-width="1.8" stroke-linecap="round" fill="none" />
        <path d="M1 5.6c.4 4.2 4.6 4.4 4.6.2" fill="#e68470" stroke="#3f2f29" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
      </g>
      <path d="M52 102q78-4 156 1" stroke="#c89e7c" stroke-width="2.2" stroke-linecap="round" />
      <text x="130" y="129" text-anchor="middle" fill="#6d564c" font-family="'ZCOOL KuaiLe', 'Caveat', 'Segoe Print', 'KaiTi', cursive" font-size="13.5" letter-spacing="0.8">一个努力成为摄影师的学生</text>
    </g>
  </svg>

  <!-- ACT 1: BEDROOM DESK -->
  <svg v-else-if="name === 'bed-desk'" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Laptop -->
    <rect x="64" y="54" width="96" height="62" rx="6" fill="#465259" stroke="#3b2c26" stroke-width="4" />
    <rect x="72" y="62" width="80" height="46" rx="3" fill="#6b838c" />
    <path d="M84 78h34M84 88h48M84 98h26" stroke="#dce8e8" stroke-width="3" stroke-linecap="round" opacity=".7" />
    <rect x="48" y="116" width="128" height="9" rx="4" fill="#3b454b" stroke="#3b2c26" stroke-width="4" />
    <!-- Coffee mug -->
    <rect x="196" y="96" width="26" height="28" rx="4" fill="#f5e6cc" stroke="#3b2c26" stroke-width="3.5" />
    <path d="M222 103h6a6 6 0 0 1 0 12h-6" stroke="#3b2c26" stroke-width="3.5" stroke-linecap="round" />
    <path d="M204 88c0-4 4-4 4-8M213 88c0-4 4-4 4-8" stroke="#f5e6cc" stroke-width="2.5" stroke-linecap="round" opacity=".75" />
    <!-- Desk top & drawers -->
    <rect x="16" y="124" width="248" height="16" rx="5" fill="#b7836c" stroke="#3b2c26" stroke-width="4" />
    <rect x="28" y="140" width="16" height="58" rx="3" fill="#8b5e4c" stroke="#3b2c26" stroke-width="4" />
    <rect x="236" y="140" width="16" height="58" rx="3" fill="#8b5e4c" stroke="#3b2c26" stroke-width="4" />
    <rect x="162" y="140" width="74" height="48" rx="3" fill="#9c6c59" stroke="#3b2c26" stroke-width="4" />
    <line x1="162" y1="164" x2="236" y2="164" stroke="#3b2c26" stroke-width="3.5" />
    <line x1="191" y1="152" x2="207" y2="152" stroke="#f2d5a7" stroke-width="4" stroke-linecap="round" />
    <line x1="191" y1="176" x2="207" y2="176" stroke="#f2d5a7" stroke-width="4" stroke-linecap="round" />
  </svg>

  <!-- ACT 1: BEDROOM NIGHTSTAND + LAMP + PLANT -->
  <svg v-else-if="name === 'bed-nightstand'" viewBox="0 0 210 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Warm lamp glow -->
    <polygon points="44,82 104,82 126,134 22,134" fill="#ffe8a8" opacity=".24" />
    <!-- Lamp -->
    <path d="M52 46h44l12 38H40l12-38Z" fill="#f6e0a8" stroke="#3b2c26" stroke-width="4" stroke-linejoin="round" />
    <line x1="74" y1="84" x2="74" y2="128" stroke="#3b2c26" stroke-width="5" stroke-linecap="round" />
    <rect x="56" y="126" width="36" height="8" rx="4" fill="#7c6358" stroke="#3b2c26" stroke-width="3.5" />
    <!-- Potted plant -->
    <path d="M148 106c-14-14-20-30-6-36 10-4 14 14 14 36Z" fill="#6b8f64" stroke="#3b2c26" stroke-width="3.5" stroke-linejoin="round" />
    <path d="M158 106c14-16 24-28 12-38-10-8-18 12-16 38Z" fill="#7fa374" stroke="#3b2c26" stroke-width="3.5" stroke-linejoin="round" />
    <path d="M138 106h34l-5 28h-24l-5-28Z" fill="#c78367" stroke="#3b2c26" stroke-width="3.5" stroke-linejoin="round" />
    <!-- Nightstand -->
    <rect x="24" y="134" width="162" height="14" rx="4" fill="#b7836c" stroke="#3b2c26" stroke-width="4" />
    <rect x="34" y="148" width="142" height="48" rx="3" fill="#9c6c59" stroke="#3b2c26" stroke-width="4" />
    <line x1="92" y1="172" x2="118" y2="172" stroke="#f2d5a7" stroke-width="4.5" stroke-linecap="round" />
    <rect x="42" y="196" width="14" height="14" rx="2" fill="#7a5244" stroke="#3b2c26" stroke-width="3.5" />
    <rect x="154" y="196" width="14" height="14" rx="2" fill="#7a5244" stroke="#3b2c26" stroke-width="3.5" />
  </svg>

  <!-- ACT 1: BED BACK (HEADBOARD & PILLOW) -->
  <svg v-else-if="name === 'bed-back'" viewBox="0 0 420 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="34" y="28" width="352" height="140" rx="18" fill="#8b5e4c" stroke="#3b2c26" stroke-width="5" />
    <rect x="52" y="46" width="316" height="104" rx="10" fill="#a2705d" stroke="#3b2c26" stroke-width="3.5" />
    <!-- Pillows -->
    <rect x="74" y="92" width="124" height="58" rx="20" fill="#f7eed8" stroke="#3b2c26" stroke-width="4" />
    <rect x="222" y="92" width="124" height="58" rx="20" fill="#f7eed8" stroke="#3b2c26" stroke-width="4" />
  </svg>

  <!-- ACT 1: BED FRONT (DUVET & FOOTBOARD) -->
  <svg v-else-if="name === 'bed-front'" viewBox="0 0 420 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Folded warm duvet -->
    <path d="M26 32c0-14 12-24 26-24h316c14 0 26 10 26 24v64H26V32Z" fill="#e6b99c" stroke="#3b2c26" stroke-width="5" />
    <path d="M26 38c60 12 120-8 184 4s124 8 184-4v22H26V38Z" fill="#f5e6cc" stroke="#3b2c26" stroke-width="4" />
    <!-- Wooden bed frame & legs grounded flush at y=140 -->
    <rect x="20" y="88" width="380" height="28" rx="6" fill="#9c6c59" stroke="#3b2c26" stroke-width="5" />
    <rect x="36" y="116" width="20" height="24" rx="4" fill="#7a5244" stroke="#3b2c26" stroke-width="4.5" />
    <rect x="364" y="116" width="20" height="24" rx="4" fill="#7a5244" stroke="#3b2c26" stroke-width="4.5" />
  </svg>

  <!-- ACT 2: STUDIO PENDANT LIGHT -->
  <svg v-else-if="name === 'studio-light'" viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <line x1="60" y1="0" x2="60" y2="54" stroke="#3b3e3c" stroke-width="4" />
    <polygon points="24,96 96,96 116,140 4,140" fill="#fff7d6" opacity=".28" />
    <path d="M40 54h40l18 42H22l18-42Z" fill="#475450" stroke="#2d3633" stroke-width="4" stroke-linejoin="round" />
    <ellipse cx="60" cy="96" rx="22" ry="6" fill="#fff4c4" />
  </svg>

  <!-- ACT 2: STUDIO SOFTBOX STAND -->
  <svg v-else-if="name === 'studio-softbox'" viewBox="0 0 190 310" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Light beam -->
    <polygon points="122,42 190,10 190,180 116,132" fill="#fff7dc" opacity=".26" />
    <!-- Softbox hood -->
    <path d="M42 64 114 34l16 100-74-18-14-52Z" fill="#3a4542" stroke="#28312e" stroke-width="4.5" stroke-linejoin="round" />
    <polygon points="114,34 130,134 116,130 102,40" fill="#f9f5e6" stroke="#28312e" stroke-width="3.5" stroke-linejoin="round" />
    <!-- Stand pole & tripod legs flush at y=310 -->
    <line x1="78" y1="120" x2="78" y2="246" stroke="#333c3a" stroke-width="7" stroke-linecap="round" />
    <line x1="78" y1="240" x2="30" y2="308" stroke="#333c3a" stroke-width="6.5" stroke-linecap="round" />
    <line x1="78" y1="240" x2="126" y2="308" stroke="#333c3a" stroke-width="6.5" stroke-linecap="round" />
    <line x1="78" y1="240" x2="78" y2="308" stroke="#333c3a" stroke-width="6" stroke-linecap="round" />
    <circle cx="78" cy="240" r="7" fill="#63736e" stroke="#28312e" stroke-width="3" />
  </svg>

  <!-- ACT 2: PHOTO 1 THUMBNAIL — P1029617 (BRIGHT SKY & REEDS COLOR BLOCKS) -->
  <svg v-else-if="name === 'studio-photo-1'" viewBox="0 0 116 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="6" y="10" width="104" height="94" rx="5" fill="#f7f0dc" stroke="#3b342f" stroke-width="4" />
    <!-- Bright blue sky -->
    <rect x="17" y="21" width="82" height="60" rx="2" fill="#46a3e8" />
    <rect x="17" y="21" width="44" height="32" rx="2" fill="#77c3f5" opacity=".65" />
    <!-- Golden-green reed stems & grass base -->
    <path d="M17 81V57l22 7 18-10 22 10 20-4v21H17Z" fill="#7f8f3b" />
    <path d="M17 81V65l28-6 26 9 28-6v19H17Z" fill="#c9a544" opacity=".82" />
    <!-- Soft off-white swaying reed plumes -->
    <ellipse cx="32" cy="54" rx="11" ry="5" transform="rotate(-12 32 54)" fill="#ece9e1" />
    <ellipse cx="52" cy="49" rx="12" ry="5.5" transform="rotate(8 52 49)" fill="#f2efe8" />
    <ellipse cx="75" cy="56" rx="11" ry="5" transform="rotate(-8 75 56)" fill="#e6e3db" />
    <ellipse cx="44" cy="63" rx="10" ry="4.5" transform="rotate(6 44 63)" fill="#e8e4da" />
    <circle cx="58" cy="10" r="5.5" fill="#5aa5db" stroke="#3b342f" stroke-width="2.5" />
  </svg>

  <!-- ACT 2: PHOTO 2 THUMBNAIL — P1029590 (BACKLIT TWIN SKYSCRAPERS COLOR BLOCKS) -->
  <svg v-else-if="name === 'studio-photo-2'" viewBox="0 0 116 126" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="6" y="10" width="104" height="110" rx="5" fill="#f7f0dc" stroke="#3b342f" stroke-width="4" />
    <!-- Misty backlit sky -->
    <rect x="17" y="21" width="82" height="74" rx="2" fill="#768794" />
    <rect x="28" y="42" width="52" height="53" fill="#e8ece9" opacity=".82" />
    <!-- Distant hazy glass tower in sunlit gap -->
    <polygon points="36,95 36,64 62,71 64,95" fill="#b7c2c4" />
    <polygon points="55,70 62,71 64,95 55,95" fill="#f5efd9" opacity=".8" />
    <!-- Left dark high-rise tower -->
    <polygon points="17,95 17,40 34,47 36,95" fill="#31343a" />
    <!-- Right taller dark high-rise tower -->
    <polygon points="68,95 64,28 99,21 99,95" fill="#252830" />
    <rect x="76" y="29" width="4" height="66" fill="#3c434f" opacity=".6" />
    <circle cx="58" cy="10" r="5.5" fill="#d9b468" stroke="#3b342f" stroke-width="2.5" />
  </svg>

  <!-- ACT 2: PHOTO 3 THUMBNAIL — P1029593 (GOLDEN CHRYSANTHEMUMS IN SHADOW COLOR BLOCKS) -->
  <svg v-else-if="name === 'studio-photo-3'" viewBox="0 0 116 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="6" y="10" width="104" height="94" rx="5" fill="#f7f0dc" stroke="#3b342f" stroke-width="4" />
    <!-- Deep forest shadow backdrop -->
    <rect x="17" y="21" width="82" height="60" rx="2" fill="#1a2414" />
    <!-- Left green leaf cluster -->
    <path d="M17 26c16 2 24 12 22 24-12 4-20 0-22-4V26Z" fill="#3e6126" />
    <path d="M17 38c14-4 24 0 28 10-10 6-20 4-28 0V38Z" fill="#527a32" />
    <!-- Top-right muted crimson-white bloom -->
    <circle cx="75" cy="28" r="10" fill="#8f4a48" />
    <circle cx="77" cy="25" r="6" fill="#cbb2aa" opacity=".8" />
    <!-- Vibrant golden-yellow chrysanthemum cluster -->
    <circle cx="48" cy="52" r="9" fill="#c99316" />
    <circle cx="62" cy="51" r="10" fill="#f4cc24" />
    <circle cx="77" cy="49" r="8.5" fill="#f7d638" />
    <circle cx="88" cy="56" r="7.5" fill="#e5b81e" />
    <circle cx="38" cy="68" r="9.5" fill="#b38214" />
    <circle cx="56" cy="69" r="10" fill="#d9a51a" />
    <circle cx="76" cy="70" r="10.5" fill="#c79215" />
    <circle cx="91" cy="72" r="8" fill="#a87712" />
    <circle cx="58" cy="10" r="5.5" fill="#cf7d63" stroke="#3b342f" stroke-width="2.5" />
  </svg>

  <!-- ACT 2: DIRECTOR CHAIR + PLANT -->
  <svg v-else-if="name === 'studio-chair'" viewBox="0 0 250 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Director chair -->
    <rect x="26" y="44" width="114" height="36" rx="6" fill="#435752" stroke="#2d3633" stroke-width="4.5" />
    <path d="M56 62h54" stroke="#f5e6cc" stroke-width="3.5" stroke-linecap="round" opacity=".7" />
    <line x1="30" y1="36" x2="30" y2="132" stroke="#9e6d53" stroke-width="8" stroke-linecap="round" />
    <line x1="136" y1="36" x2="136" y2="132" stroke="#9e6d53" stroke-width="8" stroke-linecap="round" />
    <rect x="22" y="106" width="122" height="10" rx="5" fill="#b78366" stroke="#2d3633" stroke-width="3.5" />
    <rect x="26" y="128" width="114" height="14" rx="5" fill="#435752" stroke="#2d3633" stroke-width="4" />
    <!-- X-legs flush at y=220 -->
    <line x1="34" y1="142" x2="132" y2="218" stroke="#9e6d53" stroke-width="8" stroke-linecap="round" />
    <line x1="132" y1="142" x2="34" y2="218" stroke="#9e6d53" stroke-width="8" stroke-linecap="round" />
    <!-- Potted plant beside chair -->
    <path d="M196 154c-18-18-24-42-8-48 14-6 18 18 16 48Z" fill="#6b8f64" stroke="#2d3633" stroke-width="4" stroke-linejoin="round" />
    <path d="M206 154c18-20 28-36 14-48-12-10-22 14-18 48Z" fill="#82a678" stroke="#2d3633" stroke-width="4" stroke-linejoin="round" />
    <path d="M178 154h48l-7 64h-34l-7-64Z" fill="#c98669" stroke="#2d3633" stroke-width="4.5" stroke-linejoin="round" />
  </svg>

  <!-- ACT 3: CAFE STOREFRONT + TRAFFIC LIGHT -->
  <svg v-else-if="name === 'street-cafe'" viewBox="0 0 330 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Cafe building -->
    <rect x="12" y="66" width="208" height="234" rx="6" fill="#b46a52" stroke="#3b2a24" stroke-width="5" />
    <!-- Roof trim -->
    <rect x="4" y="54" width="224" height="18" rx="5" fill="#8e4f3e" stroke="#3b2a24" stroke-width="4.5" />
    <!-- Cafe sign -->
    <rect x="46" y="78" width="140" height="26" rx="5" fill="#483630" stroke="#3b2a24" stroke-width="3.5" />
    <text x="116" y="96" text-anchor="middle" fill="#f7e4bc" font-size="13" font-weight="800" letter-spacing="2.5">STUDIO CAFE</text>
    <!-- Striped awning -->
    <path d="M8 112h216l10 34H-2l10-34Z" fill="#f5dfb9" stroke="#3b2a24" stroke-width="4.5" stroke-linejoin="round" />
    <path d="M36 112h30l-4 34H30l6-34ZM96 112h30v34H96v-34ZM156 112h30l6 34h-32l-4-34Z" fill="#c95f44" />
    <!-- Warm shop window & door -->
    <rect x="28" y="160" width="110" height="92" rx="6" fill="#f6d8a6" stroke="#3b2a24" stroke-width="4.5" />
    <line x1="36" y1="210" x2="130" y2="210" stroke="#c99f72" stroke-width="3" />
    <path d="M44 176l16-12M44 192l28-22" stroke="#fff7e2" stroke-width="4" stroke-linecap="round" opacity=".7" />
    <rect x="152" y="160" width="52" height="140" rx="5" fill="#6f4a3d" stroke="#3b2a24" stroke-width="4.5" />
    <rect x="162" y="172" width="32" height="60" rx="3" fill="#e9c896" stroke="#3b2a24" stroke-width="3" />
    <circle cx="192" cy="244" r="4" fill="#f5dfb9" />
    <!-- Traffic light flush at y=300 -->
    <rect x="268" y="138" width="14" height="162" rx="4" fill="#3a3d42" stroke="#242629" stroke-width="4" />
    <rect x="258" y="256" width="34" height="44" rx="4" fill="#4b4f56" stroke="#242629" stroke-width="4" />
    <rect x="250" y="34" width="50" height="114" rx="12" fill="#34383d" stroke="#242629" stroke-width="4.5" />
    <circle cx="275" cy="60" r="12" fill="#5e4441" stroke="#242629" stroke-width="3" />
    <circle cx="275" cy="91" r="12" fill="#6b5c42" stroke="#242629" stroke-width="3" />
    <circle cx="275" cy="122" r="12" fill="#77c288" stroke="#242629" stroke-width="3" />
    <circle cx="275" cy="122" r="17" fill="#77c288" opacity=".28" />
  </svg>

  <!-- ACT 3: STREETLAMP + CINEMA SHOWREEL BILLBOARD -->
  <svg v-else-if="name === 'street-billboard'" viewBox="0 0 340 310" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Classic streetlamp flush at y=310 -->
    <rect x="44" y="54" width="10" height="256" rx="4" fill="#463a37" stroke="#2b2321" stroke-width="3.5" />
    <path d="M49 56c0-20 14-30 34-30h12" stroke="#463a37" stroke-width="8" stroke-linecap="round" />
    <ellipse cx="95" cy="36" rx="18" ry="8" fill="#fce4a6" stroke="#2b2321" stroke-width="3.5" />
    <polygon points="78,42 112,42 128,116 62,116" fill="#fce4a6" opacity=".18" />
    <!-- Cinema Chalkboard Billboard flush at y=310 -->
    <rect x="160" y="232" width="14" height="78" fill="#594037" stroke="#2b2321" stroke-width="4" />
    <rect x="278" y="232" width="14" height="78" fill="#594037" stroke="#2b2321" stroke-width="4" />
    <rect x="122" y="84" width="206" height="152" rx="10" fill="#6b4b3d" stroke="#2b2321" stroke-width="5" />
    <rect x="133" y="95" width="184" height="130" rx="5" fill="#3a3837" />
    <!-- Handwritten chalk text (static, only the separate play button responds on hover) -->
    <g transform="rotate(-1.2 225 160)">
      <!-- Handwritten chalk title + hand-drawn chalk smiley face -->
      <text x="213" y="182" text-anchor="middle" fill="#f3efe4" font-family="'ZCOOL KuaiLe', 'Caveat', 'Segoe Print', 'KaiTi', cursive" font-size="16.5" letter-spacing="0.6">来看看我的作品吧</text>
      <g transform="translate(294 175) rotate(7)">
        <circle cx="0" cy="0" r="9.5" stroke="#f7df99" stroke-width="2" stroke-linecap="round" stroke-dasharray="56 3" />
        <circle cx="-3.2" cy="-2" r="1.2" fill="#f7df99" />
        <path d="M1.6 -2.4c1.2-1.4 2.8-1.4 3.8 0" stroke="#f7df99" stroke-width="1.6" stroke-linecap="round" />
        <path d="M-4.2 2.4c1.6 2.8 6.8 2.8 8.4 0" stroke="#f7df99" stroke-width="1.7" stroke-linecap="round" />
        <path d="M-6.4 1.6l1.3-.8M5.4 1.4l1.3-.8" stroke="#e89a85" stroke-width="1.3" stroke-linecap="round" opacity=".85" />
      </g>
      <!-- Subtle chalk underline -->
      <path d="M154 190q71-3 142 1" stroke="#f3efe4" stroke-width="1.8" stroke-linecap="round" opacity=".55" />
      <!-- Soft chalk-blue accent subtitle -->
      <text x="225" y="210" text-anchor="middle" fill="#94c8d8" font-family="'Caveat', 'ZCOOL KuaiLe', 'Segoe Print', cursive" font-size="15.5" font-weight="700" letter-spacing="1">SHOWREEL · 点击预览</text>
    </g>
  </svg>

  <!-- ACT 4: LEFT SIDE — NIGHT WINDOW + SIDE CONSOLE CABINET (FLUSH ON FLOOR) -->
  <svg v-else-if="name === 'edit-window'" viewBox="0 0 280 340" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Night window -->
    <rect x="26" y="12" width="154" height="168" rx="8" fill="#1b293b" stroke="#3c536b" stroke-width="9" />
    <circle cx="72" cy="58" r="15" fill="#f6e7ab" />
    <circle cx="80" cy="53" r="14" fill="#1b293b" />
    <circle cx="134" cy="46" r="2.8" fill="#fff2c2" />
    <circle cx="148" cy="76" r="2.2" fill="#fff2c2" />
    <circle cx="114" cy="84" r="2" fill="#fff2c2" />
    <path d="M31 175v-46h28v18h24v-28h34v32h24v-16h34v40H31Z" fill="#121d2b" />
    <line x1="103" y1="12" x2="103" y2="180" stroke="#3c536b" stroke-width="6" />
    <line x1="26" y1="96" x2="180" y2="96" stroke="#3c536b" stroke-width="6" />
    <!-- Warm side desk / audio cabinet grounded flush at y=340 -->
    <polygon points="156,196 206,196 226,246 136,246" fill="#fae29e" opacity=".16" />
    <path d="M164 170h34l10 26h-54l10-26Z" fill="#f5dca0" stroke="#2c3d4f" stroke-width="3.5" stroke-linejoin="round" />
    <line x1="181" y1="196" x2="181" y2="238" stroke="#4d657d" stroke-width="5" stroke-linecap="round" />
    <rect x="166" y="236" width="30" height="6" rx="3" fill="#4d657d" />
    <!-- Film reels & laptop on side desk -->
    <circle cx="64" cy="224" r="16" fill="#32475e" stroke="#627d96" stroke-width="3.5" />
    <circle cx="64" cy="224" r="5" fill="#e9c778" />
    <rect x="92" y="216" width="44" height="24" rx="4" fill="#2c3e52" stroke="#536e8a" stroke-width="3" />
    <rect x="20" y="242" width="218" height="14" rx="5" fill="#4c647d" stroke="#1e2d3d" stroke-width="4" />
    <rect x="30" y="256" width="198" height="64" rx="3" fill="#27394d" stroke="#1e2d3d" stroke-width="4" />
    <line x1="129" y1="256" x2="129" y2="320" stroke="#1e2d3d" stroke-width="4" />
    <line x1="70" y1="288" x2="88" y2="288" stroke="#d8b982" stroke-width="4" stroke-linecap="round" />
    <line x1="170" y1="288" x2="188" y2="288" stroke="#d8b982" stroke-width="4" stroke-linecap="round" />
    <rect x="38" y="320" width="14" height="20" rx="2" fill="#1e2d3d" />
    <rect x="206" y="320" width="14" height="20" rx="2" fill="#1e2d3d" />
  </svg>

  <!-- ACT 4: CLEAN WALL-MOUNTED TIMELINE MONITOR (NO OUTER FRAME, NO CLICK) -->
  <svg v-else-if="name === 'edit-studio-wall'" viewBox="0 0 320 164" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="6" y="6" width="308" height="152" rx="10" fill="#121e2b" stroke="#536f8a" stroke-width="5" />
    <!-- Integrated slate header -->
    <rect x="18" y="16" width="284" height="26" rx="4" fill="#1d2e40" />
    <circle cx="32" cy="29" r="4" fill="#d88475" />
    <text x="44" y="33" fill="#f7ebd0" font-size="12" font-weight="800" letter-spacing="1">把片段，连成故事</text>
    <text x="292" y="33" text-anchor="end" fill="#8fb2c9" font-size="10" font-weight="700">REC 24FPS</text>
  </svg>

  <!-- ACT 4: FOREGROUND DESK + REAR-FACING MONITOR (CLEAN STANDARD RECTANGULAR BACK) -->
  <svg v-else-if="name === 'edit-rear-desk'" viewBox="0 0 420 185" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Clean standard rectangular rear casing of desktop monitor -->
    <rect x="122" y="14" width="176" height="96" rx="6" fill="#32465c" stroke="#1b2836" stroke-width="4.5" />
    <!-- Subtle center rear logo -->
    <circle cx="210" cy="60" r="8" fill="#465f7a" />
    <!-- Monitor rear stand neck & foot -->
    <path d="M196 110h28l6 20h-40l6-20Z" fill="#465f7a" stroke="#1b2836" stroke-width="3.5" stroke-linejoin="round" />
    <rect x="172" y="128" width="76" height="6" rx="3" fill="#536e8a" />
    <!-- Small coffee cup on desk corner -->
    <rect x="336" y="110" width="22" height="24" rx="4" fill="#e8d8ba" stroke="#1b2836" stroke-width="3" />
    <path d="M358 116h5a5 5 0 0 1 0 10h-5" stroke="#1b2836" stroke-width="3" stroke-linecap="round" />
    <!-- Editing desk surface & legs flush at y=185 -->
    <rect x="16" y="132" width="388" height="16" rx="5" fill="#445c75" stroke="#1b2836" stroke-width="4.5" />
    <rect x="38" y="148" width="16" height="37" rx="3" fill="#2c3f54" stroke="#1b2836" stroke-width="3.5" />
    <rect x="366" y="148" width="16" height="37" rx="3" fill="#2c3f54" stroke="#1b2836" stroke-width="3.5" />
  </svg>

  <!-- ACT 4: RIGHT SIDE — STUDIO SPEAKER TOWER & GEAR SHELF (FLUSH ON FLOOR) -->
  <svg v-else-if="name === 'edit-shelf'" viewBox="0 0 220 320" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="26" y="24" width="168" height="296" rx="8" fill="#223347" stroke="#425b73" stroke-width="5.5" />
    <line x1="26" y1="112" x2="194" y2="112" stroke="#425b73" stroke-width="5.5" />
    <line x1="26" y1="208" x2="194" y2="208" stroke="#425b73" stroke-width="5.5" />
    <!-- Top shelf: studio books & camera lens -->
    <rect x="44" y="54" width="18" height="55" rx="2" fill="#c97d6b" />
    <rect x="66" y="46" width="16" height="63" rx="2" fill="#e6c37a" />
    <rect x="86" y="60" width="20" height="49" rx="2" fill="#7aa9a8" />
    <rect x="136" y="68" width="36" height="41" rx="6" fill="#3a4c5e" stroke="#637b92" stroke-width="3" />
    <!-- Middle shelf: studio monitor speaker with warm amber woofer -->
    <rect x="60" y="128" width="100" height="76" rx="8" fill="#2f4358" stroke="#6b8399" stroke-width="4" />
    <circle cx="92" cy="166" r="18" fill="#192533" stroke="#e8c87d" stroke-width="3.5" />
    <circle cx="92" cy="166" r="6" fill="#32465b" />
    <circle cx="136" cy="152" r="9" fill="#192533" stroke="#9ab0c4" stroke-width="2.5" />
    <rect x="128" y="176" width="16" height="5" rx="2" fill="#77c288" />
    <!-- Bottom shelf: vinyl / storage crates -->
    <rect x="44" y="244" width="60" height="70" rx="4" fill="#395066" />
    <rect x="114" y="254" width="62" height="60" rx="4" fill="#476078" />
  </svg>

  <!-- ACT 5: BALCONY LEFT — STANDING WARM FLOOR LANTERN (NO POTTED PLANT) -->
  <svg v-else-if="name === 'balcony-lantern'" viewBox="0 0 120 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Standing warm wooden/iron balcony lantern grounded flush at y=190 -->
    <path d="M44 68c0-10 32-10 32 0" stroke="#7d6a62" stroke-width="4" stroke-linecap="round" />
    <path d="M32 76h56l-8-10H40l-8 10Z" fill="#5b4c46" stroke="#2b2320" stroke-width="3.5" stroke-linejoin="round" />
    <rect x="36" y="76" width="48" height="72" rx="4" fill="#2c333c" stroke="#2b2320" stroke-width="4" />
    <!-- Warm candle glow inside glass -->
    <rect x="43" y="83" width="34" height="58" rx="3" fill="#f7e1a0" opacity=".9" />
    <ellipse cx="60" cy="114" rx="7" ry="12" fill="#fff8de" />
    <rect x="54" y="124" width="12" height="17" rx="2" fill="#e8c37a" />
    <!-- Lantern base & short wooden stool flush at y=190 -->
    <rect x="28" y="148" width="64" height="10" rx="4" fill="#6e5a52" stroke="#2b2320" stroke-width="3.5" />
    <rect x="38" y="158" width="10" height="32" rx="2" fill="#54443e" stroke="#2b2320" stroke-width="3.5" />
    <rect x="72" y="158" width="10" height="32" rx="2" fill="#54443e" stroke="#2b2320" stroke-width="3.5" />
  </svg>

  <!-- ACT 5: BALCONY TABLE + LAPTOP (SIMPLIFIED DOUYIN PROFILE COLOR BLOCKS) + PLANT -->
  <svg v-else-if="name === 'balcony-table'" viewBox="0 0 260 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- Laptop bezel -->
    <rect x="60" y="42" width="104" height="68" rx="6" fill="#161823" stroke="#7d6e67" stroke-width="4.5" />
    <!-- Simplified Douyin profile UI in pure solid color blocks -->
    <g>
      <!-- Left sidebar -->
      <rect x="62.5" y="44.5" width="13.5" height="63" rx="2" fill="#11131c" />
      <rect x="65" y="47" width="3.5" height="3.5" rx="1" fill="#25f4ee" />
      <rect x="66.2" y="47.8" width="3.5" height="3.5" rx="1" fill="#fe2c55" />
      <rect x="65" y="55" width="8.5" height="2.4" rx="1" fill="#2e3142" />
      <rect x="65" y="60" width="8.5" height="2.4" rx="1" fill="#2e3142" />
      <rect x="65" y="66" width="8.5" height="4" rx="1.2" fill="#3a3e54" />
      <rect x="65" y="73" width="8.5" height="2.4" rx="1" fill="#2e3142" />
      <rect x="65" y="78" width="8.5" height="2.4" rx="1" fill="#2e3142" />
      <rect x="65" y="96" width="8.5" height="4" rx="1.5" fill="#1d3540" />
      <!-- Top purple-indigo banner -->
      <rect x="76" y="44.5" width="85.5" height="24" fill="#271d45" />
      <rect x="122" y="44.5" width="39.5" height="24" fill="#33225c" opacity=".65" />
      <!-- Search bar pill -->
      <rect x="100" y="47" width="34" height="4.5" rx="2" fill="#3d3757" />
      <!-- Circular sky-cloud avatar -->
      <circle cx="86" cy="58" r="5.8" fill="#4f8ec7" />
      <ellipse cx="86" cy="58.5" rx="3.4" ry="2.2" fill="#edf2f7" />
      <path d="M81 61.5h10v2.5H81Z" fill="#364f40" />
      <!-- Profile meta color bars + red CTA button -->
      <rect x="95" y="54.5" width="16" height="2.6" rx="1" fill="#d9dce8" />
      <rect x="113" y="54.5" width="8" height="2.6" rx="1" fill="#fe2c55" />
      <rect x="95" y="59.5" width="24" height="2.2" rx="1" fill="#6f6a87" />
      <rect x="148" y="59.5" width="10.5" height="4.2" rx="1.5" fill="#fe2c55" />
      <!-- Tab strip -->
      <rect x="79" y="71" width="9" height="2.2" rx="1" fill="#f0f2f8" />
      <rect x="79" y="74.2" width="9" height="1.3" rx=".6" fill="#fe2c55" />
      <rect x="91" y="71" width="9" height="2.2" rx="1" fill="#4a4d60" />
      <rect x="103" y="71" width="11" height="2.2" rx="1" fill="#4a4d60" />
      <rect x="117" y="71" width="9" height="2.2" rx="1" fill="#4a4d60" />
      <!-- 5 video thumbnail pure color blocks -->
      <!-- 1: green & light gray -->
      <rect x="79" y="78" width="14.5" height="26" rx="2" fill="#486852" />
      <rect x="79" y="85" width="14.5" height="10" fill="#bfd0cf" />
      <!-- 2: warm reed brown & tan -->
      <rect x="95.5" y="78" width="14.5" height="26" rx="2" fill="#6e533a" />
      <rect x="100" y="82" width="10" height="14" rx="1.5" fill="#d4b085" />
      <!-- 3: deep dusk teal-blue & blossom -->
      <rect x="112" y="78" width="14.5" height="26" rx="2" fill="#175978" />
      <rect x="112" y="84" width="10" height="10" rx="2" fill="#c8876b" />
      <!-- 4: bright sky blue & wheat gold -->
      <rect x="128.5" y="78" width="14.5" height="26" rx="2" fill="#6cb4ef" />
      <rect x="128.5" y="92" width="14.5" height="12" rx="1.5" fill="#d5c482" />
      <!-- 5: dark sunset silhouette & golden glow -->
      <rect x="145" y="78" width="14.5" height="26" rx="2" fill="#2c2b24" />
      <rect x="145" y="78" width="14.5" height="12" rx="2" fill="#f2dfa8" />
    </g>
    <rect x="46" y="110" width="132" height="8" rx="4" fill="#6b5d58" />
    <!-- Plant -->
    <path d="M204 88c-12-14-14-28-4-32 8-4 12 12 10 32Z" fill="#5c7d5a" />
    <path d="M212 88c12-14 18-24 8-32-8-6-14 10-12 32Z" fill="#71946d" />
    <path d="M192 88h32l-4 30h-24l-4-30Z" fill="#b87a62" stroke="#3b2c26" stroke-width="3" />
    <!-- Bistro table grounded flush at y=210 -->
    <rect x="24" y="118" width="212" height="14" rx="5" fill="#a88370" stroke="#3b2c26" stroke-width="4" />
    <rect x="122" y="132" width="16" height="68" fill="#826558" stroke="#3b2c26" stroke-width="3.5" />
    <rect x="82" y="198" width="96" height="12" rx="6" fill="#70564b" stroke="#3b2c26" stroke-width="3.5" />
  </svg>

  <!-- ACT 5: NIGHT CITY SKYLINE -->
  <svg v-else-if="name === 'night-city'" viewBox="0 0 1440 300" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <!-- Far buildings -->
    <path d="M0 300V170h90v40h70V120h110v90h90V150h100v150H0Zm960 0V140h110v50h90V100h120v70h160v130H960Z" fill="#1d2633" />
    <!-- Mid buildings -->
    <path d="M30 300V190h110v110H30Zm160 0V155h95v145h-95Zm130 0V210h85v90h-85Zm680 0V185h100v115h-100Zm140 0V145h115v155h-115Zm155 0V195h120v105h-120Z" fill="#253142" />
    <!-- Warm lit windows -->
    <g fill="#f7e3a6" opacity=".88">
      <rect x="54" y="210" width="12" height="16" rx="2" /><rect x="84" y="210" width="12" height="16" rx="2" />
      <rect x="54" y="242" width="12" height="16" rx="2" /><rect x="108" y="242" width="12" height="16" rx="2" />
      <rect x="210" y="176" width="12" height="16" rx="2" /><rect x="242" y="198" width="12" height="16" rx="2" />
      <rect x="210" y="228" width="12" height="16" rx="2" /><rect x="346" y="232" width="12" height="14" rx="2" />
      <rect x="1026" y="206" width="12" height="16" rx="2" /><rect x="1058" y="232" width="12" height="16" rx="2" />
      <rect x="1166" y="168" width="12" height="16" rx="2" /><rect x="1202" y="168" width="12" height="16" rx="2" />
      <rect x="1202" y="204" width="12" height="16" rx="2" /><rect x="1166" y="238" width="12" height="16" rx="2" />
      <rect x="1325" y="216" width="12" height="16" rx="2" /><rect x="1362" y="244" width="12" height="16" rx="2" />
    </g>
  </svg>

  <!-- ACT 5: CURVED WARM FAIRY STRING LIGHTS -->
  <svg v-else-if="name === 'string-lights'" viewBox="0 0 1200 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M0 16 Q 600 112 1200 16" stroke="#8f8371" stroke-width="3" fill="none" />
    <g fill="#f7dfa0">
      <circle cx="130" cy="40" r="8" /><circle cx="130" cy="40" r="18" opacity=".24" />
      <circle cx="270" cy="56" r="8" /><circle cx="270" cy="56" r="18" opacity=".24" />
      <circle cx="430" cy="68" r="8" /><circle cx="430" cy="68" r="18" opacity=".24" />
      <circle cx="600" cy="72" r="9" /><circle cx="600" cy="72" r="20" opacity=".26" />
      <circle cx="770" cy="68" r="8" /><circle cx="770" cy="68" r="18" opacity=".24" />
      <circle cx="930" cy="56" r="8" /><circle cx="930" cy="56" r="18" opacity=".24" />
      <circle cx="1070" cy="40" r="8" /><circle cx="1070" cy="40" r="18" opacity=".24" />
    </g>
  </svg>
</template>
