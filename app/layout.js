import "./globals.css";
export const metadata = { title: "TAVLY — ÉTERNELLE", description: "Memories, Made Tangible." };
export default function Layout({ children }) {
  return (
    <html lang="id">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Inter:wght@400;500&family=Playfair+Display&display=swap" /></head>
      <body>{children}</body>
    </html>
  );
}
