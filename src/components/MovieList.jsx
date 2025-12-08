import styled from 'styled-components'
import {useNavigate, useParams} from 'react-router-dom'
import { useContext } from 'react'
import { GlobalContext } from '../GlobalContext'

export default function MovieList( ){
    const {movie} = useParams()
    console.log('hi there i AM 1')
    const {filteredData, selectedCard, setSelectedCard} = useContext(GlobalContext)
    console.log('hi there i AM 2')
    const IMAGE_URL = `https://image.tmdb.org/t/p/w342/`
    const navigate = useNavigate()
    // const displayMoviePage = () => navigate('movie')
    return (<MovieContainer>
        {filteredData.map((movie)=>( //destructure later
            <Card key={movie.id}>
                <Poster src={IMAGE_URL+movie.poster_path} alt="image" onClick={()=>console.log(`${movie.title} was clicked`)}/>
                <MovieTitle>{movie.title}</MovieTitle>
                <Button onClick={()=>{
                    setSelectedCard(movie)
                    }}>View details</Button>
            </Card>
        )) }
    </MovieContainer>)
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