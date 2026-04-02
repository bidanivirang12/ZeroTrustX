import { combineReducers } from 'redux';
import { fraudReducer } from './fraudReducer';
import { trustScoreReducer } from './trustScoreReducer';
import { agentStatusReducer } from './agentStatusReducer';

const rootReducer = combineReducers({
  fraud: fraudReducer,
  trustScore: trustScoreReducer,
  agentStatus: agentStatusReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;