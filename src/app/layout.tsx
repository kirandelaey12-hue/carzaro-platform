import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/app-shell";
export const metadata: Metadata = { title:"CARZARO | The Automotive Community", description:"Discover vehicles, share your passion and connect with the automotive community.", manifest:"/manifest.webmanifest", icons:{icon:"/icon.svg",apple:"/icon.svg"} };
export const viewport = { themeColor: "#080b10", width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><AppShell>{children}</AppShell></body></html>}
