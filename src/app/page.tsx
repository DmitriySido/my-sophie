'use client'

import { useState } from "react";
import Button from "./components/button/Button";
import './global.css'
import MainSelectionPage from "./components/select/MainSelectionPage";
import SecondImportantSelectionPage from "./components/select/SecondImportantSelectionPage";
import { motion, AnimatePresence } from "framer-motion";
import UforMePage from "./components/select/UforMePage";
import AppreciatePage from "./components/select/AppreciatePage";
import FrustratingMePage from "./components/select/FrustratingMePage";
import SecondSoreSelectionPage from "./components/select/SecondSoreSelectionPage";
import PhotoPage from "./components/select/PhotoPage";
import FearsPage from "./components/select/FearsPage";
import TaskPage from "./components/select/tasks/TaskPage";



export default function Home() {
  const [screen, setScreen] = useState(1); // текущий экран

  return (
    <div className="home">
    {![1, 6, 7, 8, 9, 111].includes(screen) && (
      <MainSelectionPage setScreen={setScreen} />
    )}

    <AnimatePresence mode="wait">
      {screen === 1 && (
        <motion.div
          key="screen1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="title">
            Если однажды между нами появится обида — я хочу, чтобы ты открывала этот сайтик и тебе становилось лучше)
          </p>
          <p className="subtitle">
            Не для оправданий, <br />
            а чтобы напомнить: я ценю тебя и наши отношения.
          </p>
          <Button
            buttonPosition='default'
            textInButton="Продолжить"
            onClick={() => setScreen(2)}
          />
        </motion.div>
      )}

      {screen === 2 && (
        <motion.div
          key="screen2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <SecondImportantSelectionPage setScreen={setScreen} />
        </motion.div>
      )}

      {screen === 3 && (
        <motion.div
          key="screen3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <SecondSoreSelectionPage setScreen={setScreen} />
        </motion.div>
      )}

      {screen === 4 && (
        <motion.div
          key="screen4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <PhotoPage setScreen={setScreen} />
        </motion.div>
      )}

      {screen === 5 && (
        <motion.div
          key="screen5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <TaskPage setScreen={setScreen}/>
        </motion.div>
      )}

      {/* Экран без навигации */}
      {screen === 6 && (
        <motion.div
          key="screen6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <UforMePage setScreen={setScreen} />
        </motion.div>
      )}

      {screen === 7 && (
        <motion.div
          key="screen7"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <AppreciatePage setScreen={setScreen} />
        </motion.div>
      )}

      {screen === 8 && (
        <motion.div
          key="screen8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <FearsPage setScreen={setScreen} />
        </motion.div>
      )}

      {screen === 9 && (
        <motion.div
          key="screen9"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <FrustratingMePage setScreen={setScreen} />
        </motion.div>
      )}
    </AnimatePresence>
  </div>
  );
}
