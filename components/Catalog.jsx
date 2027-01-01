import ItemCard from './ItemCard.jsx'


function Catalog() {

    var catalogArray = ["pizza", "burger", "biryani"];

  return (
    <div>

     <ul>
        {catalogArray.map((name, index) => (
          <li key={index}> <ItemCard name={name} /> </li>
        ))}
      </ul>

    </div>
  )
}

export default Catalog
