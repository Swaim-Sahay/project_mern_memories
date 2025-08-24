import { FETCH_ALL, CREATE, UPDATE, DELETE, LIKE } from '../constants/actionTypes';

export default (posts = [], action) => {
  switch (action.type) {
    case FETCH_ALL:
      return Array.isArray(action.payload) ? action.payload : [];
    case LIKE:
      return Array.isArray(posts) 
        ? posts.map((post) => (post._id === action.payload._id ? action.payload : post))
        : [];
    case CREATE:
      return Array.isArray(posts) 
        ? [...posts, action.payload]
        : [action.payload];
    case UPDATE:
      return Array.isArray(posts)
        ? posts.map((post) => (post._id === action.payload._id ? action.payload : post))
        : [action.payload];
    case DELETE:
      return Array.isArray(posts)
        ? posts.filter((post) => post._id !== action.payload)
        : [];
    default:
      return Array.isArray(posts) ? posts : [];
  }
};

