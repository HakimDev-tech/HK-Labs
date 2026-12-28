"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";
const links = [{href:"/work",label:"Selected work"},{href:"/services",label:"Services"},{href:"/about",label:"Studio"}];
export function Header() {
  const [open,setOpen] = useState(false);
  return <header className="site-header"><div className="header-inner">
    <Brand />
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(link=><Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
    <Link className="header-cta" href="/contact">Start a project <ArrowUpRight size={15}/></Link>
    <button className="menu-toggle" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </div>
  {open&&<nav className="mobile-nav" aria-label="Mobile navigation">{links.map(link=><Link key={link.href} href={link.href} onClick={()=>setOpen(false)}>{link.label}</Link>)}<Link href="/contact" onClick={()=>setOpen(false)}>Start a project ↗</Link></nav>}
  </header>;
}
