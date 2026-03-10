import { useState } from "react";

function Form(props) {
  const [Text, setText] = useState("");
  function handleText(e) {
    setText(e.target.value);
  }
  function handleClick(e) {
    let action = e.target.innerText;
    if (action === "Capitalize") {
      Capitalize(document.getElementById("textbox").value);
    } else if (action === "Lowerize") {
      Lowerize(document.getElementById("textbox").value);
    } else if (action === "Despace") {
      Despace(document.getElementById("textbox").value);
    } else if (action === "Copy") {
      Copy(document.getElementById("textbox").value);
    } else if (action === "Clear") {
      Clear(document.getElementById("textbox").value);
    }
  }
  function Capitalize(txt) {
    setText(txt.toUpperCase());
    props.showAlert("success", "Capitalized everything!");
  }
  function Lowerize(txt) {
    setText(txt.toLowerCase());
    props.showAlert("success", "Lowerized everything!");
  }
  function Despace(txt) {
    setText(txt.replace(/\s\s+/g, " "));
    props.showAlert("success", "All excess spaces removed!");
  }
  function Copy(txt) {
    navigator.clipboard.writeText(txt);
    props.showAlert("info", "Copied to clipboard!");
  }
  function Clear(txt) {
    setText("");
  }

  return (
    <div className={`text-bg-${props.mode}`}>
      <div className={`mt-4`}>
        <label htmlFor="textbox" className="font-weight-bold form-label">
          <h1 className="">{props.heading}</h1>
        </label>
        <textarea
          className="form-control"
          id="textbox"
          rows="3"
          value={Text}
          onChange={handleText}
        ></textarea>
        {props.btns.map((e, key) => (
          <button
            className={`btn my-3 mx-1 btn-outline-light text-bg-${props.mode}`}
            key={e}
            disabled={Text.length === 0}
            onClick={handleClick}
          >
            {e}
          </button>
        ))}
      </div>
      <div>
        <h1>Your text summary</h1>
        <p>
          {/* Here, the words is being splitted by the help of all spaces and then the filter() function returns true or false if the element in the array don't have zero length, if the element has zero length, it'll return false and then the length of text would be calculated */}
          {Text.split(/\s+/).filter((e) => e.length !== 0).length} words and{" "}
          {Text.length} characters.
        </p>
      </div>
    </div>
  );
}

export default Form;
