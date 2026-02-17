import { render } from "@testing-library/react";
import EmptyCityInfo from "./EmptyCityInfo";

describe("EmptyCityInfo", () => {
  it("muestra el mensaje de no información del clima", () => {
    const { getByText } = render(<EmptyCityInfo />);

    expect(
      getByText("No se ha encontrado información del clima")
    ).toBeInTheDocument();
  });

  it("renderiza la imagen con alt correcto", () => {
    const { getByAltText } = render(<EmptyCityInfo />);

    const img = getByAltText("No weather info");

    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src");
  });
});