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
