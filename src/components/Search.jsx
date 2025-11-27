import styled from 'styled-components'
import { IoIosSearch } from "react-icons/io";
export default function Search(){

    const handleChange = (e) => {
        let result = e.target.value
        console.log(result)
    }
    return (<>
    <InputContainer>
        <Input>
            <IoIosSearch className='icon' />
            <input type="text" placeholder='Search' onChange={handleChange}/>
        </Input>
    </InputContainer>
    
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

