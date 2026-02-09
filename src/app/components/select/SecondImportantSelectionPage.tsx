import React from "react";
import Button from "../button/Button";

interface MainSelectionPageProps {
  setScreen: React.Dispatch<React.SetStateAction<number>>;
}

import { useState, useEffect } from "react";

const SecondImportantSelectionPage: React.FC<MainSelectionPageProps> = ({ setScreen }) => {
  const [days, setDays] = useState(0);
  const [visible, setVisible] = useState(false);

useEffect(() => {
  setTimeout(() => setVisible(true), 100); // небольшая задержка
}, []);

  useEffect(() => {
    const startDate = new Date('2025-04-21'); // дата начала
    const updateDays = () => {
      const now = new Date();
      const diffTime = now.getTime() - startDate.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      setDays(diffDays);
    };

    updateDays(); // сразу показать значение
    const interval = setInterval(updateDays, 1000 * 60 * 60); // обновляем каждый час

    return () => clearInterval(interval);
  }, []);
  
  function pluralDays(num: number) {
  const n = Math.abs(num) % 100;
  const n1 = n % 10;

  if (n > 10 && n < 20) return "дней";
  if (n1 > 1 && n1 < 5) return "дня";
  if (n1 === 1) return "день";

  return "дней";
}


  return (
    <>
    <div className="days-together">
      <p>Мы общаемся уже</p>
      <h2><span className="days">{days}</span>&nbsp;{pluralDays(days)}</h2>
    </div>

      <div className={`button-wrapper ${visible ? 'show' : ''}`}>

        <p className="title center">Хочу поделиться с тобой тем, что для меня действительно важно…</p>
        <Button
          textInButton="Почему ты для меня особенная"
          onClick={() => setScreen(6)}
          buttonPosition=""
        />

        <Button
          textInButton="Что я ценю в нашем общении"
          onClick={() => setScreen(7)}
          buttonPosition=""
        />

        <Button
          textInButton="Что меня расстраивает"
          onClick={() => setScreen(8)}
          buttonPosition=""
        />

        <Button
          textInButton="Страхи и сомнения"
          onClick={() => setScreen(9)}
          buttonPosition=""
        />
      </div>
    </>
  );
};

export default SecondImportantSelectionPage;
