import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '59325819-3bb8296ee4dae4b765ec1a5fa';

export const getImagesByQuery = query => {
  return axios
    .get(BASE_URL, {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(response => response.data);
};
