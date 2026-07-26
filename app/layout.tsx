import Footer from "./components/Footer/Footer";
import "./globals.css";
import {CartProvider} from "./context/CartContext"
import { Toaster } from "react-hot-toast";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        />
      </head>
      <body>
         <CartProvider>
        {children}
        <Footer />
            <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                borderRadius: "12px",
                background: "#fff",
                color: "#222",
              },
              success: {
                style: {
                  border: "1px solid #4caf50",
                },
              },
              error: {
                style: {
                  border: "1px solid #e53935",
                },
              },
            }}
          />
        </CartProvider>
      </body>
    </html>
  );
}

