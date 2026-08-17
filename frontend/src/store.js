import { configureStore, createSlice } from "@reduxjs/toolkit";
const STORAGE_KEY = "swasthya.session";
function loadSession() {
  if (typeof window === "undefined") {
    return { token: null, user: null };
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return { token: null, user: null };
    }
    const parsed = JSON.parse(stored);
    return {
      token: typeof parsed.token === "string" ? parsed.token : null,
      user: parsed.user ?? null
    };
  } catch {
    return { token: null, user: null };
  }
}
const authSlice = createSlice({
  name: "auth",
  initialState: loadSession(),
  reducers: {
    sessionEstablished(state, action) {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    userUpdated(state, action) {
      state.user = action.payload;
    },
    signedOut(state) {
      state.token = null;
      state.user = null;
    }
  }
});
const { sessionEstablished, userUpdated, signedOut } = authSlice.actions;
const store = configureStore({
  reducer: {
    auth: authSlice.reducer
  }
});
store.subscribe(() => {
  if (typeof window === "undefined") return;

  const { auth } = store.getState();
  if (auth.token) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
});
export {
  sessionEstablished,
  signedOut,
  store,
  userUpdated
};
