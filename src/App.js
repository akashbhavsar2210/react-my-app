import './App.css';
import About from './components/About';
import Alert from './components/Alert';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
// import Garage from './components/Welcome'; // Importing the Car component
// import Football from './components/Game';
// import MyForm from './components/Form';
import React, { useState } from 'react'


function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ message, type });
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  const toggleDarkMode = () => {
    console.log("Dark mode toggled");
    setDarkMode(!darkMode);
    document.body.style.backgroundColor = darkMode ? 'white' : '#343a40';
    document.body.style.color = darkMode ? 'black' : 'white';
    showAlert(`Dark mode has been ${darkMode ? 'disabled' : 'enabled'}`, darkMode ? 'danger' : 'success');
  };

  return (
    // <div className="App">
    //   {/* <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header> */}
    //   <h1>Welcome to My React App</h1>
    //   {/* <Car color="red" /> */}
    //   <Garage />
    //   <Football isGoal={true} />
    //   <MyForm />
    // </div>
    <>
    <Navbar title="TextUtils" mode={darkMode ? 'dark' : 'light'} toggleMode={toggleDarkMode} />
    <div className="container my-3">
      <Alert alert={alert} />
      <TextForm heading="Enter text to analyze below" mode={darkMode ? 'dark' : 'light'} showAlert={showAlert} />
      {/* <About /> */}
    </div>
    </>
  );
}

export default App;
