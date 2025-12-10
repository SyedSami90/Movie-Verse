import styled, {keyframes} from 'styled-components'
import {useNavigate, useParams} from 'react-router-dom'
import { useContext } from 'react'
import { GlobalContext } from '../GlobalContext'
import { HiMagnifyingGlass } from "react-icons/hi2";

export default function MovieList( ){
    const {movie} = useParams()
    console.log(`value of movie is ${movie}`)
    const {filteredData, selectedCard, setSelectedCard, isLoading, setIsLoading} = useContext(GlobalContext)
    const IMAGE_URL = `https://image.tmdb.org/t/p/w342/`
    const navigate = useNavigate()
    let empty;

    if (filteredData?.length === 0){
        empty = <NoResults>
              <p>We cannot find any matches for your search term.</p>
              <HiMagnifyingGlass size={70}/>
              </NoResults>
    }

    return (
  <MovieContainer>
  {isLoading ? (
    <Loading />
  ) : (
    <>
      {filteredData.map((movie) => (
        <Card key={movie.id}>
          <Poster
            src={IMAGE_URL + movie.poster_path}
            alt="image"
            onClick={() => console.log(`${movie.title} was clicked`)}
          />
          <MovieTitle>{movie.title}</MovieTitle>
          <Button onClick={() => { 
            navigate(`/search/movie/${movie.id}`)
            setSelectedCard(movie)}}>View details</Button>
        </Card>
      ))}
      {empty} 
      {/* {empty} displays the empty page if filteredData's length is 0 */}
    </>
  )}
</MovieContainer>
);

}



// CSS SEGMENT

const MovieContainer = styled.div`
display: grid;
gap: 30px;
grid-template-columns: 1fr;

@media (min-width: 600px) {
    grid-template-columns: 1fr 1fr;
}

@media (min-width: 900px){
    grid-template-columns: 1fr 1fr 1fr;
}
`

const Card = styled.div`
display: flex;
flex-direction: column;
align-items: center;
background-color: #1f1f1f;
padding: 15px;
border-radius: 8px;
box-shadow: 0 0 10px rgba(0,0,0,0.5);
transition: transform 0.2s;

&:hover {
        transform: translateY(-3px);
    }
`
const Poster = styled.img`
width: 230px;
border-radius: 6px;

`

const MovieTitle = styled.p`
    margin: 10px 0;
    font-size: 18px;
    font-weight: 500;
    text-align: center;
    color: white;
`

const Button = styled.button`
    margin-top: auto;
    padding: 10px 15px;
    background-color: #36454F;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 15px;
    width: 100%;

    &:hover {
        background-color: #2b353b;
    }`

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
  place-self: center;
  grid-column: 1 / -1;
`;

const NoResults = styled.div`
margin-top: 20px;
text-align: center;
place-self: center;
grid-column: 1 / -1;
  p {
    font-size: 18px;
    margin-bottom: 20px;
  }

`