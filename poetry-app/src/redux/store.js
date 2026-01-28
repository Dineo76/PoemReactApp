import { legacy_createStore as createStore, applyMiddleware, combineReducers } from 'redux';
import thunk from 'redux-thunk';
import poetryReducer from './reducers/poetryReducer';

// Combine reducers
const rootReducer = combineReducers({
  poetry: poetryReducer
});

// Create the Redux store
const store = createStore(
  rootReducer,
  applyMiddleware(thunk)
);

export default store;
