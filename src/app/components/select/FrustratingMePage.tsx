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

interface FrustratingMePageProps {
  setScreen: React.Dispatch<React.SetStateAction<number>>;
}

const slides: Slide[] = [
  {
    mainText: "«Иногда я боюсь и сомневаюсь…»",
    highlightWord: "",
    colorText: '',
    subText:"Не потому что не доверяю тебе. Просто иногда я переживаю о будущем, о нас и о себе.",
  },
  {
    mainText: "«Я боюсь, что могу тебя обидеть»",
    highlightWord: "",
    colorText: '',
    subText:"Мне важно, чтобы мы понимали друг друга, даже когда случаются ошибки",
  },
  {
    mainText: "«Мне важно, что ты меня поняла🌹»",
    highlightWord: "",
    colorText: '',
    subText:"Рядом с тобой всё становится легче",
  },
  {
    mainText: "«Я сомневаюсь в себе»",
    highlightWord: "",
    colorText: '',
    subText:"Иногда мне кажется, что я не заслуживаю тебя или не справляюсь достаточно хорошо",
  },
  {
    mainText: "«Я не хочу потерять тебя»",
    highlightWord: "",
    colorText: '',
    subText:"Даже мысль о том, что между нами может что-то измениться, делает меня тревожным",
  },
  {
    mainText: "«Я боюсь недопонимания»",
    highlightWord: "",
    colorText: '',
    subText:"Мне важно, чтобы☁️ мы говорили и слышали друг друга, а не оставляли недосказанное",
  },
  {
    mainText: "«Я бы выбрал одну🌷 тебя на всю жизнь»",
    highlightWord: "",
    colorText: '',
    subText:"Ты — самое важное, что у меня есть",
  },
  {
    mainText: "«Я сомневаюсь, что всегда умею быть рядом так, как ты заслуживаешь»",
    highlightWord: "",
    colorText: '',
    subText:"Иногда я чувствую себя несовершенным, но хочу быть лучше для нас",
  },
  {
    mainText: "«Ты моя гармония, мой покой и вдохновение»",
    highlightWord: "моя",
    colorText: 'pink',
    subText:"Рядом с тобой я нахожу ответы на все свои вопросы.",
  },
  {
    mainText: "«Если тебе🌸 тоже страшно или сомнительно — не молчи!»",
    highlightWord: "—",
    colorText: 'green',
    subText:"Я рядом. Всегда.",
  },
  {
    mainText: "«Иногда я переживаю, что мы отдаляемся»",
    highlightWord: "",
    colorText: '',
    subText:"Даже если всё хорошо, иногда в голове мелькают тревожные мысли",
  },
  {
    mainText: "«Но даже с этими страхами я хочу быть с тобой»",
    highlightWord: "",
    colorText: '',
    subText:"Я доверяю тебе🦋 и верю, что мы можем пройти через всё вместе",
  },
  {
    mainText: "«Если бы✨ я мог, я бы обнимал тебя каждый день»",
    highlightWord: "",
    colorText: '',
    subText:"Ты делаешь мой мир ярче",
  },
  {
    mainText: "Хочешь ещё разочек ?",
    highlightWord: "",
    colorText: '',
    subText:"",
  },
];

const FrustratingMePage: React.FC<FrustratingMePageProps> = ({ setScreen }) => {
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
            <span style={{ color: colorText ?? "default" }}>{highlightWord}</span>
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

          {currentSlide === 13 && <Button
            textInButton="Да"
            onClick={() => setScreen(2)}
            buttonPosition="default"
          />}
        </motion.div>
      </AnimatePresence>

      {currentSlide !== 13 && <p className="helper">Нажимай на экран пальчиком, чтобы продолжить</p>}
    </div>
  );
};

export default FrustratingMePage;
