// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import styled from "styled-components";
import {Card} from "./components/CardContainer.tsx";



function App() {

  return (
       <div className="App">
            <MainSection>
               <Card/>
            </MainSection>
       </div>
  )
}

const MainSection = styled.div`
    display: flex;
    background-color: cadetblue;
    width: 100vw;
    height: 100vw;
    justify-content: center;
    align-items: center;
`

export default App
