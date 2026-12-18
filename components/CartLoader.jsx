/**
 * CartLoader — animated shopping cart shown during page transitions
 * and product loading states. Pure SVG + CSS, no dependencies.
 */
export default function CartLoader({ size = 48, label = 'Loading…' }) {
    return (
        <div className="cart-loader-wrap" role="status" aria-label={label}>
            <svg
                className="cart-icon-anim"
                width={size}
                height={size}
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
            >
                {/* Cart body */}
                <path
                    d="M6 8h4l5 20h18l4-14H14"
                    stroke="var(--brand)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                {/* Cart handle line */}
                <path
                    d="M2 4h4"
                    stroke="var(--brand)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                />
                {/* Left wheel — spins */}
                <circle
                    className="cart-wheel"
                    cx="20"
                    cy="34"
                    r="3.5"
                    stroke="var(--brand)"
                    strokeWidth="2.4"
                    style={{ transformOrigin: '20px 34px' }}
                />
                {/* Right wheel — spins (delayed) */}
                <circle
                    className="cart-wheel"
                    cx="34"
                    cy="34"
                    r="3.5"
                    stroke="var(--brand)"
                    strokeWidth="2.4"
                    style={{ transformOrigin: '34px 34px', animationDelay: '0.15s' }}
                />
            </svg>

            {/* Dot-pulse track */}
            <div className="flex items-center gap-1.5" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                    <span
                        key={i}
                        className="block size-1.5 rounded-full bg-[var(--brand)]"
                        style={{ animation: `cartBounce 0.8s var(--spring) ${i * 0.15}s infinite` }}
                    />
                ))}
            </div>
        </div>
    )
}
