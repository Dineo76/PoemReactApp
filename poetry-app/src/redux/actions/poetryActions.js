import axios from 'axios';
import {
  FETCH_POEM_REQUEST,
  FETCH_POEM_SUCCESS,
  FETCH_POEM_FAIL,
  FETCH_RANDOM_POEM_REQUEST,
  FETCH_RANDOM_POEM_SUCCESS,
  FETCH_RANDOM_POEM_FAIL,
  RESET_POEM
} from '../constants/poetryConstants';

const API_BASE_URL = 'https://poetrydb.org';

export const fetchPoemByTitle = (title) => async (dispatch) => {
  try {
    dispatch({ type: FETCH_POEM_REQUEST });
    
    const response = await axios.get(`${API_BASE_URL}/title/${title}/lines.json`);
    const poem = response.data[0] || null;
    
    if (!poem) {
      throw new Error('No poem found with that title');
    }
    
    dispatch({
      type: FETCH_POEM_SUCCESS,
      payload: poem
    });
    
    return poem;
  } catch (error) {
    dispatch({
      type: FETCH_POEM_FAIL,
      payload: error.response?.data?.status || error.message || 'Failed to fetch poem'
    });
    throw error;
  }
};

export const fetchRandomPoem = () => async (dispatch) => {
  try {
    dispatch({ type: FETCH_RANDOM_POEM_REQUEST });
    
    // First get a random author
    const authorsResponse = await axios.get(`${API_BASE_URL}/author`);
    const authors = authorsResponse.data.authors;
    const randomAuthor = authors[Math.floor(Math.random() * authors.length)];
    
    // Then get a random poem by that author
    const poemsResponse = await axios.get(`${API_BASE_URL}/author/${randomAuthor}/title,author.json`);
    const poems = Array.isArray(poemsResponse.data) ? poemsResponse.data : [poemsResponse.data];
    const randomPoem = poems[Math.floor(Math.random() * poems.length)];
    
    if (!randomPoem) {
      throw new Error('Failed to fetch random poem');
    }
    
    dispatch({
      type: FETCH_RANDOM_POEM_SUCCESS,
      payload: randomPoem
    });
    
    return randomPoem;
  } catch (error) {
    dispatch({
      type: FETCH_RANDOM_POEM_FAIL,
      payload: error.message || 'Failed to fetch random poem'
    });
    throw error;
  }
};

export const resetPoem = () => ({
  type: RESET_POEM
});