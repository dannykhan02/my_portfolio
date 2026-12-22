import { person } from "@/content/site";

// Daniel at his desk: a rendered 3D scene in three layers (room, body, head) with live code on
// the monitor in between. All motion is CSS, so it rests for people who ask for reduced motion.
export default function AtWork() {
  return (
    <figure className="atwork glass-frame">
      <div
        className="desk"
        role="img"
        aria-label={`${person.name} at his desk, wearing headphones. Code for a ticket checkout is being typed on the monitor.`}
      >
        <img src="/desk-room.webp" alt="" width={1760} height={1100} loading="lazy" className="desk-room" />
        <svg viewBox="0 0 960 600" className="desk-layer" aria-hidden="true">
          <defs>
            <clipPath id="dk-screen">
              <rect x="417" y="241.5" width="370.6" height="212.2" />
            </clipPath>
          </defs>
          <g clipPath="url(#dk-screen)">
            <rect x="417" y="241" width="371" height="17" fill="#0d1a20" opacity="0.6" />
            <rect x="417" y="258" width="62" height="196" fill="#0d1a20" opacity="0.35" />
            <rect x="479" y="241" width="86" height="17" fill="#2d4b58" opacity="0.75" />
            <rect x="479" y="241" width="86" height="1.6" fill="#8fd6c6" />
            <text x="489" y="253" className="dk-tab">checkout.ts</text>
            <circle cx="427" cy="249.5" r="2.6" fill="#6d8591" /><circle cx="436" cy="249.5" r="2.6" fill="#6d8591" /><circle cx="445" cy="249.5" r="2.6" fill="#6d8591" />
            <rect x="426" y="265" width="24" height="3.6" rx="1.8" fill="#93a8b2" opacity="0.7" />
            <rect x="428" y="277" width="34" height="4" rx="2" fill="#6d8591" opacity="0.55" /><rect x="434" y="290" width="26" height="4" rx="2" fill="#6d8591" opacity="0.55" /><rect x="434" y="303" width="32" height="4" rx="2" fill="#8fd6c6" opacity="1" /><rect x="428" y="316" width="38" height="4" rx="2" fill="#6d8591" opacity="0.55" /><rect x="434" y="329" width="22" height="4" rx="2" fill="#6d8591" opacity="0.55" /><rect x="434" y="342" width="30" height="4" rx="2" fill="#6d8591" opacity="0.55" /><rect x="434" y="355" width="27" height="4" rx="2" fill="#6d8591" opacity="0.55" /><rect x="428" y="368" width="36" height="4" rx="2" fill="#6d8591" opacity="0.55" />
            <text x="489" y="279" className="dk-num">1</text>
            <text x="502" y="279" className="dk-code dk-l0"><tspan className="c-k">{"const\u00a0"}</tspan><tspan className="c-t">{"order\u00a0=\u00a0"}</tspan><tspan className="c-k">{"await\u00a0"}</tspan><tspan className="c-f">{"pay"}</tspan><tspan className="c-t">{"(cart)"}</tspan></text>
            <rect x="503" y="269.5" width="1.6" height="12" className="dk-caret dk-c0" />
            <text x="489" y="296" className="dk-num">2</text>
            <text x="502" y="296" className="dk-code dk-l1"><tspan className="c-k">{"if\u00a0"}</tspan><tspan className="c-t">{"(order.paid)\u00a0{"}</tspan></text>
            <rect x="503" y="286.5" width="1.6" height="12" className="dk-caret dk-c1" />
            <text x="489" y="313" className="dk-num">3</text>
            <text x="502" y="313" className="dk-code dk-l2"><tspan className="c-k">{"\u00a0\u00a0await\u00a0"}</tspan><tspan className="c-f">{"issueTickets"}</tspan><tspan className="c-t">{"(order)"}</tspan></text>
            <rect x="503" y="303.5" width="1.6" height="12" className="dk-caret dk-c2" />
            <text x="489" y="330" className="dk-num">4</text>
            <text x="502" y="330" className="dk-code dk-l3"><tspan className="c-k">{"\u00a0\u00a0await\u00a0"}</tspan><tspan className="c-f">{"notify"}</tspan><tspan className="c-t">{"(order.buyer)"}</tspan></text>
            <rect x="503" y="320.5" width="1.6" height="12" className="dk-caret dk-c3" />
            <text x="489" y="347" className="dk-num">5</text>
            <text x="502" y="347" className="dk-code dk-l4"><tspan className="c-t">{"}\u00a0"}</tspan><tspan className="c-k">{"else\u00a0"}</tspan><tspan className="c-t">{"{"}</tspan></text>
            <rect x="503" y="337.5" width="1.6" height="12" className="dk-caret dk-c4" />
            <text x="489" y="364" className="dk-num">6</text>
            <text x="502" y="364" className="dk-code dk-l5"><tspan className="c-k">{"\u00a0\u00a0await\u00a0"}</tspan><tspan className="c-f">{"releaseSeats"}</tspan><tspan className="c-t">{"(order)"}</tspan></text>
            <rect x="503" y="354.5" width="1.6" height="12" className="dk-caret dk-c5" />
            <text x="489" y="381" className="dk-num">7</text>
            <text x="502" y="381" className="dk-code dk-l6"><tspan className="c-t">{"}"}</tspan></text>
            <rect x="503" y="371.5" width="1.6" height="12" className="dk-caret dk-c6" />
            <rect x="479" y="405" width="309" height="49" fill="#0d1a20" opacity="0.5" />
            <text x="489" y="421" className="dk-term">$ php artisan test</text>
            <text x="489" y="438" className="dk-term dk-pass">All tests passed</text>
          </g>
        </svg>
        <img src="/desk-body.webp" alt="" width={611} height={409} loading="lazy" className="desk-part desk-body" style={{ left: "12.39%", top: "62.82%", width: "34.72%" }} />
        <img src="/desk-head.webp" alt="" width={253} height={339} loading="lazy" className="desk-part desk-head" style={{ left: "23.07%", top: "36.18%", width: "14.38%" }} />
        <svg viewBox="0 0 960 600" className="desk-layer desk-steam" aria-hidden="true">
          <path d="M887 505 q-8 -14 0 -28 q8 -14 0 -30" />
          <path d="M897 505 q8 -16 0 -30 q-8 -14 1 -30" />
        </svg>
      </div>
    </figure>
  );
}
