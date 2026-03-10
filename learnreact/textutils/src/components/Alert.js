function Alert(props) {
  let Capitalize = (word) => {
    return word[0].toUpperCase() + word.slice(1);
  };
  return (
    <div style={{ height: "50px" }}>
      {props.alert && (
        <div
          className={`alert alert-${props.alert.type} fade show`}
          role="alert"
        >
          <strong>Success!✅</strong> {Capitalize(props.alert.msg)}
        </div>
      )}
    </div>
  );
}

export default Alert;
