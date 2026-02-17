import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "../store/rootReducer";

export type TestPreloadedState = Parameters<typeof rootReducer>[0];

export function createTestStore(preloadedState?: TestPreloadedState) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
  });
}

export type TestStore = ReturnType<typeof createTestStore>;
export type TestDispatch = TestStore["dispatch"];
export type TestState = ReturnType<TestStore["getState"]>;
