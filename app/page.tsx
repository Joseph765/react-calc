'use client'

import styles from "./styles.module.css";
import { useState } from "react";

export default function Home() {
  const [display, setDisplay] = useState("0");
  const [previousCalc, setPreviousCalc] = useState("");

  function onNumPadClick(val: string) {
    if (previousCalc.length > 0) {
      setPreviousCalc("");
    }
    if (display === "0") {
      setDisplay(val);
    } else {
      setDisplay(display + val);
    }
  }

  function onMinusClick() {
    if (previousCalc.length > 0) {
      setPreviousCalc("");
    }
    if (display === "0") {
      setDisplay("-");
    } else {
      setDisplay(display + "-");
    }
  }

  function onOperatorClick(val: string) {
    if (previousCalc.length > 0) {
      setPreviousCalc("");
    }

    if (["+", "*", "/", "x", "÷"].includes(display[display.length - 1])) {
      if (val === display[display.length - 1]) {
        return;
      } else {
        setDisplay(display.slice(0, display.length - 1) + val.replaceAll("*", "x").replaceAll("/", "÷"));
      }
    } else {
      setDisplay(display + val.replaceAll("*", "x").replaceAll("/", "÷"));
    }
  }

  function onClear() {
    setDisplay("0");
    setPreviousCalc("");
  }

  function calc() {
    // math str can't end in a (+, -, *, /)
    if (["+", "-", "*", "/", "x", "÷"].includes(display[display.length - 1])) {
      return;
    } else if (display[display.length - 1] === ".") {
      const mathStr = display.replaceAll("x", "*").replaceAll("÷", "/") + "0";
      const val = new Function(`return ${mathStr}`)();
      setDisplay(val.toString());
      setPreviousCalc(display + "0");
    } else {
      const mathStr = display.replaceAll("x", "*").replaceAll("÷", "/");
      const val = new Function(`return ${mathStr}`)();
      setDisplay(val.toString());
      setPreviousCalc(display);
    }
  }

  function onBackspace() {
    if (display.length === 1) {
      setDisplay("0");
    } else {
      setDisplay(display.slice(0, display.length - 1));
    }
  }

  function onDecimalClick() {
    if (previousCalc.length > 0) {
      setPreviousCalc("");
    }
    if (display === "0") {
      setDisplay("0.");
    } else if (display[display.length - 1] === ".") {
      return;
    } else {
      setDisplay(display + ".");
    }
  }

  return (
    <div className={styles.calc}>
      <div className={styles.calcDisplay}>
        <p className={styles.calcPreviousCalc}>{previousCalc}</p>
        <p className={styles.calcPreview}>{display}</p>
      </div>
      <div className={styles.calcGrid}>
        <button className={`${styles.calcButton} ${styles.raised}`} onClick={onBackspace}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-delete preview-icon"><path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"/><path d="m12 9 6 6"/><path d="m18 9-6 6"/></svg>
        </button>
        <button className={`${styles.calcButton} ${styles.raised}`} onClick={onClear}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-letter-c preview-icon"><path d="M19 6.708a8 8 0 1 0 0 10.584"/></svg>
        </button>
        <button className={`${styles.calcButton} ${styles.raised}`} disabled aria-disabled>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-percent preview-icon"><line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>
        </button>
        <button className={`${styles.calcButton} ${styles.accent}`} onClick={() => onOperatorClick("/")}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-divide preview-icon"><circle cx="12" cy="6" r="1"/><line x1="5" x2="19" y1="12" y2="12"/><circle cx="12" cy="18" r="1"/></svg>
        </button>
        <button className={styles.calcButton} onClick={() => onNumPadClick("7")}>7</button>
        <button className={styles.calcButton} onClick={() => onNumPadClick("8")}>8</button>
        <button className={styles.calcButton} onClick={() => onNumPadClick("9")}>9</button>
        <button className={`${styles.calcButton} ${styles.accent}`} onClick={() => onOperatorClick("*")}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x preview-icon"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
        <button className={styles.calcButton} onClick={() => onNumPadClick("4")}>4</button>
        <button className={styles.calcButton} onClick={() => onNumPadClick("5")}>5</button>
        <button className={styles.calcButton} onClick={() => onNumPadClick("6")}>6</button>
        <button className={`${styles.calcButton} ${styles.accent}`} onClick={() => onMinusClick()}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-minus preview-icon"><path d="M5 12h14"/></svg>
        </button>
        <button className={styles.calcButton} onClick={() => onNumPadClick("1")}>1</button>
        <button className={styles.calcButton} onClick={() => onNumPadClick("2")}>2</button>
        <button className={styles.calcButton} onClick={() => onNumPadClick("3")}>3</button>
        <button className={`${styles.calcButton} ${styles.accent}`} onClick={() => onOperatorClick("+")}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        </button>
        <button className={styles.calcButton} disabled aria-disabled>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-diff preview-icon"><path d="M12 3v14"/><path d="M5 10h14"/><path d="M5 21h14"/></svg>
        </button>
        <button className={styles.calcButton} onClick={() => onNumPadClick("0")}>0</button>
        <button className={styles.calcButton} onClick={() => onDecimalClick()}>.</button>
        <button className={`${styles.calcButton} ${styles.accent}`} onClick={calc}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-equal preview-icon"><line x1="5" x2="19" y1="9" y2="9"/><line x1="5" x2="19" y1="15" y2="15"/></svg>
        </button>
      </div>
    </div>
  );
}
