import styled from 'styled-components'

export default function Heading({text}){
    return (<>
    <HeadingContainer>
        
        <h1>Complete Movie Details at Your Fingertips</h1>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nisi velit suscipit quam tenetur sunt obcaecati illum quasi, cupiditate quisquam assumenda, maxime maiores inventore vero modi optio sit! Iusto, explicabo quod!</p>
        <h2 >{text}</h2>
    </HeadingContainer>
    </>)
}

const HeadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin: 20px 0 10px 0; 
  align-items: center;

  h1 {
    margin-bottom: 25px;
  }

  p {
    margin-left: 35px;
    margin-bottom: 20px;
  }

  h2 {
    text-align: center;
    margin-top: 20px; 
  }
`;