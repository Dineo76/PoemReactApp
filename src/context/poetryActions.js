import {
    FETCH_START,
    FETCH_SUCCESS,
    FETCH_ERROR,
    SET_SEARCH_TERM,
  } from "./poetryTypes";
  
  // ✅ export named consts (what you import)
  export const fetchPoemStart = {
    type: FETCH_START,
  };
  
  export const fetchPoemSuccess = (poemLines) => ({
    type: FETCH_SUCCESS,
    payload: poemLines,
  });
  
  export const fetchPoemError = (error) => ({
    type: FETCH_ERROR,
    payload: error,
  });
  
  export const setSearchTerm = (term) => ({
    type: SET_SEARCH_TERM,
    payload: term,
  });
  