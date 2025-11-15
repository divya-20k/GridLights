import GridLights from "./components/GridLights"
import { useState } from "react"

function App() {
  const [boxes , setBoxes] = useState([{idx:0 , isClicked:false},
    {idx:1 , isClicked:false},{idx:2 , isClicked:false},{idx:3 , isClicked:false},{idx:4 , isClicked:false},
    {idx:5 , isClicked:false},{idx:6 , isClicked:false},{idx:7, isClicked:false},
  ])
 

  return (
    <>
      <GridLights boxes={boxes} setBoxes={setBoxes}></GridLights>
    </>
  )
}

export default App
