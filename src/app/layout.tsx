import "./globals.css";

export const metadata = {
  title: "Christian Toky | Software Engineer",
  description: "Explore the work, skills, and journey of Christian Toky — Software Engineer.",
  metadataBase: new URL("https://chr3stiantoky.vercel.app"),
  openGraph: {
    title: "Christian Toky | Software Engineer",
    description: "Building software. Solving problems. Creating possibilities.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
