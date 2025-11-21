import { createContext, useState } from "react";

const LanguageContext = createContext();

const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  const toggleMap = {
    en: "ru",
    ru: "en",
  };

  const toggleLanguage = () => {
    setLanguage((language) => toggleMap[language]);
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageProvider;
export { LanguageContext };
