import React from "react";
import Button from "../button/Button";

interface MainSelectionPageProps {
  setScreen: React.Dispatch<React.SetStateAction<number>>;
}

const SecondSoreSelectionPage: React.FC<MainSelectionPageProps> = ({ setScreen }) => {
  return (
    <>
      <p className="title center">Иногда тяжело говорить, но мне важно услышать тебя…</p>

      <div className="button-wrapper">
        <Button
          textInButton="Что меня расстраивает"
          onClick={() => setScreen(8)}
          buttonPosition="top"
        />

        <p className="or">Или</p>

        <Button
          textInButton="Страхи и сомнения"
          onClick={() => setScreen(9)}
          buttonPosition="bottom"
        />
      </div>
    </>
  );
};

export default SecondSoreSelectionPage;
