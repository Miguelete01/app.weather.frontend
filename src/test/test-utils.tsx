import React, { PropsWithChildren } from "react";
import { Provider } from "react-redux";
import { render, RenderOptions } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import { store as appStore } from "../store/store";
import type { AppStore } from "../store/store";
import { createTestStore, type TestPreloadedState } from "./test-store";

type ExtendedRenderOptions = Omit<RenderOptions, "wrapper"> & {
  route?: string;
  preloadedState?: TestPreloadedState;
  store?: AppStore;
};

export function renderWithProviders(
  ui: React.ReactElement,
  {
    route = "/",
    preloadedState,
    store = (preloadedState ? createTestStore(preloadedState) : createTestStore()) as unknown as AppStore,
    ...renderOptions
  }: ExtendedRenderOptions = {}
) {
  function Wrapper({ children }: PropsWithChildren) {
    return (
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
      </Provider>
    );
  }

  return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) };
}

export const renderWithAppStore = (ui: React.ReactElement, options?: Omit<ExtendedRenderOptions, "store" | "preloadedState">) =>
  renderWithProviders(ui, { ...options, store: appStore });