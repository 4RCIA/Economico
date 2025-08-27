import '../styles/tergeta.css';

function TargetaDatos(props){
  const handleClick = () => {
    // Si ya está activa, la desactiva (pone null)
    if (props.activa === props.id) {
      props.setActiva(null);
    } else {
      props.setActiva(props.id);
    }
  };

  return (
    <div
      id={props.id}
      className={props.activa === props.id ? "card-activa" : "card"}
      onClick={handleClick}
    >
      <div className="card-title">{props.titulo}</div>
      <div className="card-balance">${props.numero}</div>
    </div>
  );
}

export default TargetaDatos;
