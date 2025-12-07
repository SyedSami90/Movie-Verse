import styled, {keyframes} from 'styled-components'
import {useState, useRef} from 'react'
import MovieList from './MovieList'
import Heading from './Heading'
import { IoIosSearch } from "react-icons/io";
import { HiMagnifyingGlass } from "react-icons/hi2";

export default function Home({selectedCard, setSelectedCard, searchedValue, setSearchedValue}){

  const [isLoading, setIsLoading] = useState(false)
  const [fetchedData, setFetchedData] = useState(null)
  const [error, setError] = useState(null)
  const [filteredData, setFilteredData] = useState(null)
  const inputRef = useRef()
  let content;
  let empty;
  

  async function fetchData(query){

      const url = `https://api.themoviedb.org/3/search/movie?api_key=72e0fb7c198e3656ea6f748a44883ecd&query=${query}`
      try {
        setIsLoading(true)
        
        const response = await fetch(url)

        if (!response.ok) throw new Error("HTTP error " + response.status)
        const data = await response.json()
        const results = data.results ?? []
        setFetchedData(results) 

        const searchedValue = inputRef.current.value.trim().toLowerCase()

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
    let value = inputRef.current.value.trim()
    setSearchedValue(value)
    if (value === '') return
    fetchData(value)
    }
  

  if (filteredData === null){
    content = <NoData>Nothing to display over here</NoData>
  }
  else {
    content = isLoading? <Loading/> : <MovieList filteredData={filteredData} selectedCard={selectedCard} setSelectedCard={setSelectedCard}/>
  }

  if (filteredData?.length === 0){
    
    empty = <NoResults>
      <p>We cannot find any matches for your search term.</p>
      <HiMagnifyingGlass size={70}/>
      </NoResults>
  }

  return (<HomeWrapper>
  <InputContainer>
    <Input>
      <IoIosSearch className='icon' />
        <input type="text" placeholder='Search' ref={inputRef} onKeyDown={(e)=>{
        if (e.key === 'Enter'){
          searchMovie()}}}/>
        <Button onClick={searchMovie}>Search</Button>
    </Input>
  </InputContainer>
  <Heading/>
  
   {isLoading ? (
      <Loading/>
    ) : (
      <>
        {content}
        {empty}
      </>
    )}
  </HomeWrapper>)
}


//CSS STYLING SEGMENT
const HomeWrapper = styled.div`
background-color: #0c0c0c;
color: white;
min-height: 100vh;
padding: 40px;
display: flex;
flex-direction: column;
gap: 20px;
`

const InputContainer = styled.div`
display: flex;
justify-content: center;
`
const Input = styled.div` //div where the input field is contained in
  display: flex;
  align-items: center;
  border-radius: 3px;
  padding: 0;
  border: 1px solid #444;
  margin: 10px 0 40px 0;
  background-color: #1f1f1f;
  overflow: hidden;

  input {
      flex: 1;
      border: none;
      outline: none;
      padding: 8px 10px;
      font-size: 14px;
      background-color: #1f1f1f;
      color: white;
  }

  .icon {
      color: #888;
      pointer-events: none;
      padding: 0 8px;
  }
`;
const Button = styled.button`
  padding: 8px 16px;
  border: none;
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

const NoData = styled.div`
text-align: center;
font-size: 18px;
opacity: 0.7;
margin-top: 50px;
`

 const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
 ;`

  const Loading = styled.div`
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3498db;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: ${spin} 1s linear infinite;
  margin: 50px auto;
`;

const NoResults = styled.div`
text-align: center;
  p {
    font-size: 18px;
    margin-bottom: 20px;
  }

`

