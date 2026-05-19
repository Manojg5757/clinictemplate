import './globals.css';
import { clinicConfig } from '../clinic.config';

export const metadata = {
  title: `${clinicConfig.name} — ${clinicConfig.tagline}`,
  description: clinicConfig.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
