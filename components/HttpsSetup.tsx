"use client";

import { useEffect, useRef } from "react";

// How HTTPS works, shown on a desk setup: DNS lookup, TLS handshake, then an encrypted request and response.
// Built from SVG with SMIL timing (14s loop). For reduced motion it rests on the finished, encrypted frame.
const steps = [
  { title: "Type the address", body: "You type the site's address and press Enter." },
  { title: "Find the server", body: "DNS turns docintel.co.ke into the server's IP address." },
  { title: "Handshake", body: "Browser and server say hello, the certificate is checked, and both agree on keys." },
  { title: "Encrypted request", body: "The browser asks for the page. Only the server can read it." },
  { title: "Encrypted response", body: "The server answers 200 OK and the page appears." },
];

export default function HttpsSetup() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (mq.matches) {
        svg.pauseAnimations();
        svg.setCurrentTime(12.2);
      } else {
        svg.unpauseAnimations();
      }
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <figure className="hs glass-frame">
      <svg ref={svgRef} viewBox="0 20 520 480" role="img" aria-labelledby="hs-title hs-desc" className="hs-svg">
        <title id="hs-title">How HTTPS works, shown on a desk setup</title>
        <desc id="hs-desc">
          A computer looks up the server&apos;s address with DNS, agrees encryption keys with the server in a TLS handshake, then
          sends an encrypted request and gets an encrypted page back.
        </desc>

<defs>
  <linearGradient id="hs-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef2f3"/><stop offset="1" stopColor="#e3e9eb"/></linearGradient>
  <linearGradient id="hs-screen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbfcfc"/><stop offset="1" stopColor="#f1f4f5"/></linearGradient>
  <linearGradient id="hs-tower" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2f4652"/><stop offset="1" stopColor="#1a2b32"/></linearGradient>
  <linearGradient id="hs-rack" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#243640"/><stop offset="1" stopColor="#1a2b32"/></linearGradient>
  <clipPath id="hs-urlclip"><rect x="74" y="255" width="0" height="12"><animate attributeName="width" dur="14.0s" repeatCount="indefinite" values="0;0;118;118;0" keyTimes="0.0000;0.0214;0.1357;0.9714;1.0000" /></rect></clipPath>
</defs>
<rect width="520" height="560" fill="url(#hs-wall)"/>

{/* the internet: DNS and the DocIntel server */}
<path d="M450 400 L450 222 L110 222 L110 128" fill="none" stroke="#9aa5ab" strokeWidth="1.5" strokeDasharray="4 5">
  <animate attributeName="stroke" dur="14.0s" repeatCount="indefinite" values="#9aa5ab;#9aa5ab;#2e7566;#2e7566;#9aa5ab;#9aa5ab" keyTimes="0.0000;0.5571;0.5714;0.9571;0.9857;1.0000" />
</path>
<path d="M450 222 L450 200" fill="none" stroke="#9aa5ab" strokeWidth="1.5" strokeDasharray="4 5">
  <animate attributeName="stroke" dur="14.0s" repeatCount="indefinite" values="#9aa5ab;#9aa5ab;#2e7566;#2e7566;#9aa5ab;#9aa5ab" keyTimes="0.0000;0.5571;0.5714;0.9571;0.9857;1.0000" />
</path>

{/* DNS server */}
<g>
  <rect x="50" y="60" width="120" height="68" rx="5" fill="#fbfcfc" stroke="#cfd6d9"/>
  <rect x="62" y="72" width="96" height="12" rx="2" fill="#e3e9eb"/>
  <rect x="62" y="90" width="96" height="12" rx="2" fill="#e3e9eb"/>
  <circle cx="150" cy="78" r="2.5" fill="#2e7566"><animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="1;1;0.2;1;0.2;1;1" keyTimes="0.0000;0.2143;0.2250;0.2357;0.2464;0.2571;1.0000" /></circle>
  <circle cx="150" cy="96" r="2.5" fill="#58666f"/>
  <text x="110" y="120" textAnchor="middle" className="hs-lbl">DNS</text>
</g>

{/* server rack */}
<g>
  <rect x="380" y="44" width="120" height="156" rx="5" fill="url(#hs-rack)"/>
  <rect x="390" y="56" width="100" height="26" rx="2" fill="#2f4652"/><rect x="398" y="66" width="52" height="5" rx="2" fill="#1a2b32"/><circle cx="470" cy="69" r="2.6" fill="#abe5d8"><animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="1;1;0.15;1;0.15;1;0.15;1;1" keyTimes="0.0000;0.6357;0.6500;0.6643;0.6786;0.6929;0.7071;0.7214;1.0000" /></circle><circle cx="480" cy="69" r="2.6" fill="#58666f"/><rect x="390" y="90" width="100" height="26" rx="2" fill="#2f4652"/><rect x="398" y="100" width="52" height="5" rx="2" fill="#1a2b32"/><circle cx="470" cy="103" r="2.6" fill="#abe5d8"><animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="1;1;0.15;1;0.15;1;0.15;1;1" keyTimes="0.0000;0.6429;0.6571;0.6714;0.6857;0.7000;0.7143;0.7286;1.0000" /></circle><circle cx="480" cy="103" r="2.6" fill="#58666f"/><rect x="390" y="124" width="100" height="26" rx="2" fill="#2f4652"/><rect x="398" y="134" width="52" height="5" rx="2" fill="#1a2b32"/><circle cx="470" cy="137" r="2.6" fill="#abe5d8"><animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="1;1;0.15;1;0.15;1;0.15;1;1" keyTimes="0.0000;0.6500;0.6643;0.6786;0.6929;0.7071;0.7214;0.7357;1.0000" /></circle><circle cx="480" cy="137" r="2.6" fill="#58666f"/><rect x="390" y="158" width="100" height="26" rx="2" fill="#2f4652"/><rect x="398" y="168" width="52" height="5" rx="2" fill="#1a2b32"/><circle cx="470" cy="171" r="2.6" fill="#abe5d8"><animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="1;1;0.15;1;0.15;1;0.15;1;1" keyTimes="0.0000;0.6571;0.6714;0.6857;0.7000;0.7143;0.7286;0.7429;1.0000" /></circle><circle cx="480" cy="171" r="2.6" fill="#58666f"/>
  <text x="440" y="36" textAnchor="middle" className="hs-lbl">docintel.co.ke</text>
</g>

{/* certificate badge, shown while the browser checks it */}
<g opacity="0">
  <rect x="300" y="96" width="66" height="40" rx="4" fill="#fbfcfc" stroke="#2e7566"/>
  <rect x="309" y="105" width="34" height="4" rx="2" fill="#9aa5ab"/>
  <rect x="309" y="113" width="24" height="4" rx="2" fill="#9aa5ab"/>
  <circle cx="352" cy="122" r="7" fill="#2e7566"/><path d="M348.5 122 l2.5 2.5 l4.5 -5" fill="none" stroke="#fbfcfc" strokeWidth="1.8" strokeLinecap="round"/>
  <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0.0000;0.4286;0.4429;0.5429;0.5571;1.0000" />
</g>

{/* desk */}
<rect x="0" y="432" width="520" height="14" fill="#c7d1d5"/>
<rect x="0" y="446" width="520" height="114" fill="#d6dfe2"/>
<rect x="30" y="446" width="12" height="114" fill="#b9c4c9"/><rect x="478" y="446" width="12" height="114" fill="#b9c4c9"/>

{/* monitor */}
<g>
  <rect x="40" y="236" width="250" height="164" rx="7" fill="#1a2b32"/>
  <rect x="48" y="244" width="234" height="146" rx="2" fill="url(#hs-screen)"/>
  {/* browser chrome */}
  <rect x="48" y="244" width="234" height="28" fill="#e3e9eb"/>
  <circle cx="57" cy="251" r="2" fill="#9aa5ab"/><circle cx="64" cy="251" r="2" fill="#9aa5ab"/><circle cx="71" cy="251" r="2" fill="#9aa5ab"/>
  <rect x="56" y="254" width="218" height="14" rx="7" fill="#fbfcfc"/>
  {/* padlock in the address bar: open grey, then closed mint */}
  <g transform="translate(66 261)">
    <rect x="-3.5" y="-1" width="7" height="5.5" rx="1" fill="#9aa5ab"><animate attributeName="fill" dur="14.0s" repeatCount="indefinite" values="#9aa5ab;#9aa5ab;#2e7566;#2e7566;#9aa5ab;#9aa5ab" keyTimes="0.0000;0.5571;0.5714;0.9571;0.9857;1.0000" /></rect>
    <path d="M-2 -1 v-1.8 a2 2 0 0 1 4 0 v1.8" fill="none" stroke="#9aa5ab" strokeWidth="1.2"><animate attributeName="stroke" dur="14.0s" repeatCount="indefinite" values="#9aa5ab;#9aa5ab;#2e7566;#2e7566;#9aa5ab;#9aa5ab" keyTimes="0.0000;0.5571;0.5714;0.9571;0.9857;1.0000" /></path>
  </g>
  <text x="74" y="264.5" className="hs-url" clipPath="url(#hs-urlclip)">https://docintel.co.ke</text>
  {/* loading bar */}
  <rect x="48" y="272" width="0" height="2" fill="#2e7566"><animate attributeName="width" dur="14.0s" repeatCount="indefinite" values="0;0;60;150;234;0;0" keyTimes="0.0000;0.1500;0.3214;0.5857;0.8000;0.8143;1.0000" /></rect>
  {/* the page, drawn once the encrypted response arrives */}
  <g opacity="0">
    <rect x="60" y="284" width="90" height="10" rx="2" fill="#243640"/>
    <rect x="60" y="302" width="206" height="6" rx="3" fill="#cfd6d9"/>
    <rect x="60" y="314" width="170" height="6" rx="3" fill="#cfd6d9"/>
    <rect x="60" y="332" width="64" height="44" rx="3" fill="#abe5d8"/>
    <rect x="132" y="332" width="64" height="44" rx="3" fill="#e3e9eb"/>
    <rect x="204" y="332" width="64" height="44" rx="3" fill="#e3e9eb"/>
    <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0.0000;0.7929;0.8214;0.9571;0.9857;1.0000" />
  </g>
  {/* mouse pointer on screen */}
  <path d="M0 0 l0 12 l3.2 -3 l2.4 5 l2 -1 l-2.4 -5 l4.4 0 z" fill="#1a2b32" stroke="#fbfcfc" strokeWidth="0.8">
    <animateTransform attributeName="transform" type="translate" dur="14.0s" repeatCount="indefinite" values="230 340;230 340;200 300;200 300;230 340" keyTimes="0.0000;0.0571;0.1286;0.9571;1.0000"/>
  </path>
  <rect x="155" y="400" width="20" height="24" fill="#2f4652"/>
  <rect x="120" y="424" width="90" height="8" rx="3" fill="#2f4652"/>
</g>

{/* keyboard, keys flicker while typing */}
<g>
  <path d="M70 438 h176 l8 10 h-192 z" fill="#2f4652"/>
  <rect x="76" y="440.5" width="11" height="3" rx="1" fill="#58666f"><animate attributeName="fill" dur="14.0s" repeatCount="indefinite" values="#58666f;#58666f;#abe5d8;#58666f;#58666f" keyTimes="0.0000;0.0250;0.0300;0.0393;1.0000" /></rect><rect x="91" y="440.5" width="11" height="3" rx="1" fill="#58666f"><animate attributeName="fill" dur="14.0s" repeatCount="indefinite" values="#58666f;#58666f;#abe5d8;#58666f;#58666f" keyTimes="0.0000;0.0343;0.0393;0.0486;1.0000" /></rect><rect x="106" y="440.5" width="11" height="3" rx="1" fill="#58666f"><animate attributeName="fill" dur="14.0s" repeatCount="indefinite" values="#58666f;#58666f;#abe5d8;#58666f;#58666f" keyTimes="0.0000;0.0436;0.0486;0.0579;1.0000" /></rect><rect x="121" y="440.5" width="11" height="3" rx="1" fill="#58666f"><animate attributeName="fill" dur="14.0s" repeatCount="indefinite" values="#58666f;#58666f;#abe5d8;#58666f;#58666f" keyTimes="0.0000;0.0529;0.0579;0.0671;1.0000" /></rect><rect x="136" y="440.5" width="11" height="3" rx="1" fill="#58666f"><animate attributeName="fill" dur="14.0s" repeatCount="indefinite" values="#58666f;#58666f;#abe5d8;#58666f;#58666f" keyTimes="0.0000;0.0621;0.0671;0.0764;1.0000" /></rect><rect x="151" y="440.5" width="11" height="3" rx="1" fill="#58666f"><animate attributeName="fill" dur="14.0s" repeatCount="indefinite" values="#58666f;#58666f;#abe5d8;#58666f;#58666f" keyTimes="0.0000;0.0714;0.0764;0.0857;1.0000" /></rect><rect x="166" y="440.5" width="11" height="3" rx="1" fill="#58666f"><animate attributeName="fill" dur="14.0s" repeatCount="indefinite" values="#58666f;#58666f;#abe5d8;#58666f;#58666f" keyTimes="0.0000;0.0807;0.0857;0.0950;1.0000" /></rect><rect x="181" y="440.5" width="11" height="3" rx="1" fill="#58666f"><animate attributeName="fill" dur="14.0s" repeatCount="indefinite" values="#58666f;#58666f;#abe5d8;#58666f;#58666f" keyTimes="0.0000;0.0900;0.0950;0.1043;1.0000" /></rect><rect x="196" y="440.5" width="11" height="3" rx="1" fill="#58666f"><animate attributeName="fill" dur="14.0s" repeatCount="indefinite" values="#58666f;#58666f;#abe5d8;#58666f;#58666f" keyTimes="0.0000;0.0993;0.1043;0.1136;1.0000" /></rect><rect x="211" y="440.5" width="11" height="3" rx="1" fill="#58666f"><animate attributeName="fill" dur="14.0s" repeatCount="indefinite" values="#58666f;#58666f;#abe5d8;#58666f;#58666f" keyTimes="0.0000;0.1086;0.1136;0.1229;1.0000" /></rect><rect x="226" y="440.5" width="11" height="3" rx="1" fill="#58666f"><animate attributeName="fill" dur="14.0s" repeatCount="indefinite" values="#58666f;#58666f;#abe5d8;#58666f;#58666f" keyTimes="0.0000;0.1179;0.1229;0.1321;1.0000" /></rect>
</g>

{/* mouse, clicks to load the page */}
<g>
  <path d="M276 446 q0 -12 10 -12 q10 0 10 12 v4 q0 6 -10 6 q-10 0 -10 -6 z" fill="#2f4652"/>
  <rect x="279" y="437" width="7" height="6" rx="2" fill="#58666f"><animate attributeName="fill" dur="14.0s" repeatCount="indefinite" values="#58666f;#58666f;#abe5d8;#58666f;#58666f" keyTimes="0.0000;0.1321;0.1357;0.1536;1.0000" /></rect>
  <path d="M286 434 q4 -12 20 -6" fill="none" stroke="#2f4652" strokeWidth="1.5"/>
</g>

{/* tower */}
<g>
  <rect x="300" y="268" width="70" height="164" rx="5" fill="url(#hs-tower)"/>
  <rect x="308" y="280" width="54" height="6" rx="2" fill="#1a2b32"/>
  <rect x="308" y="292" width="54" height="6" rx="2" fill="#1a2b32"/>
  <circle cx="335" cy="350" r="20" fill="#1a2b32" stroke="#3a515c"/>
  <g transform="translate(335 350)">
    <g><path d="M0 0 q8 -6 14 -2" stroke="#58666f" strokeWidth="5" fill="none" strokeLinecap="round" transform="rotate(0)"/><path d="M0 0 q8 -6 14 -2" stroke="#58666f" strokeWidth="5" fill="none" strokeLinecap="round" transform="rotate(90)"/><path d="M0 0 q8 -6 14 -2" stroke="#58666f" strokeWidth="5" fill="none" strokeLinecap="round" transform="rotate(180)"/><path d="M0 0 q8 -6 14 -2" stroke="#58666f" strokeWidth="5" fill="none" strokeLinecap="round" transform="rotate(270)"/>
      <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="0.9s" repeatCount="indefinite"/></g>
    <circle r="4" fill="#2f4652"/>
  </g>
  <circle cx="335" cy="404" r="6" fill="none" stroke="#58666f" strokeWidth="1.5"/>
  <circle cx="335" cy="404" r="2" fill="#abe5d8"/>
  <rect x="352" y="416" width="8" height="3" rx="1" fill="#58666f"><animate attributeName="fill" dur="14.0s" repeatCount="indefinite" values="#58666f;#58666f;#abe5d8;#58666f;#abe5d8;#58666f;#58666f" keyTimes="0.0000;0.1571;0.1714;0.1857;0.5857;0.6143;1.0000" /></rect>
</g>

{/* router */}
<g>
  <path d="M426 398 v-26 M474 398 v-26" stroke="#2f4652" strokeWidth="3" strokeLinecap="round"/>
  <rect x="414" y="398" width="72" height="34" rx="5" fill="#2f4652"/>
  <circle cx="428" cy="420" r="2.2" fill="#abe5d8"><animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="1;0.3;1;0.3;1" keyTimes="0.0000;0.2500;0.5000;0.7143;1.0000" /></circle><circle cx="440" cy="420" r="2.2" fill="#abe5d8"><animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="1;0.3;1;0.3;1" keyTimes="0.0000;0.2714;0.5286;0.7286;1.0000" /></circle><circle cx="452" cy="420" r="2.2" fill="#abe5d8"><animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="1;0.3;1;0.3;1" keyTimes="0.0000;0.2929;0.5571;0.7429;1.0000" /></circle><circle cx="464" cy="420" r="2.2" fill="#abe5d8"><animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="1;0.3;1;0.3;1" keyTimes="0.0000;0.3143;0.5857;0.7571;1.0000" /></circle>
  <path d="M370 330 Q450 330 450 400" fill="none" stroke="#2f4652" strokeWidth="2.5"/>
  <text x="450" y="468" textAnchor="middle" className="hs-lbl">router</text>
</g>

{/* packets and what they carry */}
<g opacity="0"><circle r="6" fill="#fbfcfc"/>
  <animateMotion dur="14.0s" repeatCount="indefinite" path="M370 330 Q450 330 450 400 L450 222 L110 222 L110 128" keyPoints="0;0;1;1" keyTimes="0;0.1571;0.2286;1" calcMode="linear"/>
  <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.1571;0.1607;0.2286;0.2321;1"/></g>
<g opacity="0" transform="translate(198.2 197)"><rect width="143.6" height="18" rx="3" fill="#243640"/><text x="71.8" y="12.5" textAnchor="middle" className="hs-chip" fill="#fbfcfc">where is docintel.co.ke?</text>
  <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.1643;0.1750;0.2500;0.2607;1"/></g>
<g opacity="0"><circle r="6" fill="#abe5d8"/>
  <animateMotion dur="14.0s" repeatCount="indefinite" path="M370 330 Q450 330 450 400 L450 222 L110 222 L110 128" keyPoints="1;1;0;0" keyTimes="0;0.2500;0.3143;1" calcMode="linear"/>
  <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.2500;0.2536;0.3143;0.3179;1"/></g>
<g opacity="0" transform="translate(214.4 197)"><rect width="111.2" height="18" rx="3" fill="#2e7566"/><text x="55.6" y="12.5" textAnchor="middle" className="hs-chip" fill="#fbfcfc">at this IP address</text>
  <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.2571;0.2679;0.3286;0.3393;1"/></g>
<g opacity="0"><circle r="6" fill="#fbfcfc"/>
  <animateMotion dur="14.0s" repeatCount="indefinite" path="M370 330 Q450 330 450 400 L450 200" keyPoints="0;0;1;1" keyTimes="0;0.3357;0.4000;1" calcMode="linear"/>
  <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.3357;0.3393;0.4000;0.4036;1"/></g>
<g opacity="0" transform="translate(339.0 241)"><rect width="122.0" height="18" rx="3" fill="#243640"/><text x="61.0" y="12.5" textAnchor="middle" className="hs-chip" fill="#fbfcfc">hello, let's encrypt</text>
  <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.3429;0.3536;0.4214;0.4321;1"/></g>
<g opacity="0"><circle r="6" fill="#abe5d8"/>
  <animateMotion dur="14.0s" repeatCount="indefinite" path="M370 330 Q450 330 450 400 L450 200" keyPoints="1;1;0;0" keyTimes="0;0.4214;0.4857;1" calcMode="linear"/>
  <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.4214;0.4250;0.4857;0.4893;1"/></g>
<g opacity="0" transform="translate(363.3 241)"><rect width="73.4" height="18" rx="3" fill="#2e7566"/><text x="36.7" y="12.5" textAnchor="middle" className="hs-chip" fill="#fbfcfc">certificate</text>
  <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.4286;0.4393;0.5000;0.5107;1"/></g>
<g opacity="0"><circle r="6" fill="#fbfcfc"/>
  <animateMotion dur="14.0s" repeatCount="indefinite" path="M370 330 Q450 330 450 400 L450 200" keyPoints="0;0;1;1" keyTimes="0;0.5000;0.5571;1" calcMode="linear"/>
  <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.5000;0.5036;0.5571;0.5607;1"/></g>
<g opacity="0" transform="translate(363.3 241)"><rect width="73.4" height="18" rx="3" fill="#243640"/><text x="36.7" y="12.5" textAnchor="middle" className="hs-chip" fill="#fbfcfc">keys agreed</text>
  <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.5000;0.5107;0.5714;0.5821;1"/></g>
<g opacity="0"><rect x="-8" y="-7" width="16" height="13" rx="2.5" fill="#fbfcfc"/><path d="M-4 -7 v-3 a4 4 0 0 1 8 0 v3" fill="none" stroke="#fbfcfc" strokeWidth="2"/>
  <animateMotion dur="14.0s" repeatCount="indefinite" path="M370 330 Q450 330 450 400 L450 200" keyPoints="0;0;1;1" keyTimes="0;0.5929;0.6643;1" calcMode="linear"/>
  <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.5929;0.5964;0.6643;0.6679;1"/></g>
<g opacity="0" transform="translate(347.1 241)"><rect width="105.8" height="18" rx="3" fill="#243640"/><text x="52.9" y="12.5" textAnchor="middle" className="hs-chip" fill="#fbfcfc">GET / (encrypted)</text>
  <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.6000;0.6107;0.6786;0.6893;1"/></g>
<g opacity="0"><rect x="-8" y="-7" width="16" height="13" rx="2.5" fill="#abe5d8"/><path d="M-4 -7 v-3 a4 4 0 0 1 8 0 v3" fill="none" stroke="#abe5d8" strokeWidth="2"/>
  <animateMotion dur="14.0s" repeatCount="indefinite" path="M370 330 Q450 330 450 400 L450 200" keyPoints="1;1;0;0" keyTimes="0;0.7214;0.7929;1" calcMode="linear"/>
  <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.7214;0.7250;0.7929;0.7964;1"/></g>
<g opacity="0" transform="translate(344.4 241)"><rect width="111.2" height="18" rx="3" fill="#2e7566"/><text x="55.6" y="12.5" textAnchor="middle" className="hs-chip" fill="#fbfcfc">200 OK (encrypted)</text>
  <animate attributeName="opacity" dur="14.0s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.7286;0.7393;0.8071;0.8179;1"/></g>
      </svg>
      <figcaption>
        <ol className="hs-steps">
          {steps.map((s) => (
            <li key={s.title}>
              <strong>{s.title}</strong>
              <span>{s.body}</span>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
