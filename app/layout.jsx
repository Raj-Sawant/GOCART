import { Outfit } from "next/font/google";
import { Toaster } from "react-hot-toast";
import StoreProvider from "@/app/StoreProvider";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata = {
    title: "GoCart. - Shop smarter",
    description: "GoCart. - Shop smarter",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${outfit.className} antialiased`}>
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[999] focus:bg-white focus:text-slate-800 focus:px-4 focus:py-2 focus:rounded-md focus:shadow"
                >
                    Skip to content
                </a>
                <StoreProvider>
                    <Toaster position="top-right" toastOptions={{ ariaLive: 'polite' }} />
                    {children}
                </StoreProvider>
            </body>
        </html>
    );
}
