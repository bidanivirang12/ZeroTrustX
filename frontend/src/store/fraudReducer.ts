// Simple reducer for fraud data
const initialState = { data: [], loading: false, error: null };

export const fraudReducer = (state = initialState, action: any) => {
    switch (action.type) {
        case 'FETCH_FRAUD_DATA_REQUEST':
            return { ...state, loading: true };
        case 'FETCH_FRAUD_DATA_SUCCESS':
            return { ...state, loading: false, data: action.payload };
        case 'FETCH_FRAUD_DATA_FAILURE':
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};

// Simple reducer for trust score
const trustInitialState = { score: 75, loading: false, error: null };

export const trustScoreReducer = (state = trustInitialState, action: any) => {
    switch (action.type) {
        case 'FETCH_TRUST_SCORE_REQUEST':
            return { ...state, loading: true };
        case 'FETCH_TRUST_SCORE_SUCCESS':
            return { ...state, loading: false, score: action.payload };
        case 'FETCH_TRUST_SCORE_FAILURE':
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};

// Simple reducer for agent status
const agentInitialState = { agents: [], loading: false };

export const agentStatusReducer = (state = agentInitialState, action: any) => {
    switch (action.type) {
        case 'FETCH_AGENTS_REQUEST':
            return { ...state, loading: true };
        case 'FETCH_AGENTS_SUCCESS':
            return { ...state, loading: false, agents: action.payload };
        default:
            return state;
    }
};
