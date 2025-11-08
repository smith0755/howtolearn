import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api'; // Update with your backend API URL

export const fetchExhibitions = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/exhibitions`);
        return response.data;
    } catch (error) {
        console.error('Error fetching exhibitions:', error);
        throw error;
    }
};

export const fetchExhibitionById = async (id) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/exhibitions/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching exhibition with id ${id}:`, error);
        throw error;
    }
};

export const createExhibition = async (exhibitionData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/exhibitions`, exhibitionData);
        return response.data;
    } catch (error) {
        console.error('Error creating exhibition:', error);
        throw error;
    }
};

export const updateExhibition = async (id, exhibitionData) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/exhibitions/${id}`, exhibitionData);
        return response.data;
    } catch (error) {
        console.error(`Error updating exhibition with id ${id}:`, error);
        throw error;
    }
};

export const deleteExhibition = async (id) => {
    try {
        await axios.delete(`${API_BASE_URL}/exhibitions/${id}`);
    } catch (error) {
        console.error(`Error deleting exhibition with id ${id}:`, error);
        throw error;
    }
};