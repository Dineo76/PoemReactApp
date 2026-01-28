import { createContext, useReducer } from "react";
import { poetryReducer } from "./poetryReducer";


export const PoetryContext = createContext();


const initialState = {
    poem: [],
    searchTerm: "ozymandias",
    loading: false,
    error: null,
    };

export const PoetryProvider = ({ children }) => {
const [state, dispatch] = useReducer(poetryReducer, initialState);


return (
<PoetryContext.Provider value={{ ...state, dispatch }}>
{children}
</PoetryContext.Provider>
);
};