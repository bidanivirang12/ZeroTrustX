import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

export const fetchTrustScore = async (userId?: string) => {
    try {
        const url = userId ? `${API_BASE_URL}/trust/score?userId=${userId}` : `${API_BASE_URL}/trust/score`;
        const response = await axios.post(url, { userId: userId || 'demo-user', transactions: [] });
        return response.data;
    } catch (error) {
        console.error('Error fetching trust score:', error);
        throw error;
    }
};

export const fetchFraudDetection = async (transactionData: any) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/fraud/detect`, transactionData);
        return response.data;
    } catch (error) {
        console.error('Error detecting fraud:', error);
        throw error;
    }
};

export const fetchFraudHistory = async (userId?: string) => {
    try {
        const url = userId ? `${API_BASE_URL}/fraud/history?userId=${userId}` : `${API_BASE_URL}/fraud/history`;
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error('Error fetching fraud history:', error);
        throw error;
    }
};

export const fetchTrustScoreHistory = async (userId?: string) => {
    try {
        const url = userId ? `${API_BASE_URL}/trust/history?userId=${userId}` : `${API_BASE_URL}/trust/history`;
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error('Error fetching trust score history:', error);
        throw error;
    }
};