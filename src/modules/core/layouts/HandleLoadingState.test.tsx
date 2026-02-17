import { render } from "@testing-library/react";
import HandleLoadingState from "./HandleLoadingState";

describe("HandleLoadingState", () => {
  it("cuando isLoading=true renderiza el loader por defecto", () => {
    const { getByText, queryByText } = render(
      <HandleLoadingState isLoading={true} areThereItems={false}>
        <div>Contenido</div>
      </HandleLoadingState>
    );

    expect(getByText("Cargando...")).toBeInTheDocument();

    expect(queryByText("No se han encontrado registros")).not.toBeInTheDocument();
    expect(queryByText("Contenido")).not.toBeInTheDocument();
  });

  it("cuando isLoading=true renderiza LoadingComponent custom si se envía", () => {
    const { getByText, queryByText } = render(
      <HandleLoadingState
        isLoading={true}
        areThereItems={false}
        LoadingComponent={<div>Loading custom</div>}
      >
        <div>Contenido</div>
      </HandleLoadingState>
    );

    expect(getByText("Loading custom")).toBeInTheDocument();
    expect(queryByText("Cargando...")).not.toBeInTheDocument();
  });

  it("cuando no está loading y no hay items muestra el mensaje default", () => {
    const { getByText, queryByText } = render(
      <HandleLoadingState isLoading={false} areThereItems={false}>
        <div>Contenido</div>
      </HandleLoadingState>
    );

    expect(getByText("No se han encontrado registros")).toBeInTheDocument();
    expect(queryByText("Contenido")).not.toBeInTheDocument();
    expect(queryByText("Cargando...")).not.toBeInTheDocument();
  });

  it("cuando no está loading y no hay items muestra noItemsLabel custom (string)", () => {
    const { getByText } = render(
      <HandleLoadingState
        isLoading={false}
        areThereItems={false}
        noItemsLabel="Sin resultados"
      >
        <div>Contenido</div>
      </HandleLoadingState>
    );

    expect(getByText("Sin resultados")).toBeInTheDocument();
  });

  it("cuando no está loading y no hay items muestra noItemsLabel custom (JSX)", () => {
    const { getByText } = render(
      <HandleLoadingState
        isLoading={false}
        areThereItems={false}
        noItemsLabel={<span>No items JSX</span>}
      >
        <div>Contenido</div>
      </HandleLoadingState>
    );

    expect(getByText("No items JSX")).toBeInTheDocument();
  });

  it("cuando no está loading y hay items renderiza children", () => {
    const { getByText, queryByText } = render(
      <HandleLoadingState isLoading={false} areThereItems={true}>
        <div>Contenido</div>
      </HandleLoadingState>
    );

    expect(getByText("Contenido")).toBeInTheDocument();
    expect(queryByText("No se han encontrado registros")).not.toBeInTheDocument();
    expect(queryByText("Cargando...")).not.toBeInTheDocument();
  });

  it("prioriza isLoading sobre areThereItems (si isLoading=true no muestra children)", () => {
    const { getByText, queryByText } = render(
      <HandleLoadingState isLoading={true} areThereItems={true}>
        <div>Contenido</div>
      </HandleLoadingState>
    );

    expect(getByText("Cargando...")).toBeInTheDocument();
    expect(queryByText("Contenido")).not.toBeInTheDocument();
  });
});
