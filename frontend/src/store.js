import { configureStore, createSlice } from "@reduxjs/toolkit";

import { DEFAULT_LANGUAGE } from "./lib/shared/index.js";

const STORAGE_KEY = "swasthya.session";
const PREFS_KEY = "swasthya.prefs";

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

// The interface language is remembered locally as well as on the account, so
// the sign-in screen — seen before there is an account to read — still opens in
// the language this device last used.
function loadPreferences() {
  if (typeof window === "undefined") {
    return { language: DEFAULT_LANGUAGE };
  }

  try {
    const parsed = JSON.parse(localStorage.getItem(PREFS_KEY) ?? "{}");
    return { language: typeof parsed.language === "string" ? parsed.language : DEFAULT_LANGUAGE };
  } catch {
    return { language: DEFAULT_LANGUAGE };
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

const preferencesSlice = createSlice({
  name: "preferences",
  initialState: loadPreferences(),
  reducers: {
    languageChanged(state, action) {
      state.language = action.payload;
    }
  }
});

const { sessionEstablished, userUpdated, signedOut } = authSlice.actions;
const { languageChanged } = preferencesSlice.actions;
const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    preferences: preferencesSlice.reducer
  }
});
store.subscribe(() => {
  if (typeof window === "undefined") return;

  const { auth, preferences } = store.getState();
  if (auth.token) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
  localStorage.setItem(PREFS_KEY, JSON.stringify(preferences));
});
export {
  languageChanged,
  sessionEstablished,
  signedOut,
  store,
  userUpdated
};
