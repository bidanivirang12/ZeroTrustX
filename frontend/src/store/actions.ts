import * as AT from './actionTypes';

export const fetchTrustScore = (userId: string) => {
    return async (dispatch: any) => {
        dispatch({ type: AT.FETCH_TRUST_SCORE_REQUEST });
        try {
            const response = await fetch(`/api/trust/score?userId=${userId}`);
            const data = await response.json();
            dispatch({ type: AT.FETCH_TRUST_SCORE_SUCCESS, payload: data });
        } catch (error: any) {
            dispatch({ type: AT.FETCH_TRUST_SCORE_FAILURE, payload: error.message });
        }
    };
};

export const fetchFraudData = () => {
    return async (dispatch: any) => {
        dispatch({ type: AT.FETCH_FRAUD_DATA_REQUEST });
        try {
            const response = await fetch('/api/fraud/history');
            const data = await response.json();
            dispatch({ type: AT.FETCH_FRAUD_DATA_SUCCESS, payload: data });
        } catch (error: any) {
            dispatch({ type: AT.FETCH_FRAUD_DATA_FAILURE, payload: error.message });
        }
    };
};