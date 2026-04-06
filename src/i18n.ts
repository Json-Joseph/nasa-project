import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from '@/locales/en.json'
import ar from '@/locales/ar.json'

const fallbackLng = 'en'

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: localStorage.getItem('lang') || fallbackLng,
  fallbackLng,
  interpolation: { escapeValue: false },
})

function syncDir(lang: string) {
  const isArabic = lang === 'ar'
  document.documentElement.lang = lang
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr'
}

syncDir(i18n.language)
i18n.on('languageChanged', (lng) => {
  localStorage.setItem('lang', lng)
  syncDir(lng)
})

export default i18n
