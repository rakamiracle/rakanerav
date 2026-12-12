<template>
  <div class="coding-desk">
    <svg class="desk-art" viewBox="0 0 2172 724" preserveAspectRatio="xMidYMid slice" fill="none"
      aria-hidden="true" focusable="false">
      <defs>
        <image id="studio-artwork" href="/images/night-coding-studio.webp" width="2172" height="724"/>

        <!-- The soft edges blend the moving fingers into the stationary wrists and keyboard. -->
        <radialGradient id="studio-feather">
          <stop offset=".74" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>
        </radialGradient>
        <mask id="studio-left-hand" maskUnits="userSpaceOnUse" x="1008" y="517" width="125" height="96">
          <ellipse cx="1070" cy="565" rx="62" ry="48" fill="url(#studio-feather)"/>
        </mask>
        <mask id="studio-right-hand" maskUnits="userSpaceOnUse" x="1085" y="518" width="197" height="148">
          <ellipse cx="1183" cy="592" rx="98" ry="74" fill="url(#studio-feather)"/>
        </mask>

        <!-- Cut the three typed lines into tokens that match the pixel marks in the artwork. -->
        <clipPath id="studio-code-tokens">
          <path d="M1053 327h28v8h-28z m35 0h66v8h-66z m74 0h17v8h-17z"/>
          <path d="M1074 346h18v8h-18z m26 0h49v8h-49z m57 0h24v8h-24z m31 0h42v8h-42z"/>
          <path d="M1074 365h19v8h-19z m27 0h38v8h-38z m45 0h68v8h-68z"/>
        </clipPath>
      </defs>

      <use href="#studio-artwork"/>
      <g mask="url(#studio-left-hand)">
        <use class="desk-hand far-hand" href="#studio-artwork"/>
      </g>
      <g mask="url(#studio-right-hand)">
        <use class="desk-hand near-hand" href="#studio-artwork"/>
      </g>

      <g class="desk-code" clip-path="url(#studio-code-tokens)" stroke-width="8">
        <path class="code-stroke line-one" d="M1053 331h126" pathLength="1" stroke="#59c78e"/>
        <path class="code-stroke line-two" d="M1074 350h156" pathLength="1" stroke="#78c9a1"/>
        <path class="code-stroke line-three" d="M1074 369h140" pathLength="1" stroke="#56bb89"/>
      </g>
      <g stroke="#e4cdb2" stroke-width="4" opacity=".8">
        <path class="coffee-steam" d="M1534 498v-10h-4v-8h4v-6h4v-7"/>
        <path class="coffee-steam steam-back" d="M1551 496v-8h4v-6h-3v-7"/>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.coding-desk {
  width: min(100%, 44rem);
  aspect-ratio: 3;
  overflow: hidden;
  border-radius: .7rem;
  background: #151f2a;
}
.desk-art { width: 100%; height: 100%; display: block; pointer-events: none; }
.coffee-steam { opacity: .32; }

@media (max-width: 40rem) {
  .coding-desk { aspect-ratio: 1.85; }
}

@media (prefers-reduced-motion: no-preference) {
  .desk-hand { animation: keystroke 1.28s ease-in-out infinite; }
  .far-hand { transform-origin: 1028px 571px; animation-delay: -.53s; }
  .near-hand { transform-origin: 1105px 645px; }
  .desk-code { animation: clear-screen-lines 7.2s ease-in-out infinite; }
  .code-stroke { stroke-dasharray: 1; }
  .line-one { animation: type-first-line 7.2s steps(14, end) infinite; }
  .line-two { animation: type-second-line 7.2s steps(17, end) infinite; }
  .line-three { animation: type-third-line 7.2s steps(16, end) infinite; }
  .coffee-steam { animation: rising-steam 3.4s ease-in-out infinite; }
  .steam-back { animation-delay: -1.6s; }

  [inert] .desk-art :is(.desk-hand, .desk-code, .code-stroke, .coffee-steam) {
    animation-play-state: paused;
  }
}

@keyframes keystroke {
  0%, 42%, 82%, 100% { transform: rotate(0); }
  18% { transform: rotate(2.5deg); }
  62% { transform: rotate(1.7deg); }
}
@keyframes type-first-line {
  0%, 4% { stroke-dashoffset: 1; }
  29%, 100% { stroke-dashoffset: 0; }
}
@keyframes type-second-line {
  0%, 32% { stroke-dashoffset: 1; }
  56%, 100% { stroke-dashoffset: 0; }
}
@keyframes type-third-line {
  0%, 59% { stroke-dashoffset: 1; }
  80%, 100% { stroke-dashoffset: 0; }
}
@keyframes clear-screen-lines {
  0%, 90% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes rising-steam {
  0% { opacity: 0; transform: translate(0, 3px); }
  24%, 52% { opacity: .65; }
  100% { opacity: 0; transform: translate(8px, -27px); }
}
</style>
