import "../index.css";
import "../App.css";
import SiteEffects from "./SiteEffects";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <noscript>
          <style>{'body [style*="opacity:0"]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <SiteEffects />
        {children}
      </body>
    </html>
  );
}
