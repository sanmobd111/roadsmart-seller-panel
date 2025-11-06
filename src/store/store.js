// src/store.js
import { configureStore } from '@reduxjs/toolkit';
import { persistStore } from 'redux-persist';
import persistReducer from 'redux-persist/es/persistReducer';
import storage from 'redux-persist/lib/storage';
import userReducer from './features/user-slice';

const userPersistConfig = {
  key: 'user',
  storage,
};

const userPersistedReducer = persistReducer(userPersistConfig, userReducer);
export const store = configureStore({
  reducer: {
    user: userPersistedReducer,
    // [profileApi.reducerPath]: profileApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // required for redux-persist to handle non-serializable actions
    }),
  // .concat([
  //   // profileApi.middleware
  // ]),
});

export const persistor = persistStore(store);
