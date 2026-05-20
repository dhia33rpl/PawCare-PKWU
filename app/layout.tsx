import './globals.css';


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        {/* Semua halaman (children) akan muncul di sini */}
        {children}
      </body>
    </html>
  );
}      