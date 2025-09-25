import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Translation resources
const resources = {
  en: {
    translation: {
      "Step 3 — Situation Descriptions": "Step 3 — Situation Descriptions",
      "Current Financial Situation": "Current Financial Situation",
      "Employment Circumstances": "Employment Circumstances",
      "Reason for Applying": "Reason for Applying",
      "Help Me Write": "Help Me Write",
      Back: "Back",
      Submit: "Submit",
      "Form submitted! Check console for full data.": "Form submitted! Check console for full data.",
      "Generating suggestion...": "Generating suggestion...",
      "Failed to generate suggestion. Please try again.": "Failed to generate suggestion. Please try again.",
      "AI Suggestion": "AI Suggestion",
      Accept: "Accept",
      Discard: "Discard",
      "Help me write about my": "Help me write about my"
    },
  },
  ar: {
    translation: {
      "Step 3 — Situation Descriptions": "الخطوة 3 — وصف الوضع",
      "Current Financial Situation": "الوضع المالي الحالي",
      "Employment Circumstances": "ظروف العمل",
      "Reason for Applying": "سبب التقديم",
      "Help Me Write": "ساعدني في الكتابة",
      Back: "عودة",
      Submit: "إرسال",
      "Form submitted! Check console for full data.": "تم إرسال النموذج! تحقق من وحدة التحكم للبيانات الكاملة.",
      "Generating suggestion...": "جارٍ إنشاء الاقتراح...",
      "Failed to generate suggestion. Please try again.": "فشل في إنشاء الاقتراح. حاول مرة أخرى.",
      "AI Suggestion": "اقتراح الذكاء الاصطناعي",
      Accept: "قبول",
      Discard: "رفض",
      "Help me write about my": "ساعدني في الكتابة عن"
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en", // default language
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
