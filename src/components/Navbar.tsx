import Image from "next/image";
import Link from "next/link";
import { Bell, Github } from "lucide-react";

const iconButtonClass =
  "inline-flex h-10 w-10 items-center justify-center rounded-full text-[#BAE6FD] transition hover:bg-[#DBEAFE]/10 hover:text-[#EFF6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between border-b border-[#DBEAFE]/15 bg-[#0F172A] px-6 py-5 md:px-10">
      <Link href="/" className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#BAE6FD]/40 text-sm font-bold text-[#BAE6FD]">CT</span>
        <span className="text-lg font-bold tracking-wide text-[#EFF6FF]">Christian Toky</span>
      </Link>
      <nav className="hidden items-center gap-7 md:flex">
        <Link href="/" className="text-sm font-medium text-[#DBEAFE] hover:text-[#BAE6FD]">Home</Link>
        <Link href="/projects" className="text-sm font-medium text-[#DBEAFE] hover:text-[#BAE6FD]">Projects</Link>
        <Link href="/tech-stack" className="text-sm font-medium text-[#DBEAFE] hover:text-[#BAE6FD]">Tech Stack</Link>
        <Link href="/blog" className="text-sm font-medium text-[#DBEAFE] hover:text-[#BAE6FD]">Blog</Link>
        <Link href="/contact" className="text-sm font-medium text-[#DBEAFE] hover:text-[#BAE6FD]">Contact</Link>
      </nav>
      <div className="flex items-center gap-2">
        <Link href="/blog" aria-label="Open blog" title="Blog" className={iconButtonClass}><Bell className="h-5 w-5" /></Link>
        <a href="https://github.com/Chr3sAl" target="_blank" rel="noreferrer" aria-label="Open GitHub" title="GitHub" className={iconButtonClass}><Github className="h-5 w-5" /></a>
        <Link href="/contact" aria-label="Open contact profile" title="Contact" className="ml-1 inline-flex">
          <Image src="/profile.jpg" alt="Christian Toky" width={40} height={40} className="rounded-full object-cover ring-2 ring-[#BAE6FD]/50" />
        </Link>
      </div>
    </header>
  );
}
