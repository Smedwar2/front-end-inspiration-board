import axios from 'axios';
import { kbaseURL } from './client';

export const CreateCardAPI = (data, boardId) => {
    return axios.post(`${kbaseURL}/boards/${boardId}/cards`,data)
      .then((response) => {
        return response.data;
      });
};

export const getCardsAPI = (boardId) => {
    return axios.get(`${kbaseURL}/boards/${boardId}/cards`)
        .then((response) => {
          return response.data.cards;
        });
};


export const getDeleteAPI = (cardId) => {
    return axios.delete(`${kbaseURL}/cards/${cardId}`);
};

export const updateLikesAPI = (cardId, count) => {
  return axios.patch(`${kbaseURL}/cards/${cardId}/like`,{count});
};