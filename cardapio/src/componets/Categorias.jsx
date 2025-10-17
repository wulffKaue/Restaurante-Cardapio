
const Categorias = ({numCategorySelect , setNumCategorySelect}) => {
  return (
    <div>
      <div className="categorias">
        <p
          className={
            "categoria" + (numCategorySelect === 0
              ? " categoria--selecionada"
              : "")
          }
          onClick={() => setNumCategorySelect(0)}
        >
          Pratos Principais
        </p>
        <p
          className={
            "categoria" + (numCategorySelect === 1
              ? " categoria--selecionada"
              : "")
          }
          onClick={() => setNumCategorySelect(1)}
        >
          Sobremesas
        </p>
        <p
          className={
            "categoria" + (numCategorySelect === 2
              ? " categoria--selecionada"
              : "")
          }
          onClick={() => setNumCategorySelect(2)}
        >
          Bebidas
        </p>
      </div>
    </div>
  );
};

export default Categorias;
