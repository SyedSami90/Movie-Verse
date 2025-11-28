import {useState, useEffect, useRef} from 'react'
import styled from 'styled-components'
import MovieList from './components/MovieList'
import Heading from './components/Heading'
import { IoIosSearch } from "react-icons/io";
import {Routes, Route} from 'react-router-dom'

export default function App(){

  // const [temp, setTemp] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [fetchedData, setFetchedData] = useState(null)
  const [error, setError] = useState(null)
  const [filteredData, setFilteredData] = useState(null) //the default value which is shown when the button is clicked
  const inputRef = useRef()
  

  async function fetchData(query){
      const url = `https://api.themoviedb.org/3/search/movie?api_key=72e0fb7c198e3656ea6f748a44883ecd&query=${query}`
      try {
        setIsLoading(true)
        const response = await fetch(url)

        if (!response.ok){
          throw new Error("HTTP error " + response.status)
        }
        const data = await response.json()
        const results = data.results ?? []

        setFetchedData(results) 

        const searchedValue = inputRef.current.value.toLowerCase()

        const filtered = results.filter((movie)=>
      movie.title.toLowerCase().includes(searchedValue.toLowerCase()))
        setFilteredData(filtered)

      }
      catch (err){
        setError(true)
      }
      finally {
        setIsLoading(false)
      }
    }


  const searchMovie = () => { 
    let searchedValue = inputRef.current.value
    if (searchedValue === ''){
      return
    }
    fetchData(searchedValue)
    
    
    }
  
  // const BASE_URL ='https://api.themoviedb.org/3/search/movie?api_key=72e0fb7c198e3656ea6f748a44883ecd&query='

  

  let content;
  if (filteredData === null){
    content = <div>Nothing to display over here</div>
  }
  else {
    content = isLoading? <div>Loading...</div> : <MovieList filteredData={filteredData}/>
  }
  
  return (<>
    <InputContainer>
        <Input>
            <IoIosSearch className='icon' />
            <input type="text" placeholder='Search' ref={inputRef}/>
            <Button onClick={searchMovie}>Search</Button>
        </Input>
        
    </InputContainer>
    <Heading />
    {/* {isLoading? <div>Loading...</div> : <MovieList fetchedData={fetchedData}/>} */}
    {content}
    
  </>)
}




// CSS SEGMENT
const InputContainer = styled.div`
display: flex;
justify-content: center;
`


const Input = styled.div` //div where the input field is contained in
display: flex;
/* column-gap: 10px; */
align-items: center;
border-radius: 3px;
padding: 0;
border: 1px solid black;
margin: 10px 0 40px 0;
background-color: white;
overflow: hidden;

input {
    flex: 1;
    border: none;
    outline: none;
    padding: 8px 10px;
    font-size: 14px;
}

.icon {
    color: #888;
    pointer-events: none;
    padding: 0 8px;
}
`
const Button = styled.button`
  padding: 8px 16px;
  border: none;
  /* border-radius: 3px; */
  background-color: #36454F; // soft dark color
  color: white;
  cursor: pointer;
  font-weight: 500;
  font-size: 14px;
  transition: background-color 0.2s;

  &:hover {
    background-color: #2b353b;
  }
`
