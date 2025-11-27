import {useState, useEffect} from 'react'
import styled from 'styled-components'
import MovieList from './components/MovieList'
import Heading from './components/Heading'
import { IoIosSearch } from "react-icons/io";

export default function App(){

  const [isLoading, setIsLoading] = useState(null)
  const [fetchedData, setFetchedData] = useState([])
  const [filteredData, setFilteredData] = useState([])

  const handleChange = (e) => {
    let result = e.target.value
    console.log(result)
    }
  
  const BASE_URL ='https://api.themoviedb.org/3/search/movie?api_key=72e0fb7c198e3656ea6f748a44883ecd&query='

  useEffect(()=>{
    async function fetchData(query){
      const url = `https://api.themoviedb.org/3/search/movie?api_key=72e0fb7c198e3656ea6f748a44883ecd&query=${query}`
      try {
        setIsLoading(true)
        const response = await fetch(url)
        const data = await response.json()
        setIsLoading(false)
        setFetchedData(data.results)
      }
      catch (err){
        console.log('Data could not be fetched')
      }
    }
    fetchData()
  },[])

  
  
  return (<>
    <InputContainer>
        <Input>
            <IoIosSearch className='icon' />
            <input type="text" placeholder='Search' onChange={handleChange}/>
        </Input>
    </InputContainer>
    <Heading />
    {isLoading? <div>Loadin...</div> : <MovieList fetchedData={fetchedData}/>}
  </>)
}

const InputContainer = styled.div`
display: flex;
justify-content: center;
`


const Input = styled.div` //div where the input field is contained in
display: flex;
column-gap: 10px;
align-items: center;
border-radius: 3px;
padding: 8px 10px;
border: 1px solid black;
margin: 10px 0 40px 0;
background-color: white;

input {
    flex: 1;
    border: none;
    outline: none;
}

.icon {
    color: #888;
    pointer-events: none;
}
`

