import { useState } from 'react'

function App(){
  const [count, setCount] = useState(0)
  const [liked, setLiked ] = useState(false)

  return (
    <div>
    <h1>i am olumide</h1>
    <p>i am learning react</p>

    <button onClick={()=> setCount(count + 1 )} > count is 
      {count}</button>

      
    <p>Like {liked ? "yes" : "No"} </p>

    <button onClick={()=> setLiked(!liked)}> Liked</button>
    </div>
  )
}
export default App
