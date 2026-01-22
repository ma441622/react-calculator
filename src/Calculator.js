import { useState } from 'react';

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [firstOperand, setFirstOperand] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  // Inline styles with pink color palette
  const styles = {
    calculator: {
      width: '320px',
      backgroundColor: '#fff0f5',
      borderRadius: '20px',
      padding: '20px',
      boxShadow: '0 10px 40px rgba(219, 112, 147, 0.3)',
    },
    display: {
      backgroundColor: '#ffe4ec',
      color: '#d63384',
      fontSize: '3rem',
      textAlign: 'right',
      padding: '20px 15px',
      borderRadius: '10px',
      marginBottom: '15px',
      minHeight: '80px',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
      wordBreak: 'break-all',
    },
    buttons: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '12px',
    },
    btn: {
      width: '65px',
      height: '65px',
      borderRadius: '50%',
      border: 'none',
      fontSize: '1.5rem',
      cursor: 'pointer',
      backgroundColor: '#f8a5c2',
      color: '#fff',
      transition: 'all 0.15s',
    },
    btnFunction: {
      width: '65px',
      height: '65px',
      borderRadius: '50%',
      border: 'none',
      fontSize: '1.5rem',
      cursor: 'pointer',
      backgroundColor: '#ffb6c1',
      color: '#d63384',
      transition: 'all 0.15s',
    },
    btnOperator: {
      width: '65px',
      height: '65px',
      borderRadius: '50%',
      border: 'none',
      fontSize: '1.5rem',
      cursor: 'pointer',
      backgroundColor: '#e91e8c',
      color: '#fff',
      transition: 'all 0.15s',
    },
    btnZero: {
      width: '145px',
      height: '65px',
      borderRadius: '35px',
      border: 'none',
      fontSize: '1.5rem',
      cursor: 'pointer',
      backgroundColor: '#f8a5c2',
      color: '#fff',
      gridColumn: 'span 2',
      textAlign: 'left',
      paddingLeft: '26px',
      transition: 'all 0.15s',
    },
  };

  const inputDigit = (digit) => {
    if (waitingForSecondOperand) {
      setDisplay(digit);
      setWaitingForSecondOperand(false);
    } else {
      setDisplay((prevDisplay) => prevDisplay === '0' ? digit : prevDisplay + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForSecondOperand) {
      setDisplay('0.');
      setWaitingForSecondOperand(false);
      return;
    }
    setDisplay((prevDisplay) =>
      prevDisplay.includes('.') ? prevDisplay : prevDisplay + '.'
    );
  };

  const clear = () => {
    setDisplay('0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const handleOperator = (nextOperator) => {
    const inputValue = parseFloat(display);

    if (firstOperand === null) {
      setFirstOperand(inputValue);
    } else if (operator) {
      const result = calculate(firstOperand, inputValue, operator);
      setDisplay(String(result));
      setFirstOperand(result);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };

  const calculate = (first, second, op) => {
    switch (op) {
      case '+':
        return first + second;
      case '-':
        return first - second;
      case '*':
        return first * second;
      case '/':
        return second !== 0 ? first / second : 'Error';
      default:
        return second;
    }
  };

  const handleEquals = () => {
    if (operator === null || firstOperand === null) return;

    const inputValue = parseFloat(display);
    const result = calculate(firstOperand, inputValue, operator);

    setDisplay(String(result));
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const handlePercentage = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  const handleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  return (
    <div style={styles.calculator}>
      <div style={styles.display}>{display}</div>
      <div style={styles.buttons}>
        <button style={styles.btnFunction} onClick={clear}>AC</button>
        <button style={styles.btnFunction} onClick={handleSign}>+/-</button>
        <button style={styles.btnFunction} onClick={handlePercentage}>%</button>
        <button style={styles.btnOperator} onClick={() => handleOperator('/')}>÷</button>

        <button style={styles.btn} onClick={() => inputDigit('7')}>7</button>
        <button style={styles.btn} onClick={() => inputDigit('8')}>8</button>
        <button style={styles.btn} onClick={() => inputDigit('9')}>9</button>
        <button style={styles.btnOperator} onClick={() => handleOperator('*')}>×</button>

        <button style={styles.btn} onClick={() => inputDigit('4')}>4</button>
        <button style={styles.btn} onClick={() => inputDigit('5')}>5</button>
        <button style={styles.btn} onClick={() => inputDigit('6')}>6</button>
        <button style={styles.btnOperator} onClick={() => handleOperator('-')}>−</button>

        <button style={styles.btn} onClick={() => inputDigit('1')}>1</button>
        <button style={styles.btn} onClick={() => inputDigit('2')}>2</button>
        <button style={styles.btn} onClick={() => inputDigit('3')}>3</button>
        <button style={styles.btnOperator} onClick={() => handleOperator('+')}>+</button>

        <button style={styles.btnZero} onClick={() => inputDigit('0')}>0</button>
        <button style={styles.btn} onClick={inputDecimal}>.</button>
        <button style={styles.btnOperator} onClick={handleEquals}>=</button>
      </div>
    </div>
  );
}

export default Calculator;
