import { useState } from 'react';


function ItemCard(props) {
  const [count, setCount] = useState(0);

  return (
    <div>
    {props.name} <br/>
    {count === 0 ? (
        <button onClick={() => setCount(count + 1)}>Add</button>
      ) : 
      (
        <>
        <button onClick={() => setCount(count - 1)}>-</button>
        <span>{count}</span>
        <button onClick={() => setCount(count + 1)}>+</button>
        </>
      )}



    </div>
  )
}

export default ItemCard
