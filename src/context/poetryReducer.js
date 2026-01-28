import {
    FETCH_START,
    FETCH_SUCCESS,
    FETCH_ERROR,
    } from "./poetryTypes";
    
    
    export const poetryReducer = (state, action) => {
    switch (action.type) {
    case FETCH_START:
    return { ...state, loading: true };
    
    
    case FETCH_SUCCESS:
    return {
    ...state,
    loading: false,
    poem: action.payload,
    };
    
    
    case FETCH_ERROR:
    return {
    ...state,
    loading: false,
    error: action.payload,
    };

    case SET_SEARCH_TERM:
return {
...state,
searchTerm: action.payload,
};
    
    
    default:
    return state;
    }
    };