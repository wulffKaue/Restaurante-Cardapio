
const Cards = ({props , titulo , descricao , preco , imagem}) => {
  return (
    <div>
        <div className="card">
          <div className="card__textos">
            <h2 className="card__titulo">{titulo}</h2>
            <p>
               {descricao}
            </p>
            <p className="card__preco">{preco}</p>
          </div>
          <div className="card__img">
            <img src={imagem} alt="" />
          </div>
        </div>
    </div>
  );
};

export default Cards;
