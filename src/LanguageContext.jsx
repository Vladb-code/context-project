import { createContext, useState } from "react";

const LanguageContext = createContext();

const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("ru");

  const toggleMap = {
    en: "en",
    ru: "ru",
    zh: "zh",
    de: "de",
  };

  const toggleLanguage = () => {
    setLanguage((lang) => toggleMap[lang]);
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
export default LanguageProvider;
export { LanguageContext };
