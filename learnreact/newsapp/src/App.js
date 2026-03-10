import { Component } from "react";
import NewsItem from "./components/NewsItem";
import News from "./components/News";

export default class App extends Component {
  render() {
    return (
      <div className="container-fluid">
        <h1>News Monk</h1>
        <News />
      </div>
    );
  }
}
