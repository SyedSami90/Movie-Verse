import {useState, useEffect} from 'react'
import Search from './components/Search'
import MovieList from './components/MovieList'
import Heading from './components/Heading'

export default function App(){

  const [isLoading, setIsLoading] = useState(null)
  const [fetchedData, setFetchedData] = useState([])
  const [filteredData, setFilteredData] = useState([])

  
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
    <Search/>
    <Heading />
    {isLoading? <div>Loadin...</div> : <MovieList fetchedData={fetchedData}/>}
  </>)
}
