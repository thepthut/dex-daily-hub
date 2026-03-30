import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link"; // ใช้สำหรับทำลิงก์เปลี่ยนหน้า

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dex Daily Hub",
  description: "แอปพลิเคชันสารพัดประโยชน์ของ Dex",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* ใช้ Tailwind กำหนดให้เต็มจอ (h-screen) และจัดเรียงแบบแนวนอน (flex) */}
      <body className={`${inter.className} flex h-screen bg-gray-50 text-gray-900`}>
        
        {/* แถบ Sidebar ด้านซ้าย */}
        <aside className="w-64 bg-white border-r border-gray-200 shadow-sm flex flex-col">
          <div className="p-6">
            <h1 className="text-2xl font-extrabold text-blue-600 tracking-tight">Dex Hub</h1>
          </div>
          
          <nav className="flex-1 px-4 space-y-2">
            <Link href="/" className="block px-4 py-3 rounded-xl bg-blue-50 text-blue-700 font-semibold transition-all">
              🏠 หน้าหลัก (Dashboard)
            </Link>
            <Link href="/qr" className="block px-4 py-3 rounded-xl hover:bg-gray-100 text-gray-700 font-medium transition-all">
              📱 สร้างคิวอาร์โค้ด
            </Link>
            {/* ในอนาคตคุณสามารถก็อปปี้ Link มาวางเพิ่มฟีเจอร์ตรงนี้ได้เลย */}
          </nav>

          <div className="p-4 text-center text-xs text-gray-400 font-medium">
            Version 1.0.0
          </div>
        </aside>

        {/* พื้นที่เนื้อหาหลักด้านขวา (children คือหน้าที่เปลี่ยนไปเรื่อยๆ) */}
        <main className="flex-1 overflow-y-auto p-10">
          {children}
        </main>

      </body>
    </html>
  );
}