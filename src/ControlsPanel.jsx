import React, { useContext } from "react";
import { LanguageContext } from "./LanguageContext";
import { ThemeContext } from "./ThemeContext";

const ControlsPanel = () => {
  const { language, setLanguage } = useContext(LanguageContext);
  const { toggleTheme } = useContext(ThemeContext);
  return (
    <div>
      <select
        value={language}
        onChange={(e) => {
          setLanguage(e.target.value);
        }}
      >
        <option value="en">English</option>
        <option value="ru">Русский</option>
        <option value="zh">中文</option>
        <option value="de">Deutsch</option>
      </select>

      <button onClick={toggleTheme}>Сменить тему</button>
    </div>
  );
};

export default ControlsPanel;
