function About(props) {
  let data = [
    {
      heading: "Accordion 1",
      para: "lorem ipsum dolor sit amet",
    },
    {
      heading: "Accordion 2",
      para: "lorem ipsum dolor sit amet",
    },
    {
      heading: "Accordion 3",
      para: "lorem ipsum dolor sit amet",
    },
  ];
  return (
    <div
      className={`accordion text-bg-${props.theme}`}
      data-bs-theme={props.theme}
      id="accordionExample"
    >
      <h1>About Us</h1>
      {data.map((e, i) => {
        return (
          <div className={`accordion-item text-bg-${props.theme}`}>
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${i}`}
                aria-controls={`collapse${i}`}
              >
                {e.heading}
              </button>
            </h2>
            <div
              id={`collapse${i}`}
              className="accordion-collapse collapse"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">{e.para}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default About;
