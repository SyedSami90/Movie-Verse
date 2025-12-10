import styled from 'styled-components'
import {useState, useRef, useContext} from 'react'
import { IoIosSearch } from "react-icons/io";
import { HiMagnifyingGlass } from "react-icons/hi2";
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Heading from '../components/Heading'
import { GlobalContext } from '../GlobalContext';
    
export default function HomePage(){

    const inputRef = useRef()
    const navigate = useNavigate()
    const location = useLocation()

    const [error, setError] = useState(false)
    const {searchedValue,setSearchedValue, setFetchedData,setFilteredData, fetchedData, filteredData, isLoading, setIsLoading} = useContext(GlobalContext)

    
    const getHeading = ()=> {
    if (location.pathname === '/') return 'Upcoming Movies'
    if (location.pathname.includes('trending')) return 'Trending Movies'
    if (location.pathname.includes('toprated')) return 'Top Rated Movies';
    return ''
    }
    let content, empty;

    const fetchData = async(query) => {
      
      const url = `https://api.themoviedb.org/3/search/movie?api_key=72e0fb7c198e3656ea6f748a44883ecd&query=${query}`
      try {
        setIsLoading(true) //when loading is set to true make the page display a loading animation
        const response = await fetch(url)
        if (!response.ok) throw new Error("HTTP error " + response.status)
        const data = await response.json()
        const results = data.results ?? []
        setFetchedData(results) 
        const searchedValue = inputRef.current.value.trim().toLowerCase()

        const filtered = results.filter((movie)=>
      movie.title.toLowerCase().includes(searchedValue.toLowerCase()))
  
        setFilteredData(prev => {
          return filtered})

      }
      catch (err){
        console.log(err)
        setError(true)
      }
      finally {
        setIsLoading(false)
      }
    }

    const searchMovie = () => { 
        let value = inputRef.current.value.trim()
        setSearchedValue(value)
        if (value === '') return //if user types nothing, no fetch request is made
        console.log(`request sent with the query being ${value}`)
        fetchData(value) //a request is made to the api using the typed input
        navigate('search/movie')
    }

    

    return (<HomePageWrapper>
        <InputContainer>
            <Input>
              <IoIosSearch className='icon' />
                <input type="text" placeholder='Search' ref={inputRef} onKeyDown={(e)=>{
                if (e.key === 'Enter'){
                  searchMovie()}}}/>
                <Button onClick={searchMovie}>Search</Button>
            </Input>
        </InputContainer>
        
        <ButtonList>
           <button onClick={()=>navigate('/')}>Coming Soon</button>
           <button onClick={()=> navigate('trending')}>Trending</button>   
           <button onClick={()=>navigate('toprated')}>Top Rated</button>   
        </ButtonList>
        <Heading text={getHeading()}/>
        
        <Outlet/>
    </HomePageWrapper>)
}

const HomePageWrapper = styled.div`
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
  margin: 10px 0 25px 0;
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
`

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
const ButtonList = styled.div`
display: flex;
justify-content: center;
column-gap: 20px;
margin-bottom: 30px;
button {
    padding: 8px 16px;
    border: none;
    background-color: #36454F;
    cursor: pointer;
    border-radius: 5px;
    font-size: 17px;
    color: white;
    transition: background-color 0.2s;
    &:hover {
      background-color: #2b353b;
    }

}
`





