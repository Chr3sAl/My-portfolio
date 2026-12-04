import BottomNav from "@/components/BottomNav";
import Navbar from "@/components/Navbar";
import PageWrapper from "@/components/PageWrapper";
import { ArrowUpRight, Github } from "lucide-react";

export default function ContactPage() {
  return (
    <PageWrapper>
      <Navbar />
      <section className="px-6 py-12 md:px-10">
        <p className="text-xs font-bold tracking-[0.2em] text-[#0891B2]">LET'S CONNECT</p>
        <h1 className="mt-3 text-4xl font-bold text-[#EFF6FF] md:text-5xl">Contact</h1>
        <p className="mt-4 max-w-2xl text-lg text-[#DBEAFE]">
          Feel free to reach out for collaboration, projects, or software engineering opportunities.
        </p>
        <a href="https://github.com/Chr3sAl" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-[#BAE6FD]/25 bg-[#DBEAFE]/5 px-6 py-5 text-[#EFF6FF] transition hover:border-[#0891B2]">
          <Github className="text-[#BAE6FD]" />
          <span><strong className="block">GitHub</strong><small className="text-[#BAE6FD]">github.com/Chr3sAl</small></span>
          <ArrowUpRight size={18} />
        </a>
        <p className="mt-5 text-sm text-[#BAE6FD]">Additional contact details will be added when confirmed.</p>
      </section>
      <BottomNav />
    </PageWrapper>
  );
}
