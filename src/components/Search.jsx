import styled from 'styled-components'

export default function Search(){

   
    return (<>
    <InputContainer>
        <Input>
            <IoIosSearch className='icon' />
            <input type="text" placeholder='Search' onChange={handleChange}/>
        </Input>
    </InputContainer>
    
    </>)
}



