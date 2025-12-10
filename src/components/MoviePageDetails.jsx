import { useLoaderData, useParams, Outlet, useNavigate } from "react-router-dom"
import styled from 'styled-components'
export default function ComingSoonPageDetails(){
    const IMAGE_URL = `https://image.tmdb.org/t/p/w342/`
    const {id} = useParams()
    const details = useLoaderData()
    const navigate = useNavigate()
    
    const goPreviousPage = ()=>{
        navigate(-1)
    }
    return (
        <PageWrapper>
            
            <Title>{details.title}</Title>
            <SubInfo>{details.release_date?.slice(0, 4)}</SubInfo>
            <Rating>Rating: {details.vote_average}</Rating>
            <ContentRow>
                <Poster src={IMAGE_URL + details.poster_path} alt="image" />

                <Description>
                    {details.overview}
                </Description>
            </ContentRow>
            <Button onClick={goPreviousPage}>Close</Button>
        </PageWrapper>
    )
}


const PageWrapper = styled.div`
    background-color: #0c0c0c;
    color: white;
    min-height: 100vh;
    padding: 40px;
    display: flex;
    flex-direction: column;
    gap: 20px;
`;

const Title = styled.h1`
    font-size: 32px;
    font-weight: bold;
`;

const SubInfo = styled.p`
    margin: 0;
    font-size: 18px;
    opacity: 0.8;
`;

const Rating = styled.p`
    margin: 0;
    font-size: 18px;
    opacity: 0.9;
`;

const ContentRow = styled.div`
    display: flex;
    gap: 30px;
    align-items: flex-start;
    margin-top: 20px;

    @media (max-width: 700px) {
        flex-direction: column;
        align-items: center;
    }
`;

const Poster = styled.img`
    width: 230px;
    border-radius: 6px;
`;

const Description = styled.p`
    max-width: 600px;
    line-height: 1.5;
    font-size: 17px;
    color: #cccccc;
`;

const Button = styled.button`
    margin-top: 40px;
    padding: 12px 20px;
    background-color: #1f1f1f;
    color: white;
    border: 1px solid #444;
    border-radius: 6px;
    cursor: pointer;
    font-size: 16px;
    align-self: center;
    width: 50%;

    &:hover {
        background-color: #2a2a2a;
    }
`;