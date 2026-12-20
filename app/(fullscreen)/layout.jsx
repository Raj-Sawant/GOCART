export default function FullscreenLayout({ children }) {
    return (
        <div className="min-h-screen bg-[var(--bg)]">
            {children}
        </div>
    )
}
