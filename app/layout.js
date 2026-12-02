import './globals.css';

export const metadata = {
  title: "L'Amour | Perfume Soap",
  description: 'Explore L’Amour perfume soap in boxed sets of three or six bars.',
};

export const viewport = { themeColor: '#44231f' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
