import { person } from "@/content/site";

// An original illustration of Daniel at his desk: typing, code filling the monitor, steam from a mug.
// Every moving part is CSS, so it stops for people who ask for reduced motion.
export default function AtWork() {
  return (
    <figure className="atwork glass-frame">
      <svg
        viewBox="0 0 400 480"
        role="img"
        aria-labelledby="atwork-title atwork-desc"
        className="atwork-svg"
      >
        <title id="atwork-title">{`Illustration of ${person.name} working`}</title>
        <desc id="atwork-desc">
          A developer sits at a desk typing on a laptop. Code appears on the monitor line by line: a checkout that pays for a cart, issues tickets and notifies the buyer, followed by a note that all tests passed.
        </desc>

        {/* room */}
        <rect width="400" height="480" fill="#e3e9eb" />
        <circle cx="300" cy="150" r="120" fill="#fbfcfc" opacity="0.7" />
        <rect x="0" y="372" width="400" height="108" fill="#d6dfe2" />

        {/* monitor with code */}
        <g className="aw-monitor">
          <rect x="222" y="150" width="150" height="104" rx="6" fill="#1a2b32" />
          <rect x="230" y="158" width="134" height="88" rx="2" fill="#243640" />
          <defs>
            <clipPath id="aw-screen">
              <rect x="230" y="158" width="134" height="88" />
            </clipPath>
          </defs>
          {/* real code, typed out character by character */}
          <g className="aw-code" clipPath="url(#aw-screen)">
            <text x="237" y="172.0" className="aw-code-text"><tspan className="c-k">{"const\u00a0"}</tspan><tspan className="c-t">{"order\u00a0=\u00a0"}</tspan><tspan className="c-k">{"await\u00a0"}</tspan><tspan className="c-f">{"pay(cart)"}</tspan></text>
            <g className="aw-cover cv0"><rect x="236" y="165.5" width="140" height="9" fill="#243640" /><rect className="aw-caret" x="236" y="166.0" width="1.6" height="7.5" fill="#fbfcfc" /></g>
            <text x="237" y="184.5" className="aw-code-text"><tspan className="c-k">{"if\u00a0"}</tspan><tspan className="c-t">{"(order.paid)\u00a0{"}</tspan></text>
            <g className="aw-cover cv1"><rect x="236" y="178.0" width="140" height="9" fill="#243640" /><rect className="aw-caret" x="236" y="178.5" width="1.6" height="7.5" fill="#fbfcfc" /></g>
            <text x="237" y="197.0" className="aw-code-text"><tspan className="c-f">{"\u00a0\u00a0issueTickets"}</tspan><tspan className="c-t">{"(order)"}</tspan></text>
            <g className="aw-cover cv2"><rect x="236" y="190.5" width="140" height="9" fill="#243640" /><rect className="aw-caret" x="236" y="191.0" width="1.6" height="7.5" fill="#fbfcfc" /></g>
            <text x="237" y="209.5" className="aw-code-text"><tspan className="c-f">{"\u00a0\u00a0notify"}</tspan><tspan className="c-t">{"(order.buyer)"}</tspan></text>
            <g className="aw-cover cv3"><rect x="236" y="203.0" width="140" height="9" fill="#243640" /><rect className="aw-caret" x="236" y="203.5" width="1.6" height="7.5" fill="#fbfcfc" /></g>
            <text x="237" y="222.0" className="aw-code-text"><tspan className="c-t">{"}"}</tspan></text>
            <g className="aw-cover cv4"><rect x="236" y="215.5" width="140" height="9" fill="#243640" /><rect className="aw-caret" x="236" y="216.0" width="1.6" height="7.5" fill="#fbfcfc" /></g>
            <text x="237" y="234.5" className="aw-code-text"><tspan className="c-c">{"//\u00a0all\u00a0tests\u00a0passed"}</tspan></text>
            <g className="aw-cover cv5"><rect x="236" y="228.0" width="140" height="9" fill="#243640" /><rect className="aw-caret" x="236" y="228.5" width="1.6" height="7.5" fill="#fbfcfc" /></g>
          </g>
          <rect x="290" y="254" width="14" height="40" fill="#2f4652" />
          <rect x="270" y="292" width="54" height="8" rx="3" fill="#2f4652" />
        </g>

        {/* desk */}
        <rect x="20" y="300" width="370" height="12" rx="2" fill="#243640" />
        <rect x="40" y="312" width="10" height="120" fill="#2f4652" />
        <rect x="360" y="312" width="10" height="120" fill="#2f4652" />

        {/* mug with steam, at the free end of the desk */}
        <g>
          <path className="aw-steam s1" d="M33 262 q-6 -10 0 -20 q6 -10 0 -20" fill="none" stroke="#9aa5ab" strokeWidth="2.5" strokeLinecap="round" />
          <path className="aw-steam s2" d="M43 264 q-6 -10 0 -20 q6 -10 0 -20" fill="none" stroke="#9aa5ab" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="24" y="270" width="26" height="30" rx="4" fill="#fbfcfc" />
          <path d="M24 278 h-5 a7 7 0 0 0 0 14 h5" fill="none" stroke="#fbfcfc" strokeWidth="4" />
        </g>

        {/* chair */}
        <rect x="52" y="214" width="14" height="120" rx="6" fill="#58666f" />
        <rect x="52" y="320" width="100" height="14" rx="6" fill="#58666f" />
        <rect x="96" y="334" width="10" height="70" fill="#58666f" />
        <rect x="70" y="398" width="62" height="8" rx="4" fill="#58666f" />

        {/* person */}
        <g className="aw-person">
          {/* legs */}
          <path d="M92 318 h86 l10 80 h-16 l-12 -60 h-68 z" fill="#1a2b32" />
          <rect x="172" y="394" width="30" height="10" rx="5" fill="#1a2b32" />
          {/* torso (hoodie) */}
          <path d="M80 318 C76 270 82 228 104 212 C120 202 146 204 156 222 C166 242 160 290 150 318 Z" fill="#2f4652" />
          {/* head */}
          <g className="aw-head">
            <rect x="113" y="186" width="18" height="22" rx="6" fill="#7a5a48" />
            <circle cx="124" cy="166" r="27" fill="#7a5a48" />
            <path d="M97 164 a27 27 0 0 1 54 -4 c-10 -6 -22 -8 -32 -6 c-8 2 -14 6 -22 10 z" fill="#1a2b32" />
            <circle className="aw-eye" cx="140" cy="168" r="2.6" fill="#1a2b32" />
          </g>
          {/* arms reaching to the keyboard */}
          <g className="aw-arm back">
            <path d="M128 232 C150 256 172 274 206 286" fill="none" stroke="#243640" strokeWidth="16" strokeLinecap="round" />
            <circle cx="210" cy="288" r="7" fill="#7a5a48" />
          </g>
          <g className="aw-arm front">
            <path d="M120 236 C142 264 166 282 198 294" fill="none" stroke="#2f4652" strokeWidth="17" strokeLinecap="round" />
            <circle cx="202" cy="295" r="7.5" fill="#7a5a48" />
          </g>
        </g>

        {/* laptop */}
        <path d="M176 300 h70 l-8 -4 h-58 z" fill="#8fa3ad" />
        <path d="M232 296 l22 -50 l6 2 l-20 50 z" fill="#58666f" />

        {/* a passing check: the build went through */}
        <g className="aw-check">
          <circle cx="232" cy="120" r="15" fill="#243640" />
          <path d="M225 120 l5 5 l9 -10" fill="none" stroke="#abe5d8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
      <figcaption>
        <span>Based in {person.city}</span>
        <span className="atwork-status">
          <span className="atwork-dot" aria-hidden="true" />
          Available for freelance
        </span>
      </figcaption>
    </figure>
  );
}
