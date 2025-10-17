import "./App.css";
import Categorias from "./componets/Categorias";
import Cards from "./componets/Cards";
import Banner from "./componets/Banner";
import { useState } from "react";

function App() {
  const [numCategorySelect, setNumCategorySelect] = useState(0);
  return (
    <div className="container">
      <Banner />

      <Categorias
        numCategorySelect={numCategorySelect}
        setNumCategorySelect={setNumCategorySelect}
      />

      <Cards numCategorySelect={numCategorySelect} />
    </div>
  );
}

export default App;
