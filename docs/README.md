# Bone Age Assessment | Research Project

เว็บไซต์แบบ Static HTML, CSS และ JavaScript ไม่ต้องติดตั้ง Flask หรือรัน Python

## เปิดบนเครื่อง
1. แตก ZIP
2. เปิด `index.html` ด้วยเว็บเบราว์เซอร์ (Chrome, Edge หรือ Firefox)
3. เก็บโฟลเดอร์ `static` ให้อยู่ระดับเดียวกับ `index.html` เสมอ

## เผยแพร่บน GitHub Pages
1. อัปโหลดไฟล์และโฟลเดอร์ใน ZIP ไปที่ระดับราก (root) ของ repository ไม่ต้องสร้างโฟลเดอร์ซ้อนอีกชั้น
2. ไปที่ Settings > Pages
3. ใน Build and deployment เลือก Deploy from a branch แล้วเลือก main และ / (root)
4. บันทึกและรอให้ GitHub Pages แสดงลิงก์เว็บไซต์

## โครงสร้าง
- `index.html` — เนื้อหาและโครงสร้างหน้าเว็บ
- `static/css/baa.css`, `static/css/baa-pastel.css` — รูปแบบและสี
- `static/js/baa.js` — เมนูและการสำรวจตำแหน่งกระดูก TW3
- `static/images/` — รูปภาพและโลโก้
- `static/docs/paper.pdf` — รูปเล่มเค้าโครงวิจัย
- `.nojekyll` — ให้ GitHub Pages เสิร์ฟไฟล์แบบ static

หมายเหตุ: Google Fonts ต้องใช้อินเทอร์เน็ต หากไม่เชื่อมต่อ เบราว์เซอร์จะใช้ฟอนต์สำรอง
เว็บไซต์นี้เป็นหน้าข้อมูลการวิจัยพร้อมตัวอย่างตำแหน่งกระดูก ไม่ใช่ระบบประเมินอายุกระดูกจริง
ก่อนเปิดเผยเว็บไซต์สาธารณะ ควรตรวจสอบสิทธิ์ในการเผยแพร่รูปและเอกสารวิจัย

## กรณีเปิดแล้ว CSS ไม่แสดง
- บน Windows ให้คลิกขวาที่ ZIP แล้วเลือก Extract All ก่อนเปิด index.html (อย่าเปิด HTML จากใน ZIP โดยตรง)
- ใช้ preview.html เป็นทางเลือกสำหรับตรวจหน้าตา: ฝัง CSS, JavaScript และรูปภาพไว้ใน HTML แล้ว ส่วน PDF ยังคงใช้ไฟล์ใน static/docs/
- เมื่อต้องการแก้ไขเว็บไซต์ให้ใช้ index.html และไฟล์ใน static ตามปกติ
