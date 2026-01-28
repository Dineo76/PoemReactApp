import {
  FETCH_POEM_REQUEST,
  FETCH_POEM_SUCCESS,
  FETCH_POEM_FAIL,
  FETCH_RANDOM_POEM_REQUEST,
  FETCH_RANDOM_POEM_SUCCESS,
  FETCH_RANDOM_POEM_FAIL,
  RESET_POEM
} from '../constants/poetryConstants';

const initialState = {
  poem: null,
  loading: false,
  loadingRandom: false,
  error: null
};

const poetryReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_POEM_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
      
    case FETCH_POEM_SUCCESS:
      return {
        ...state,
        loading: false,
        poem: action.payload,
        error: null
      };
      
    case FETCH_POEM_FAIL:
      return {
        ...state,
        loading: false,
        poem: null,
        error: action.payload
      };
      
    case FETCH_RANDOM_POEM_REQUEST:
      return {
        ...state,
        loadingRandom: true,
        error: null
      };
      
    case FETCH_RANDOM_POEM_SUCCESS:
      return {
        ...state,
        loadingRandom: false,
        poem: action.payload,
        error: null
      };
      
    case FETCH_RANDOM_POEM_FAIL:
      return {
        ...state,
        loadingRandom: false,
        error: action.payload
      };
      
    case RESET_POEM:
      return initialState;
      
    default:
      return state;
  }
};

export default poetryReducer;
