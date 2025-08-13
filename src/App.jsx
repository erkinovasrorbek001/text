import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import './App.css';

function App() {
  const { register, handleSubmit, reset } = useForm();
  const [data, setData] = useState(null);

  const onSubmit = (formData) => {
    setData(formData);
    alert('Yuborildi');
    reset(); // formani tozalash
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="email"
          placeholder="Emailingizni kiriting"
          {...register('email')}
          className="input"
        />
        <input
          type="password"
          placeholder="Parol kiriting"
          {...register('password')}
          className="input"
        />
        <button type="submit">Yuborish</button>
      </form>

      {data && (
        <div className="result">
          <i>Jo'natilgan ma'lumot</i>
          <pre className="pre">{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;
