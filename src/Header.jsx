import React, { useContext } from "react";
import { LanguageContext } from "./LanguageContext";
import { ThemeContext } from "./ThemeContext";

const Header = ({ translations }) => {
  const { language } = useContext(LanguageContext);
  const { theme } = useContext(ThemeContext);

  const styleThemes = {
    light: { backgroundColor: "#fff", color: "#000" },
    dark: { backgroundColor: "#000", color: "#fff" },
  };

  const styles = {
    padding: "20px",
    textAlign: "center",
    ...styleThemes[theme],
  };

  return <header style={styles}>{translations[language].welcome}</header>;
};

export default Header;
