import { ProductCard } from "./components/product-card"
import { MainLayout } from "./layout/main-layout"

function App() {
  const userLocation = {
    city: "Buxoro city",
  }
  return (
    <>
      <MainLayout>
        <ProductCard 
         userLocation = {userLocation} 
         name = {"Azajan"} 
         age={19}  
        />
      </MainLayout>

    </>
  );
  
}

export default App




// const y = (name, func) => {
//   console.log(name);
//   func("atvet")
// }

// const x = () => {
//   const call = (data) => {
//     console.log(data)
//   }
//   y("Hello world", call)

// }

// x();