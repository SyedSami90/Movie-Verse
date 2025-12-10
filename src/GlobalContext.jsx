import { createContext, useState } from "react";
export const GlobalContext = createContext()

export function GlobalProvider({children}){
    // global variables
    const [selectedCard, setSelectedCard] = useState(null)
    const [searchedValue, setSearchedValue] = useState(null)
    const [fetchedData, setFetchedData] = useState(null)
    const [filteredData, setFilteredData] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    return (
        <GlobalContext.Provider value={{selectedCard, setSelectedCard, searchedValue, setSearchedValue, fetchedData, setFetchedData, filteredData, setFilteredData, isLoading, setIsLoading}}>
            {children}
        </GlobalContext.Provider>
    )
}