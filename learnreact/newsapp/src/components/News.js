import { Component } from "react";
import NewsItem from "./NewsItem";

export default class News extends Component {
  articles = [
    {
      source: {
        id: null,
        name: "The Athletic",
      },
      author: "Chris Vannini",
      title:
        "WWE’s Vince McMahon accused of sex trafficking, physical abuse in lawsuit - The Athletic",
      description:
        "In July 2022, McMahon announced his retirement from WWE, though he remained its largest shareholder.",
      url: "https://theathletic.com/5228509/2024/01/25/wwe-vince-mcmahon-lawsuit/",
      urlToImage:
        "https://cdn.theathletic.com/app/uploads/2021/01/07202017/GettyImages-139068021-scaled.jpg",
      publishedAt: "2024-01-26T10:18:23Z",
      content:
        "A woman has accused WWE co-founder Vince McMahon, the WWE and former company executive John Laurinaitis of sex trafficking, physical and emotional abuse, sexual assault and negligence in a lawsuit ob… [+5806 chars]",
    },
    {
      source: {
        id: null,
        name: "CNBC",
      },
      author: "Sheila Chiang",
      title:
        "Baidu's Ernie AI chatbot to power Samsung's new Galaxy S24 smartphones - CNBC",
      description:
        "Chinese tech giant Baidu will partner Samsung to integrate its Ernie chatbot capabilities into Galaxy S24 smartphones.",
      url: "https://www.cnbc.com/2024/01/26/baidus-ernie-ai-chatbot-to-power-samsungs-new-galaxy-s24-smartphones.html",
      urlToImage:
        "https://image.cnbcfm.com/api/v1/image/107364873-1706251336811-gettyimages-1933268460-SKOREA_SAMSUNG_GALAXY_S24.jpeg?v=1706251364&w=1920&h=1080",
      publishedAt: "2024-01-26T09:17:46Z",
      content:
        "Baidu AI Cloud will be integrating its Ernie chatbot into Samsung's Galaxy S24 smartphones, allowing users to translate calls in real time, among other features.\r\nErnie is the Chinese tech giant's an… [+2350 chars]",
    },
    {
      source: {
        id: null,
        name: "CNBC",
      },
      author: "Pia Singh",
      title:
        "Nasdaq 100 futures slide after Intel's guidance disappoints: Live updates - CNBC",
      description:
        "The three major averages ended Thursday with modest gains and are on pace for a positive week.",
      url: "https://www.cnbc.com/2024/01/25/stock-market-today-live-updates.html",
      urlToImage:
        "https://image.cnbcfm.com/api/v1/image/107363046-1706024203633-gettyimages-1953262132-ms2_3148_3sywuik5.jpeg?v=1706024283&w=1920&h=1080",
      publishedAt: "2024-01-26T09:04:00Z",
      content:
        "Stock futures fell Friday as traders weighed a slate of mostly disappointing quarterly reports, including one that sent chipmaker Intel down sharply. \r\nFutures linked to the tech-heavy Nasdaq-100 she… [+1744 chars]",
    },
    {
      source: {
        id: "techcrunch",
        name: "TechCrunch",
      },
      author: "Natasha Lomas",
      title:
        "Apple’s answer to EU’s gatekeeper rules is new ‘core tech’ fee for apps - TechCrunch",
      description:
        "Apple has announced a raft of changes incoming to iOS in the European Union -- including a new fee for developers -- as the iPhone maker prepares to roll Apple has announced a raft of changes incoming to iOS in the European Union as the iPhone maker prepares …",
      url: "https://techcrunch.com/2024/01/25/apple-dma-changes/",
      urlToImage:
        "https://techcrunch.com/wp-content/uploads/2021/03/apple-app-store-ios-2021.jpg?w=1180",
      publishedAt: "2024-01-26T08:48:43Z",
      content:
        "Apple has announced a raft of changes incoming to iOS in the European Union — including a new fee for developers — as the iPhone maker prepares to roll out its response to the bloc’s ex ante competit… [+10623 chars]",
    },
  ];
  constructor() {
    super();
    this.state = {
      articles: this.articles,
    };
  }
  render() {
    return (
      <div className="container row mx-auto">
        {this.state.articles.map((elem, key) => (
          <div className="col-md-3">
            <NewsItem
              key={key}
              title={elem.title}
              description={elem.description}
              url={elem.url}
              urlToImage={elem.urlToImage}
            />
          </div>
        ))}
      </div>
    );
  }
}
