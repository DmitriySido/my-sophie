'use client'

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../button/Button";

interface Slide {
  mainText: string;
  highlightWord?: string; 
  colorText?: string;
  subText?: string;
}

interface FearsPageProps {
  setScreen: React.Dispatch<React.SetStateAction<number>>;
}

const slides: Slide[] = [
  {
    mainText: "«Есть вещи, которые иногда меня расстраивают…»",
    highlightWord: "",
    colorText: '',
    subText:"Не потому что ты🔥 плохая. А потому что мне не всё равно",
  },
  {
    mainText: "«Меня расстраивает не ссора, а расстояние между нами»",
    highlightWord: "",
    colorText: '',
    subText:"Мне очень хочется, чтобы в эти моменты мы были рядом...",
  },
  {
    mainText: "«Я бы хотел подарить💘 тебе весь мир»",
    highlightWord: "",
    colorText: '',
    subText:"Ты заслуживаешь только счастья",
  },
  {
    mainText: "«Иногда мне сложно, когда мы замалчиваем важное»",
    highlightWord: "",
    colorText: '',
    subText:"Я верю, что разговоры делают нас сильнее, а не слабее",
  },
  {
    mainText: "«Меня задевает, когда между нами появляется холод»",
    highlightWord: "",
    colorText: '',
    subText:"Я начинаю переживать, хотя, возможно, ты этого даже не замечаешь",
  },
  {
    mainText: "«Если бы я мог, я бы превратил каждую вещь🌞 в улыбку для тебя»",
    highlightWord: "",
    colorText: '',
    subText:"Ты заслуживаешь только радости",
  },
  {
    mainText: "«Иногда мне не хватает твоего тепла»",
    highlightWord: "",
    colorText: '',
    subText:"Даже маленькое сообщение или длинное видео может многое изменить))",
  },
  {
    mainText: "«Меня расстраивает, когда мы не слышим друг друга»",
    highlightWord: "",
    colorText: '',
    subText:"Я не ищу правых и виноватых — мне важно чувствовать, что мы на одной стороне",
  },
  {
    mainText: "Если❤️ тебе тоже тяжело — давай просто поговорим",
    highlightWord: "",
    colorText: '',
    subText:"",
  },
  {
    mainText: "Я говорю это, потому что хочу быть с тобой ближе",
    highlightWord: "",
    colorText: '',
    subText:"",
  },
  {
    mainText: "Хочешь ещё раз ?",
    highlightWord: "",
    colorText: '',
    subText:"",
  },
];

const FearsPage: React.FC<FearsPageProps> = ({ setScreen }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleClick = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

    const slide = slides[currentSlide];
    const { mainText, highlightWord, colorText, subText } = slide;
  
    // Если highlightWord есть и встречается в тексте
    const renderMainText = () => {
      if (highlightWord && mainText.includes(highlightWord)) {
        const parts = mainText.split(highlightWord);
        return (
          <>
            {parts[0]}
            <span style={{ color: colorText ?? "yellow" }}>{highlightWord}</span>
            {parts.slice(1).join(highlightWord)}
          </>
        );
      }
  
      return mainText;
    };
  
    return (
      <div
        onClick={handleClick}
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
          textAlign: "center",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ width: "100%" }}
          >
  
            <h1 className="title">{renderMainText()}</h1>
            <p className="subtitle">{subText}</p>

          {currentSlide === 10 && <Button
            textInButton="Да"
            onClick={() => setScreen(2)}
            buttonPosition="default"
          />}
        </motion.div>
      </AnimatePresence>

      {currentSlide !== 10 && <p className="helper">Нажимай на экран пальчиком, чтобы продолжить</p>}
    </div>
  );
};

export default FearsPage;
