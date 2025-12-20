import storage from 'redux-persist/lib/storage'
import type { AuthState } from './slices/auth.slice';
import type { PersistConfig } from 'redux-persist';

export const authPersistConfig: PersistConfig<AuthState> = {
  key: "auth",
  storage,
  whitelist: ["user", "token", "isAuthenticated"],
};
