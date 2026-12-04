"use client";

import { useEffect } from "react";

// Service workerni faqat productionda ro‘yxatdan o‘tkazamiz:
// dev rejimda eski nusxalar keshlanib, o‘zgarishlar ko‘rinmay qolmasligi uchun.
export function PwaRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;

    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
      // ro‘yxatdan o‘tmasa sayt baribir ishlaydi — jim o‘tamiz
    });
  }, []);

  return null;
}
