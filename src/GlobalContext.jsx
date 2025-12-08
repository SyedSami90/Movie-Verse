import { createContext, useState } from "react";
export const GlobalContext = createContext()

export function GlobalProvider({children}){
    // global variables
    const [selectedCard, setSelectedCard] = useState()
    const [searchedValue, setSearchedValue] = useState()
    const [fetchedData, setFetchedData] = useState()
    const [filteredData, setFilteredData] = useState()
    return (
        <GlobalContext.Provider value={{selectedCard, setSelectedCard, searchedValue, setSearchedValue, filteredData, selectedCard, setSelectedCard}}>
            {children}
        </GlobalContext.Provider>
    )
}