import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

// Задание 1. Счётчик с кнопкой «Сброс»
function SimpleCounter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px', borderRadius: '8px', background: 'white' }}>
      <h3>Задание 1: Счётчик</h3>
      <p>Текущее значение: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
      <button onClick={() => setCount(0)}>Сброс</button>
    </div>
  );
}

// Задание 2. Переключатель цвета фона
function ColorChanger() {
  const [color, setColor] = useState('white');

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px', borderRadius: '8px', background: 'white' }}>
      <h3>Задание 2: Переключатель цвета</h3>
      <div
        style={{
          padding: '20px',
          backgroundColor: color,
          border: '1px solid #ccc',
          borderRadius: '4px',
          marginTop: '10px',
          transition: 'background-color 0.3s'
        }}
      >
        <h2>Цвет фона: {color}</h2>
        <button onClick={() => setColor('red')}>Красный</button>
        <button onClick={() => setColor('blue')}>Синий</button>
      </div>
    </div>
  );
}

// Задание 3. Поле ввода с отображением текста
function TextDisplay() {
  const [text, setText] = useState('');

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px', borderRadius: '8px', background: 'white' }}>
      <h3>Задание 3: Отображение текста</h3>
      <input
        type="text"
        placeholder="Введите текст"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: '8px', width: '200px', marginRight: '10px' }}
      />
      <p>Вы ввели: {text}</p>
    </div>
  );
}

// Задание 4. Показ/скрытие пароля
function PasswordToggle() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px', borderRadius: '8px', background: 'white' }}>
      <h3>Задание 4: Показ/скрытие пароля</h3>
      <input
        type={showPassword ? 'text' : 'password'}
        placeholder="Введите пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ padding: '8px', width: '200px', marginRight: '10px' }}
      />
      <button onClick={() => setShowPassword(!showPassword)}>
        {showPassword ? 'Скрыть пароль' : 'Показать пароль'}
      </button>
    </div>
  );
}

// Задание 5. Переключатель статуса пользователя
function UserStatus() {
  const [status, setStatus] = useState('Онлайн');

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px', borderRadius: '8px', background: 'white' }}>
      <h3>Задание 5: Статус пользователя</h3>
      <p>
        Пользователь: <strong>Анна</strong> — статус: {status}
      </p>
      <button onClick={() => setStatus(status === 'Онлайн' ? 'Офлайн' : 'Онлайн')}>
        Переключить статус
      </button>
    </div>
  );
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
{/* Задания с useState */}
      <div style={{ marginTop: '40px', padding: '20px', background: '#f5f5f5' }}>
        <h2 style={{ textAlign: 'center' }}>Практическая работа: React useState</h2>
        <SimpleCounter />
        <ColorChanger />
        <TextDisplay />
        <PasswordToggle />
        <UserStatus />
      </div>
    </>
  )
}

export default App