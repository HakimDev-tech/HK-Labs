import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
export const metadata:Metadata={metadataBase:new URL("https://hk-labs.vercel.app"),title:{default:"HK Labs — Digital experiences built around real business needs",template:"%s — HK Labs"},description:"HK Labs is an independent digital studio designing and developing thoughtful websites and digital experiences for service businesses.",openGraph:{type:"website",siteName:"HK Labs",title:"HK Labs — Digital experiences built around real business needs",description:"Thoughtful websites and digital experiences for service businesses.",url:"https://hk-labs.vercel.app"},twitter:{card:"summary_large_image",title:"HK Labs — Digital experiences built around real business needs",description:"Thoughtful websites and digital experiences for service businesses."},robots:{index:true,follow:true}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/></body></html>}
