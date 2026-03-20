export const metadata = {
  title: 'BRSystem Protótipo',
  description: 'Protótipo interativo do BRSystem',
};

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
