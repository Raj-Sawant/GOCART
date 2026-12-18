import { Outfit } from "next/font/google";
import { Toaster } from "react-hot-toast";
import StoreProvider from "@/app/StoreProvider";
import PageProgress from "@/components/PageProgress";
import SmoothScroll from "@/components/SmoothScroll";
import AuthProvider from "@/components/AuthProvider";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata = {
    title: "GoCart. — Shop smarter",
    description: "GoCart — your destination for gadgets and home essentials.",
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
                    <AuthProvider>
                        <SmoothScroll>
                            <PageProgress />
                            <Toaster
                                position="top-right"
                                toastOptions={{
                                    ariaLive: 'polite',
                                    style: {
                                        borderRadius: '10px',
                                        background: '#18181B',
                                        color: '#fff',
                                        fontSize: '13px',
                                        padding: '10px 14px',
                                    },
                                }}
                            />
                            {children}
                        </SmoothScroll>
                    </AuthProvider>
                </StoreProvider>
            </body>
        </html>
    );
}
