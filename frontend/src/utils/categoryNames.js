// ชื่อหมวดภาษาไทยสำหรับฝั่งผู้ใช้ (ในฐานข้อมูลเก็บเป็นภาษาอังกฤษ)
const CATEGORY_NAMES_TH = {
  C01: "นวด/สปาเพื่อสุขภาพ",
  C02: "คลินิก/สถานพยาบาล",
  C03: "อาหารและเครื่องดื่ม",
  C04: "ที่พักฟื้นฟูสุขภาพ",
  C05: "สถานที่ท่องเที่ยว",
  EM01: "หน่วยกู้ภัย (BLS)",
  EM02: "โรงพยาบาล (ALS)",
};

export function getCategoryNameTh(categoryId, fallback = "") {
  const id = String(categoryId || "").trim().toUpperCase();
  return CATEGORY_NAMES_TH[id] || fallback;
}
