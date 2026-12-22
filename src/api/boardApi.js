import axios from 'axios';
import { kbaseURL } from './client';

export const getBoardsAPI = () => {
    return axios.get(`${kbaseURL}/boards`)
        .then((response) => {
            return response.data;
        });
};

export const createBoardAPI = (data) => {
    return axios.post(`${kbaseURL}/boards`, data)
        .then((response) => {
            return response.data;
        });
};

export const deleteBoardAPI = (boardId) => {
    return axios.delete(`${kbaseURL}/boards/${boardId}`);
};

export const updateBoardAPI = (boardId, data) => {
    return axios.put(`${kbaseURL}/boards/${boardId}`, data);
};