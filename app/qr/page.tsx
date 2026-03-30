"use client";

import { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
// นำเข้าคำสั่งระดับ OS ของ Tauri
import { save } from "@tauri-apps/plugin-dialog";
import { writeFile } from "@tauri-apps/plugin-fs";

export default function QrGenerator() {
  const [inputText, setInputText] = useState("https://google.com");
  const [confirmedText, setConfirmedText] = useState("https://google.com");
  const qrRef = useRef<HTMLDivElement>(null);

  const handleConfirm = () => {
    setConfirmedText(inputText);
  };

  // ฟังก์ชันดาวน์โหลดแบบ Desktop App ของแท้
  const downloadQRCode = async () => {
    const canvas = qrRef.current?.querySelector("canvas");
    if (canvas) {
      // 1. แปลงรูปจาก Canvas ให้เป็นข้อมูลดิบ (Base64)
      const dataUrl = canvas.toDataURL("image/png");
      const base64Data = dataUrl.replace(/^data:image\/png;base64,/, "");
      
      // 2. แปลงข้อความ Base64 ให้เป็นก้อนไฟล์ (Binary) เพื่อเตรียมเขียนลงคอม
      const binaryString = window.atob(base64Data);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      try {
        // 3. เรียกหน้าต่าง "Save As..." ของ Windows/Mac
        const filePath = await save({
          filters: [{
            name: 'QR Code Image',
            extensions: ['png']
          }],
          defaultPath: `dex-qr-${new Date().getTime()}.png`,
        });

        // 4. ถ้าผู้ใช้เลือกที่เก็บและกด Save (ไม่กดยกเลิก)
        if (filePath) {
          // สั่งให้ OS เขียนไฟล์ลงไดรฟ์ที่เลือก
          await writeFile(filePath, bytes);
          alert("✅ บันทึกรูปภาพสำเร็จแล้ว!");
        }
      } catch (error) {
        console.error("เกิดข้อผิดพลาดในการบันทึกไฟล์:", error);
        alert("❌ ไม่สามารถบันทึกไฟล์ได้");
      }
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mt-10">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span role="img" aria-label="qr code">📱</span> สร้างคิวอาร์โค้ด
      </h2>
      
        <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          ใส่ URL หรือข้อความที่ต้องการ
        </label>
        {/* แก้ไขให้เป็น flex-col (แนวตั้ง) ในจอเล็ก และ sm:flex-row (แนวนอน) ในจอใหญ่ */}
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full sm:flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            placeholder="พิมพ์ข้อความหรือวางลิงก์ที่นี่..."
          />
          <button
            onClick={handleConfirm}
            className="w-full sm:w-auto px-6 py-3 bg-gray-800 hover:bg-gray-950 text-white font-semibold rounded-lg shadow transition-all active:scale-95 whitespace-nowrap"
          >
            ยืนยัน (Confirm)
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-xl border border-dashed border-gray-300">
        <div ref={qrRef} className="bg-white p-4 rounded-xl shadow-sm mb-6">
          <QRCodeCanvas 
            value={confirmedText} 
            size={200} 
            level={"H"} 
          />
        </div>

        <button
          onClick={downloadQRCode}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-all active:scale-95 flex items-center gap-2"
        >
          <span role="img" aria-label="save">💾</span> บันทึกรูปภาพ (Save)
        </button>
      </div>
    </div>
  );
}