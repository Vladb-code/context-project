import React from "react";
import LanguageProvider from "./LanguageContext";
import ThemeProvider from "./ThemeContext";
import ControlsPanel from "./ControlsPanel";
import Header from "./Header";
import UserProfile from "./UserProfile";
const translations = {
  en: {
    welcome: "Welcome",
    profile: "Your profile",
  },
  ru: {
    welcome: "Добро пожаловать",
    profile: "Твой профиль",
  },
  zh: {
    welcome: "欢迎",
    profile: "您的个人资料",
  },
  de: {
    welcome: "Willkommen",
    profile: "Dein Profil",
  },
};

const App = () => (
  <LanguageProvider>
    <ThemeProvider>
      <ControlsPanel />
      <Header translations={translations} />
      <UserProfile translations={translations} />
    </ThemeProvider>
  </LanguageProvider>
);

export default App;
