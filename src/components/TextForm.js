import React, { useState } from 'react';

function TextForm(props) {
    const handleupClick = () => {
        // console.log("uppercase was clicked");
        setText(text.toUpperCase());
        props.showAlert("Converted to uppercase!", "success");
    };

    const handleLoClick = () => {
        // console.log("lowercase was clicked");
        setText(text.toLowerCase());
        props.showAlert("Converted to lowercase!", "success");
    };

    const handleOnChange = (event) => {
        // console.log("onChange");
        setText(event.target.value);
    };

    const [text, setText] = useState('');
    const [placeholderText] = useState('Enter your text here');

  return (
    <>
    <div className='container'>
        <h1>{props.heading}</h1>
        <div className="mb-3">
        <textarea className="form-control" id="exampleFormControlTextarea1" rows="8" value={text} onChange={handleOnChange} placeholder={placeholderText}></textarea>
        </div>
        <button className="btn btn-primary mx-1" onClick={handleupClick}>Convert to Uppercase</button>
        <button className="btn btn-primary mx-1" onClick={handleLoClick}>Convert to Lowercase</button>
        <button className="btn btn-primary mx-1" onClick={() => setText('')}>Clear text</button>
    </div>
    <div className="container my-3">
        <h2>Your text summary</h2>
        <p>{text === '' ? 0 :text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").length} minutes to read</p>
        <h2>Preview</h2>
        <p>{text.length > 0 ? text : "Enter something in the textbox above to preview it here"}</p>
    </div>
    </>
  )
}

export default TextForm
