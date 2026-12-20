/**
 * Next.js route-segment loading UI.
 *
 * This file is automatically picked up by the App Router and rendered
 * as a full-page overlay WHILE the next route's page component and its
 * data dependencies are loading. It replaces the page's <main> content
 * during the transition — Navbar and Footer stay visible.
 *
 * No JavaScript needed: Next.js streams this immediately from the server,
 * so the user sees it the instant they click a link.
 */
export default function Loading() {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 select-none">

            {/* Animated cart SVG */}
            <div style={{ animation: 'cartBounce 0.8s cubic-bezier(0.17,0.89,0.32,1.28) infinite' }}>
                <svg
                    width="56"
                    height="56"
                    viewBox="0 0 48 48"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M6 8h4l5 20h18l4-14H14"
                        stroke="var(--brand)"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M2 4h4"
                        stroke="var(--brand)"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                    />
                    <circle
                        cx="20"
                        cy="34"
                        r="3.5"
                        stroke="var(--brand)"
                        strokeWidth="2.4"
                        style={{
                            animation: 'wheelSpin 0.6s linear infinite',
                            transformOrigin: '20px 34px',
                        }}
                    />
                    <circle
                        cx="34"
                        cy="34"
                        r="3.5"
                        stroke="var(--brand)"
                        strokeWidth="2.4"
                        style={{
                            animation: 'wheelSpin 0.6s linear 0.15s infinite',
                            transformOrigin: '34px 34px',
                        }}
                    />
                </svg>
            </div>

            {/* Brand wordmark */}
            <p
                className="text-2xl font-bold tracking-tight text-[var(--text)]"
                style={{ animation: 'fadeIn 0.3s var(--out) both' }}
            >
                <span className="text-[var(--brand)]">go</span>cart<span className="text-[var(--brand)]">.</span>
            </p>

            {/* Three-dot pulse */}
            <div className="flex items-center gap-2" aria-hidden="true">
                {[0, 0.15, 0.3].map((delay, i) => (
                    <span
                        key={i}
                        className="block size-2 rounded-full bg-[var(--brand)] opacity-70"
                        style={{ animation: `cartBounce 0.8s cubic-bezier(0.17,0.89,0.32,1.28) ${delay}s infinite` }}
                    />
                ))}
            </div>

        </div>
    )
}
