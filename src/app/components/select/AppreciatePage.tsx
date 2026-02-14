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

interface AppreciatePageProps {
  setScreen: React.Dispatch<React.SetStateAction<number>>;
}

const slides: Slide[] = [
  {
    mainText: "Что я ценю в нашем общении:",
    highlightWord: "",
    colorText: '',
    subText:"",
  },
  {
    mainText: "«Я ценю каждое мгновение, которое мы проводим вместе»",
    highlightWord: "",
    colorText: '',
    subText:"С тобой можно просто молчать, и это не скучно. Я чувствую себя🎵 спокойно рядом с тобой",
  },
  {
    mainText: "«Мне важно, что мы можем быть честными друг с другом»",
    highlightWord: "",
    colorText: '',
    subText:"Мы делимся мыслями и чувствами, и это делает нас ближе",
  },
  {
    mainText: "«Я🌟 ценю твой смех и радость»",
    highlightWord: "радость»",
    colorText: 'red',
    subText:"Когда ты смеёшься, мне кажется, что весь мир светлеет",
  },
  {
    mainText: "«Мне нравится, что мы можем обсуждать важное»",
    highlightWord: "",
    colorText: '',
    subText:"Без спешки и осуждения, просто говорить и слушать друг друга",
  },
  {
    mainText: "«Я💗 ценю, что ты умеешь слушать»",
    highlightWord: "ты",
    colorText: 'yellow',
    subText:"Ты слышишь не только слова, но и настроение, и это невероятно важно",
  },
  {
    mainText: "«Мне важно, что мы можем смеяться вместе»",
    highlightWord: "",
    colorText: '',
    subText:"Даже маленькая шутка с тобой становится особенной и согревающей",
  },
  {
    mainText: "«Я ценю, что мы можем быть собой»",
    highlightWord: "",
    colorText: '',
    subText:"Без притворства, без давления — просто мы, и это прекрасно",
  },
  {
    mainText: "«Мне важно, что наше общение делает нас лучше»",
    highlightWord: "",
    colorText: '',
    subText:"С тобой я учусь слушать, ценить и замечать детали, которые раньше не видел",
  },
  {
    mainText: "«Я ценю, что мы можем быть разными и понимать друг друга»",
    highlightWord: " и",
    colorText: 'blue',
    subText:"Мы можем иметь разные мнения, но это не мешает нам быть близкими",
  },
  {
    mainText: "«Если бы я мог💞, я бы подарил💫 тебе мир в маленькой коробочке»",
    highlightWord: "",
    colorText: '',
    subText:"Ты заслуживаешь только самого лучшего",
  },
  {
    mainText: "«Мне нравится, что мы создаём свои маленькие традиции»",
    highlightWord: "",
    colorText: '',
    subText:"Даже мелочи вроде твоих кружочков утром или мои кружочки как я ем становятся важными воспоминаниями",
  },
  {
    mainText: "«Спасибо, что наше общение есть. Оно для меня бесценно»",
    highlightWord: "",
    colorText: '',
    subText:"С тобой я чувствую себя лучше, спокойнее и счастливее каждый день",
  },
  {
    mainText: "«Каждый момент с тобой для меня особенный»",
    highlightWord: "«Каждый",
    colorText: 'lightblue',
    subText:"Даже в тишине рядом с тобой я чувствую тепло, спокойствие и то самое «мы»",
  },
  {
    mainText: "«Если бы💖 я мог, я бы остановил время для нас»",
    highlightWord: "",
    colorText: '',
    subText:"Ты всегда в моих мыслях",
  },
  {
    mainText: "Хочешь ещё разок?",
    highlightWord: "",
    colorText: '',
    subText:"",
  },
];

const AppreciatePage: React.FC<AppreciatePageProps> = ({ setScreen }) => {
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

          {currentSlide === 15 && <Button
            textInButton="Да"
            onClick={() => setScreen(2)}
            buttonPosition="default"
          />}
        </motion.div>
      </AnimatePresence>
      {currentSlide !== 15 && <p className="helper">Нажимай на экран пальчиком, чтобы продолжить</p>}
    </div>
  );
};

export default AppreciatePage;
