import styled from 'styled-components'
import {useState} from 'react'

import {Routes, Route} from 'react-router-dom'
import Home from './components/Home'
import MoviePage from './components/MoviePage'

export default function App(){
  const [selectedCard, setSelectedCard] = useState(null)
  const [searchedValue, setSearchedValue] = useState(null)
  return (<>
    
    <Routes>
      <Route path='/' element={<Home selectedCard={selectedCard} setSelectedCard={setSelectedCard} searchedValue={searchedValue} setSearchedValue={setSearchedValue}/>}></Route>
      {/* <Route path={searchedValue} element={}></Route> */}
      <Route path='/movie' element={<MoviePage selectedCard={selectedCard}/>}></Route> 
    </Routes>
  </>)
}




// CSS SEGMENT




