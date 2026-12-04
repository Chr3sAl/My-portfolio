import Link from "next/link";
import { Bell, Briefcase, Home, User } from "lucide-react";

export default function BottomNav() {
  return (
    <footer className="flex flex-wrap items-center justify-center gap-8 border-t border-[#DBEAFE]/15 bg-[#0F172A] px-6 py-6 md:justify-around">
      <Link href="/" className="flex items-center gap-3 text-sm font-medium text-[#BAE6FD]"><Home className="h-5 w-5" />Home</Link>
      <Link href="/blog" className="flex items-center gap-3 text-sm font-medium text-[#DBEAFE] hover:text-[#BAE6FD]"><Bell className="h-5 w-5" />Blog</Link>
      <Link href="/projects" className="flex items-center gap-3 text-sm font-medium text-[#DBEAFE] hover:text-[#BAE6FD]"><Briefcase className="h-5 w-5" />Projects</Link>
      <Link href="/contact" className="flex items-center gap-3 text-sm font-medium text-[#DBEAFE] hover:text-[#BAE6FD]"><User className="h-5 w-5" />Contact</Link>
    </footer>
  );
}
