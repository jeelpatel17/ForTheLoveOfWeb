// import jeel, { kev, bhopo } from "./module.mjs";
// import "./App.css";
import NavBar from "./components/navbar";
import Form from "./components/Form";
import { useState } from "react";
import Alert from "./components/Alert";
import About from "./components/About";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

function App() {
  const [mode, setMode] = useState("light");
  const [alert, setAlert] = useState(null);
  const showAlert = (type, msg) => {
    setAlert({
      type: type,
      msg: msg,
    });
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };
  // function changeTheme(cls) {
  //   if (mode === "light") {
  //     setMode("dark");
  //     document.body.style.backgroundColor = "#212529";
  //     showAlert("info", "Dark Mode Enabled!");
  //   } else {
  //     setMode("light");
  //     document.body.style.backgroundColor = "#FFF";
  //     showAlert("info", "Light Mode Enabled!");
  //   }
  // }
  function changeTheme(cls) {
    setMode(cls);
    showAlert(cls, `${cls} Mode Enabled!`);
    switch (cls) {
      case "dark":
        document.body.style.backgroundColor = "#212529";
        break;
      case "danger":
        document.body.style.backgroundColor = "#dc3545";
        break;
      case "warning":
        document.body.style.backgroundColor = "#ffc107";
        break;
      case "primary":
        document.body.style.backgroundColor = "#0d6efd";
        break;
      default:
        document.body.style.backgroundColor = "#FFF";
        break;
    }
  }
  return (
    <Router>
      <div>
        <NavBar title="Jeel's Textools" mode={mode} toggleMode={changeTheme} />
        <Alert alert={alert} />

        <div className="container">
          <Routes>
            <Route
              exact
              path="/"
              element={
                <Form
                  heading="All-in-One Text Utility"
                  mode={mode}
                  showAlert={showAlert}
                  btns={["Capitalize", "Lowerize", "Despace", "Copy", "Clear"]}
                />
              }
            ></Route>
            <Route exact path="/about" element={<About theme={mode} />}></Route>
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
