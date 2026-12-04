type PageWrapperProps = {
  children: React.ReactNode;
};

export default function PageWrapper({ children }: PageWrapperProps) {
  return (
    <main className="min-h-screen bg-[#0F172A] px-4 py-6 text-[#EFF6FF] md:px-8">
      <div className="site-content mx-auto max-w-[1440px] overflow-hidden rounded-[28px] border border-[#DBEAFE]/15 bg-[#0F172A] shadow-[0_20px_80px_rgba(0,0,0,0.3)]">
        {children}
      </div>
    </main>
  );
}
