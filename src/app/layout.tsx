import type { Metadata } from "next";
import "./globals.css";

//components import
import NavBar from "./ui/NavBar";


export const metadata: Metadata = {
  title: "Bible",
  description: "Una app de bibla con el fin de la lectura y la conexion con Dios",
  creator: "YAHW-R.dev"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="flex w-full">
        <NavBar />
        {children}
      </body>
    </html>
  );
}
