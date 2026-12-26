import { Mark } from './Logo';

/** "Wajed" written in 30 languages / scripts: [text, BCP-47 code, language name]. Transliterations: have native speakers review before launch. */
const words: [string, string, string][] = [
  ['WAJED', 'fr', 'Français'], ['واجد', 'ar', 'العربية'], ['ⵡⴰⵊⴻⴷ', 'zgh', 'Tamazight'], ['Wajed', 'en', 'English'],
  ['Ваджед', 'ru', 'Русский'], ['Βατζέντ', 'el', 'Ελληνικά'], ['וואג׳ד', 'he', 'עברית'], ['واجد', 'fa', 'فارسی'],
  ['واجد', 'ur', 'اردو'], ['वाजेद', 'hi', 'हिन्दी'], ['ওয়াজেদ', 'bn', 'বাংলা'], ['瓦杰德', 'zh', '中文'],
  ['ワジェド', 'ja', '日本語'], ['와제드', 'ko', '한국어'], ['วาเจด', 'th', 'ไทย'], ['Vaced', 'tr', 'Türkçe'],
  ['Վաջեդ', 'hy', 'Հայերեն'], ['ვაჯედი', 'ka', 'ქართული'], ['ዋጀድ', 'am', 'አማርኛ'], ['வாஜெத்', 'ta', 'தமிழ்'],
  ['Важед', 'uk', 'Українська'], ['Wajed', 'es', 'Español'], ['Wajed', 'sw', 'Kiswahili'], ['Wajed', 'de', 'Deutsch'],
  ['వాజెద్', 'te', 'తెలుగు'], ['വാജെദ്', 'ml', 'മലയാളം'], ['વાજેદ', 'gu', 'ગુજરાતી'], ['ਵਾਜੇਦ', 'pa', 'ਪੰਜਾਬੀ'],
  ['واجێد', 'ckb', 'کوردی'], ['វ៉ាជេដ', 'km', 'ខ្មែរ'],
];

export default function Marquee() {
  const row = words.map(([w, lang, name]) => (
    <span key={lang + w} className="mq-item" lang={lang}>
      <span className="mq-w"><b>{w}</b><small>{name}</small></span>
      <Mark className="mq-mark" outline={false} />
    </span>
  ));
  return (
    <div className="marquee" aria-label="Wajed, written in 30 languages">
      <div className="mq-track">{row}{row}{row}</div>
    </div>
  );
}
