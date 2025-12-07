import { useLoaderData, useNavigate} from "react-router-dom"
import styled from 'styled-components'

export default function  MovieListPage(){
    const IMAGE_URL = `https://image.tmdb.org/t/p/w342/`
    const {results} = useLoaderData()
    const navigate = useNavigate()
    return (
        <MovieContainer>
            {results.map((movie)=>(
                <Card key={movie.id}>
                    <Poster src={IMAGE_URL+movie.poster_path}></Poster>
                    <MovieTitle>{movie.title}</MovieTitle>
                    <Button onClick={()=> navigate(movie.id.toString())}>View Details</Button>
                </Card>
            ))}
            
        </MovieContainer>
    )
}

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