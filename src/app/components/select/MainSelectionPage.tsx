import { useState } from "react";
import './mainPage.css'

interface MainSelectionPageProps {
  setScreen: React.Dispatch<React.SetStateAction<number>>;
}

const MainSelectionPage: React.FC<MainSelectionPageProps> = ({ setScreen }) => {
  // состояние активного элемента: 0 — первая кнопка
  const [activeIndex, setActiveIndex] = useState(2);

  const navigationItems = [
    { icon: "/icons/L-Newspaper.png", text: "Задания", id: 5, },
    { icon: "/icons/F-Heart.png", text: "Мы", id: 2, },
    { icon: "/icons/R-Image.png", text: "Фото", id: 4, },
  ];

  return (
    <div className="main-page">
      <div className="footer-navigation">
        <ul className="navigation-list">
          {navigationItems.map((item) => (
            <li
              key={item.id}
              className={`navigation-item ${activeIndex === item.id ? "active" : ""}`}
              onClick={() => {
                setActiveIndex(item.id);
                setScreen(item.id);
              }}
            >
              <img className="nav-img" src={item.icon} width={60} alt={item.text} />
              <p className="navigation-text">{item.text}</p>
              <div className="circle"></div>
            </li>
          ))}
        </ul>
      </div>










      {/* <Button
        textInButton="Наши фоточки"
        onClick={() => setScreen(5)}
        buttonPosition="top"
      />

      <p className="title center">Выбирай</p>

      <div className="button-wrapper">
        <Button
          textInButton="Разговор о важном"
          onClick={() => setScreen(3)}
          buttonPosition="top"
        />

        <p className="or">Или</p>

        <Button
          textInButton="Разговор о наболевшем"
          onClick={() => setScreen(4)}
          buttonPosition="bottom"
        />
      </div> */}
    </div>
  );
};

export default MainSelectionPage;
