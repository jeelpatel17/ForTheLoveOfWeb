import PropTypes from "prop-types";
import { Link } from "react-router-dom";

function NavBar(props) {
  return (
    <nav
      className={`navbar navbar-expand-lg text-bg-${props.mode}`}
      style={{ filter: "brightness(120%)" }}
    >
      <div className="container-fluid">
        <Link className={`navbar-brand text-bg-${props.mode}`} to="/">
          {props.title}
        </Link>
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          <li className="nav-item">
            <Link className={`nav-link text-bg-${props.mode}`} to="/about">
              About
            </Link>
          </li>
        </ul>

        <form className="d-flex">
          <div
            className="bg-light mx-2 rounded border"
            onClick={(e) => {
              props.toggleMode("light");
              e.target.classList.add("border-dark");
            }}
            style={{ height: "30px", width: "30px" }}
          ></div>
          <div
            className="bg-dark mx-2 rounded border"
            onClick={(e) => {
              props.toggleMode("dark");
              e.target.classList.add("border-light");
            }}
            style={{ height: "30px", width: "30px" }}
          ></div>
          <div
            className="bg-danger mx-2 rounded border"
            onClick={(e) => {
              props.toggleMode("danger");
              e.target.classList.add("border-light");
            }}
            style={{ height: "30px", width: "30px" }}
          ></div>
          <div
            className="bg-warning mx-2 rounded border"
            onClick={(e) => {
              props.toggleMode("warning");
              e.target.classList.add("border-light");
            }}
            style={{ height: "30px", width: "30px" }}
          ></div>
          <div
            className="bg-primary mx-2 rounded border"
            onClick={(e) => {
              props.toggleMode("primary");
              e.target.classList.add("border-light");
            }}
            style={{ height: "30px", width: "30px" }}
          ></div>
        </form>
      </div>
    </nav>
  );
}

// This is a check which restricts the parent component to pass any data type other than string.
NavBar.propTypes = {
  title: PropTypes.string, // we can also add .isRequired after string to throw an error when the prop is not passing anything
};

// Setting default props (if have)
NavBar.defaultProps = {
  title: "Sample",
};

export default NavBar;
