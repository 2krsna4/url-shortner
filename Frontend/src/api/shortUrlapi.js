import axios from 'axios';
import axiosInstance from '../utility/axiosInstance';

export const createShortURLapi = async (url) => {
    try {
        const response = await axiosInstance.post('/api/shorten', { url });
        return response.data;
    } catch (error) {
        console.error('Error creating short URL:', error);
        throw error;
    }
};