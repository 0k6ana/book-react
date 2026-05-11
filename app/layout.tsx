import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body>
        <div className="heroWrapper">
          <Header />
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}