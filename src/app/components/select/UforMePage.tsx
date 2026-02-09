'use client'

import { useState } from "react";
import { motion, AnimatePresence, color } from "framer-motion";
import Button from "../button/Button";

interface Slide {
  mainText: string;
  highlightWord?: string; 
  colorText?: string;
  subText?: string;
}


interface SecondUForMePageProps {
  setScreen: React.Dispatch<React.SetStateAction<number>>;
}

const slides: Slide[] = [
  {
    mainText: "Соня… хочу рассказать тебе, почему ты для меня особенная💎:",
    highlightWord: "",
    colorText: '',
    subText:"",
  },
  {
    mainText: "Я ценю каждое мгновение, которое мы проводим вместе",
    highlightWord: "",
    colorText: '',
    subText: "С тобой можно просто молчать, и это не скучно. Я чувствую себя спокойно рядом с тобой",
  },
  {
    mainText: "«Ты умеешь делать обычный день необычным»",
    highlightWord: "день",
    colorText: 'orange',
    subText: "Даже простой разговор с тобой становится особенным",
  },
  {
    mainText: "«Ты внимательная и заботливая»",
    highlightWord: "",
    colorText: '',
    subText:"Ты слышишь меня, даже когда я сам не знаю, что сказать",
  },
  {
    mainText: "«Ты🌌 смелая и искренняя»",
    highlightWord: "",
    colorText: '',
    subText:"Твоя честность вдохновляет меня быть лучше",
  },
  {
    mainText: "«Наконец🍀 мы можем наслаждаться этим моментом вместе»",
    highlightWord: "",
    colorText: '',
    subText: "Всё вокруг кажется красивее, когда ты рядом",
  },
  {
    mainText: "«Хочу иногда смотреть на всё твоими глазами🕊️»",
    highlightWord: "",
    colorText: '',
    subText:"Так я бы лучше понимал тебя и твой мир",
  },
  {
    mainText: "«Твоя улыбка способна изменить настроение сразу»",
    highlightWord: "",
    colorText: '',
    subText:"Ты даже не представляешь, как сильно твоя улыбка влияет на меня",
  },
  {
    mainText: "«Твоя энергия делает всё вокруг ярче»",
    highlightWord: "",
    colorText: '',
    subText:"Ты как маленький свет, который освещает всё вокруг себя",
  },
  {
    mainText: "«Ничто не приносит радости, как увидеть😍 тебя счастливой»",
    highlightWord: "",
    colorText: '',
    subText:"Ты наполняешь мою жизнь светом",
  },
  {
    mainText: "«Твоя женственность проявляется во всём, что ты делаешь»",
    highlightWord: "",
    colorText: '',
    subText:"Ты делаешь мой мир мягче просто своим присутствием",
  },
  {
    mainText: "«Каждый день я вижу, какая🌺 ты заботливая и добрая»",
    highlightWord: "",
    colorText: '',
    subText:"Ты делаешь мир лучше просто своим присутствием",
  },
  {
    mainText: "«Твоя нежность делает всё вокруг теплее»",
    highlightWord: "",
    colorText: '',
    subText:"Даже маленький жест с твоей стороны согревает меня и всё вокруг",
  },
  {
    mainText: "«Для меня большая радость — возможность🥰 видеть твою улыбку.»",
    highlightWord: "",
    colorText: '',
    subText:"Она согревает сердце и вдохновляет",
  },
  {
    mainText: "«Ты — моё вдохновение»",
    highlightWord: "вдохновение»",
    colorText: 'purple',
    subText:"С тобой хочется чувствовать, создавать и верить в лучшее.",
  },
  {
    mainText: "«Я хочу делиться своими мыслями и чувствами с тобой моими🌈»",
    highlightWord: "",
    colorText: '',
    subText:"",
  },
  {
    mainText: "Ты делаешь мир ярче»",
    highlightWord: "",
    colorText: '',
    subText:"",
  },
  {
    mainText: "«С тобой спокойно»",
    highlightWord: "",
    colorText: '',
    subText:"",
  },
  {
    mainText: "«С тобой комфортно»",
    highlightWord: "",
    colorText: '',
    subText:"",
  },
  {
    mainText: "«Ты вдохновляешь меня быть внимательнее, лучше, сильнее»",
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

const UforMePage: React.FC<SecondUForMePageProps> = ({ setScreen }) => {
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


          {currentSlide === 20 && <Button
            textInButton="Да"
            onClick={() => setScreen(2)}
            buttonPosition="default"
          />}
        </motion.div>
      </AnimatePresence>

      {currentSlide !== 20 && <p className="helper">Нажимай на экран пальчиком, чтобы продолжить</p>}
    </div>
  );
};

export default UforMePage;
