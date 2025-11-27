import styled from 'styled-components'

export default function Heading(){
    return (<>
    <HeadingContainer>
        <h1>Complete Movie Details at Your Fingertips</h1>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nisi velit suscipit quam tenetur sunt obcaecati illum quasi, cupiditate quisquam assumenda, maxime maiores inventore vero modi optio sit! Iusto, explicabo quod!</p>
    </HeadingContainer>
    </>)
}

const HeadingContainer = styled.div`
display: flex;
margin: 10px 0 40px 0;
justify-content: center;

p {
    margin-left: 35px;
}

`