import { render } from "@testing-library/react";
import BasicLoader from "./BasicLoader";

describe("BasicLoader", () => {
  it("renderiza el texto de carga", () => {
    const { getByText } = render(<BasicLoader />);

    expect(getByText("Cargando...")).toBeInTheDocument();
  });

  it("renderiza el CircularProgress", () => {
    const { getByRole } = render(<BasicLoader />);

    expect(getByRole("progressbar")).toBeInTheDocument();
  });
});