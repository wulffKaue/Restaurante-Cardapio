import { pratosPrincipais, sobremesas, bebidas } from "../assets/cardapio";
import Cards from "./Card";

const CardsAll = ({numCategorySelect}) => {
  const DishesCategory = [pratosPrincipais, sobremesas, bebidas];
  const CategorySelect =  DishesCategory[numCategorySelect];
  return (
    <div>
      <div className="cards">
        {CategorySelect.map((item) => (
          <Cards
            titulo={item.nome}
            descricao={item.descricao}
            preco={item.preco}
            imagem={item.imagem}
          />
        ))}
      </div>
    </div>
  );
};

export default CardsAll;
