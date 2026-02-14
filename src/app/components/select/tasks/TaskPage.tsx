import { useEffect } from "react";
import Button from "../../button/Button";
import './TaskPage.css'

interface PhotoPAgeProps {
  setScreen: React.Dispatch<React.SetStateAction<number>>;
}

const TaskPage: React.FC<PhotoPAgeProps> = ({ setScreen }) => {

    useEffect(() => {
    // Включаем скролл при монтировании
    document.body.style.overflow = "auto";

    // Возвращаем обратно при размонтировании
    return () => {
      document.body.style.overflow = "hidden";
    };
  }, []);

  const emojiList = [
    '❤️', '💖', '💗', '💞', '💘', 
    '🌸', '🌷', '🌞', '🌟', '✨', 
    '💫', '🦋', '🥰', '😍', '🎵', 
    '🌈', '🕊️', '☁️', '🔥', '🍀', 
    '🌹', '🌺', '🌌', '💎'
  ];


  return(
    <div className="task-page">
      <div className="task-page-inner">
        <p className="for-sof">Для Софийки</p>

        <ul className="task-list">
          <li className="task-item">
            <p className="help-text">Небольшая подсказка:</p>
            <p className="task-text">После некоторых слов в конце стоит эмодзи не просто так) Ищи такие слова по всему сайту и собирай в одно предложение чтобы узнать, что я чувствую к тебе 💌</p>

            <ul className="emoji-list">
              {emojiList.map((emoji, index) => (
                <div key={index} className="emoji-block">
                  <span>{emoji}</span>
                </div>
              ))}
            </ul>
          </li>

          <li className="task-item">
            <p className="help-text">Небольшая подсказка:</p>
            <p className="task-text">Некоторые слова в предложениях выделены определённым цветом. Собери их все в одну фразу — и ты узнаешь, что я хочу тебе сказать 💌</p>

            <ul className="color-list">
              <div className="color-block block-yellow"></div>
              <div className="color-block block-pink"></div>
              <div className="color-block block-green"></div>
              <div className="color-block block-red"></div>
              <div className="color-block block-blue"></div>
              <div className="color-block block-purple"></div>
              <div className="color-block block-lightblue"></div>
              <div className="color-block block-orange"></div>
            </ul>
          </li>

          <li className="task-item">
            <p className="help-text">Немного математики ):</p>
            <p className="task-text">В конце кажого уровня я буду открывать одно слово из фразы, пройди 10 уровней, чтобы собрать все слова и узнать, что же там за фраза)</p>

            <ul className="level-list">
              <li className="level-item" onClick={() => setScreen(111)}>1</li>
              <li className="level-item">2</li>
              <li className="level-item">3</li>
              <li className="level-item">4</li>
              <li className="level-item">5</li>
              <li className="level-item">6</li>
              <li className="level-item">7</li>
              <li className="level-item">8</li>
              <li className="level-item">9</li>
              <li className="level-item">10</li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default TaskPage