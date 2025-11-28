import styled from 'styled-components'
import {Link} from 'react-router-dom'

export default function MovieList( {filteredData} ){
    const IMAGE_URL = `https://image.tmdb.org/t/p/w342/`
    
    return (<MovieContainer>
        {filteredData.map((movie)=>( //destructure later
            <Card key={movie.id}>
                <Link to='/add-later'><img src={IMAGE_URL+movie.poster_path} alt="image" /></Link>
                <p>{movie.title}</p>
            </Card>
        )) }
    </MovieContainer>)
}

// CSS SEGMENT

const MovieContainer = styled.div`
display: grid;
gap: 20px;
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

p {
    margin-top: 20px;
    margin-bottom: 40px;
    }
`