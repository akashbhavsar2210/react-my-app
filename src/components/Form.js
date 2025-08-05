import React, { useState } from "react";

function MyForm() {
  const [color, setColor] = useState("red");
  // const [name, setName] = useState("");
  const [inputs, setInputs] = useState({});

   const [textarea, setTextarea] = useState(
    "The content of a textarea goes in the value attribute"
  );

  const [myCar, setMyCar] = useState("Volvo");

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    console.log(name, value);
    setInputs(values => ({...values, [name]: value}))
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(inputs);
  }

  const handleChangeText = (event) => {
    setTextarea(event.target.value)
  }

  const handleChangeSelect = (event) => {
    setMyCar(event.target.value)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Enter your name:
      <input 
        type="text" 
        name="username" 
        value={inputs.username || ""} 
        onChange={handleChange}
      />
      </label>
      <label>Enter your age:
        <input 
          type="number" 
          name="age" 
          value={inputs.age || ""} 
          onChange={handleChange}
        />
        </label>
        <input type="submit" />
        <br />
        <textarea value={textarea} onChange={handleChangeText} />
        <br />
        <select value={myCar} onChange={handleChangeSelect}>
          <option value="Ford">Ford</option>
          <option value="Volvo">Volvo</option>
          <option value="Fiat">Fiat</option>
        </select>
    

        
      <h1>My favorite color is {color}!</h1>
      <button
        type="button"
        onClick={() => setColor("blue")}
      >Blue</button>
      <button
        type="button"
        onClick={() => setColor("red")}
      >Red</button>
      <button
        type="button"
        onClick={() => setColor("pink")}
      >Pink</button>
      <button
        type="button"
        onClick={() => setColor("green")}
      >Green</button>
    </form>
  )
}

export default MyForm;