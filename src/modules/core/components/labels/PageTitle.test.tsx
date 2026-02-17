import { render } from "@testing-library/react";
import PageTitle from "./PageTitle";
import { FaCloudSun } from "react-icons/fa";

describe("PageTitle", () => {
  it("renderiza el título", () => {
    const { getByText } = render(<PageTitle title="Clima" />);
    expect(getByText("Clima")).toBeInTheDocument();
  });

  it("no renderiza subtitle si no se envía", () => {
    const { queryByText } = render(<PageTitle title="Clima" />);
    expect(queryByText("Detalles")).not.toBeInTheDocument();
  });

  it("renderiza subtitle cuando se envía", () => {
    const { getByText } = render(
      <PageTitle title="Clima" subtitle="Detalles" />
    );
    expect(getByText("Detalles")).toBeInTheDocument();
  });

  it("no renderiza icono si no se envía", () => {
    const { container } = render(<PageTitle title="Clima" />);
    expect(container.querySelector("svg")).not.toBeInTheDocument();
  });

  it("renderiza icono cuando se envía", () => {
    const { container } = render(
      <PageTitle title="Clima" Icon={FaCloudSun} />
    );
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("no renderiza Action si no se envía", () => {
    const { queryByRole } = render(<PageTitle title="Clima" />);
    expect(queryByRole("button", { name: /refresh/i })).not.toBeInTheDocument();
  });

  it("renderiza Action cuando se envía", () => {
    const action = <button type="button">Refresh</button>;

    const { getByRole } = render(
      <PageTitle title="Clima" Action={action} />
    );

    expect(getByRole("button", { name: "Refresh" })).toBeInTheDocument();
  });
});