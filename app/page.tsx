'use client'

import styles from "./styles.module.css";
import { useState, useEffect } from "react";

export default function Home() {
  const [mathStr, setMathStr] = useState("0");
  const [display, setDisplay] = useState("0");
  const [previousCalc, setPreviousCalc] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const acceptedKeys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", ".", "+", "-", "/", "*", "x"];

      // Focus style
      let id = e.key === "*" ? "x" : e.key.toLowerCase()
      const elem = document.getElementById(id);

      if (elem) {
        elem.classList.add("focus");
        setTimeout(() => {
          elem.classList.remove("focus");
        }, 100);
      }

      if (acceptedKeys.includes(e.key)) {
        onKeyPress(e.key);
      } else if (e.key === "Enter") {
        calc();
      } else if (e.key === "Backspace") {
        onBackspace();
      } else if (e.key.toUpperCase() === "C") {
        onClear();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onKeyPress, calc, onBackspace, onClear]);

  function onClear() {
    setDisplay("0");
    setMathStr("0")
    setPreviousCalc("");
  }

  function calc() {
    let prevMathStr = mathStr;
    // math str can't end in a (+, -, *, /)
    if (["+", "-", "*", "/"].includes(mathStr[mathStr.length - 1])) {
      return;
    } else if (display[display.length - 1] === ".") {
      // if last char is a . then add 0 to the end
      prevMathStr = mathStr + "0";
    }
    
    if (prevMathStr.includes("∞")) {
      setDisplay("Infinity");
      setMathStr("∞");
    } else if (prevMathStr === "0/0") {
      setDisplay("Indeterminate");
      setMathStr("0");
    } else {
      const result = new Function(`return ${prevMathStr};`)();
      const newMathStr = new Intl.NumberFormat("en-US", { useGrouping: false, maximumFractionDigits: 20 }).format(result);
      const newDisplayStr = formatDisplayString(newMathStr);
      
      setDisplay(newDisplayStr);
      setMathStr(newMathStr);
    }
    
    if (display[display.length - 1] === ".") {
      setPreviousCalc(display + "0");
    } else {
      setPreviousCalc(display);
    }
  }

  function onBackspace() {
    if (previousCalc.length > 0) {
      setPreviousCalc("");
    }

    if (display.length === 1) {
      setDisplay("0");
      setMathStr("0");
    } else {
      const newMathStr = mathStr.slice(0, mathStr.length - 1);
      const newDisplay = formatDisplayString(newMathStr);

      setDisplay(newDisplay);
      setMathStr(newMathStr);
    }
  }

  function onInvertLastNum() {
    // Get the last num from display
    // return if last char isn't a number or decimal then return
  }

  function formatMathStr(key: string) {
    let newMathStr = mathStr;
    const prevKey = mathStr[mathStr.length - 1];
    const prevKeyIsOperator = ["+", "-", "*", "/"].includes(prevKey);
    const newKeyIsOperator = ["+", "-", "*", "/"].includes(key);
    const prevTwoKeysAreOperators = mathStr[mathStr.length - 1] === "-" && ["*", "/"].includes(mathStr[mathStr.length - 2])

    if (mathStr === "0") {
      // if the decimal is the first key pressed, then input becomes "0." instead of "."
      if (key === ".") {
        newMathStr = "0."
      } else if (newKeyIsOperator && key !== "-") {
        newMathStr = mathStr + key;
      } else {
        newMathStr = key;
      }
    } else if (prevTwoKeysAreOperators && newKeyIsOperator) {
      // else if last two keys are "*-" or "/-" AND new key is operator, replace last 2 chars with new key
      newMathStr = mathStr.slice(0, mathStr.length - 2) + key;
    } else if (key === "-" && prevKey === "*") {
      // else if key is - AND prev char is an * add new key to mathStr
      newMathStr = mathStr + key;
    } else if (key === "-" && prevKey === "/") {
      // else if key is - AND prev char is an / add new key to mathStr
      newMathStr = mathStr + key;
    } else if (prevKeyIsOperator && newKeyIsOperator) {
      // else if prev char is an operator AND new key is operator replace last char with new key
      newMathStr = mathStr.slice(0, mathStr.length - 1) + key;
    } else {
      newMathStr = mathStr + key;
    }

    return newMathStr;
  }

  function formatDisplayString(str: string) {    
    // Does not do scientific notation. 1e+21 will be converted to [1e, +, 21]
    const parts = str.split(/([\+\-*/])/);
    const formatted = parts.map(part => {
      if (!part) {
        return part;
      }
      if (part[0] === ".") {
        return part;
      }
      if (["+", "-", "*", "/"].includes(part)) {
        return part;
      }
      if (part === "∞") {
        return "Infinity";
      }

      let num = new Intl.NumberFormat("en-US", {
        maximumFractionDigits: 13
      }).format(Number(part));

      if (num.length > 12) {
        num = new Intl.NumberFormat("en-US", {
          notation: "scientific",
          maximumFractionDigits: 2
        }).format(Number(part));
      }

      return num.toLowerCase(); 
    }).join("");

    return formatted.replaceAll("*", "x").replaceAll("/", "÷");
  }

  function onKeyPress(key: string) {
    if (key.toLowerCase() === "x") {
      key = "*";
    }

    if (previousCalc.length > 0) {
      setPreviousCalc("");
    }

    // if new char is "." and prev char is ".", return
    if (key === "." && mathStr[mathStr.length - 1] === ".") {
      return;
    }

    const newMathStr = formatMathStr(key);
    setMathStr(newMathStr);

    const newDisplayStr = formatDisplayString(newMathStr);
    setDisplay(newDisplayStr);
  }

  return (
    <div className={styles.calc}>
      <div className={styles.calcDisplay}>
        <p className={styles.calcPreviousCalc}>{previousCalc}</p>
        <p className={styles.calcPreview}>{display}</p>
      </div>
      <div className={styles.calcGrid}>
        <button id="backspace" className={`${styles.calcButton} ${styles.raised}`} onClick={onBackspace}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-delete preview-icon"><path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"/><path d="m12 9 6 6"/><path d="m18 9-6 6"/></svg>
        </button>
        <button id="c" className={`${styles.calcButton} ${styles.raised}`} onClick={onClear}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-letter-c preview-icon"><path d="M19 6.708a8 8 0 1 0 0 10.584"/></svg>
        </button>
        <button className={`${styles.calcButton} ${styles.raised}`} disabled aria-disabled>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-percent preview-icon"><line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>
        </button>
        <button id="/" className={`${styles.calcButton} ${styles.accent}`} onClick={() => onKeyPress("/")}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-divide preview-icon"><circle cx="12" cy="6" r="1"/><line x1="5" x2="19" y1="12" y2="12"/><circle cx="12" cy="18" r="1"/></svg>
        </button>
        <button id="7" className={styles.calcButton} onClick={() => onKeyPress("7")}>7</button>
        <button id="8" className={styles.calcButton} onClick={() => onKeyPress("8")}>8</button>
        <button id="9" className={styles.calcButton} onClick={() => onKeyPress("9")}>9</button>
        <button id="x" className={`${styles.calcButton} ${styles.accent}`} onClick={() => onKeyPress("*")}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x preview-icon"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
        <button id="4" className={styles.calcButton} onClick={() => onKeyPress("4")}>4</button>
        <button id="5" className={styles.calcButton} onClick={() => onKeyPress("5")}>5</button>
        <button id="6" className={styles.calcButton} onClick={() => onKeyPress("6")}>6</button>
        <button id="-" className={`${styles.calcButton} ${styles.accent}`} onClick={() => onKeyPress("-")}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-minus preview-icon"><path d="M5 12h14"/></svg>
        </button>
        <button id="1" className={styles.calcButton} onClick={() => onKeyPress("1")}>1</button>
        <button id="2" className={styles.calcButton} onClick={() => onKeyPress("2")}>2</button>
        <button id="3" className={styles.calcButton} onClick={() => onKeyPress("3")}>3</button>
        <button id="+" className={`${styles.calcButton} ${styles.accent}`} onClick={() => onKeyPress("+")}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus preview-icon"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        </button>
        <button className={styles.calcButton} onClick={onInvertLastNum}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-diff preview-icon"><path d="M12 3v14"/><path d="M5 10h14"/><path d="M5 21h14"/></svg>
        </button>
        <button id="0" className={styles.calcButton} onClick={() => onKeyPress("0")}>0</button>
        <button id="." className={styles.calcButton} onClick={() => onKeyPress(".")}>.</button>
        <button id="enter" className={`${styles.calcButton} ${styles.accent}`} onClick={calc}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-equal preview-icon"><line x1="5" x2="19" y1="9" y2="9"/><line x1="5" x2="19" y1="15" y2="15"/></svg>
        </button>
      </div>
    </div>
  );
}
