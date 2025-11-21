import React, { useContext } from "react";
import { LanguageContext } from "./LanguageContext";
import { ThemeContext } from "./ThemeContext";

const UserProfile = ({ translations }) => {
  const { language } = useContext(LanguageContext);
  const { theme } = useContext(ThemeContext);

  const styleThemes = {
    light: { backgroundColor: "#fff", color: "#000" },
    dark: { backgroundColor: "#000", color: "#fff" },
  };

  const styles = {
    padding: "20px",
    margin: "20px",
    ...styleThemes[theme],
  };

  return <div style={styles}>{translations[language].profile}</div>;
};

export default UserProfile;
