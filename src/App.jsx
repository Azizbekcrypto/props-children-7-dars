import React from "react";
import { ProductCard } from "./components/product-card"
import { MainLayout } from "./layout/main-layout"

function App() {

  const [count, setCount] = React.useState(0)

  const increment = () => {
    setCount(count+1)
  }

  console.log("render")


  return (
    <>
    <h1>{count}</h1>
    <button onClick={increment}>increment</button>
    </>
  );
  
}


export default App


