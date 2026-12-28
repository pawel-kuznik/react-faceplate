import { useState } from "react";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FormField, FormFieldProps } from "./FormField";

/**
 *  A parent that re-renders each time the field value changes.
 */
function RerenderingParent(props: FormFieldProps) {

    const [ value, setValue ] = useState("");

    return (
        <>
            <FormField {...props} onChange={setValue} />
            <output>{value}</output>
        </>
    );
}

describe("FormField", () => {

    it.each([ "text", "textarea" ] as const)("should keep the %s input mounted and focused when typing re-renders the parent", async (type) => {

        const { getByRole } = render(<RerenderingParent label="Name" type={type} defaultValue="A" />);
        const input = getByRole("textbox");

        await userEvent.click(input);
        await userEvent.keyboard("bcd");

        expect(getByRole("textbox")).toBe(input);
        expect(input).toHaveFocus();
        expect(input).toHaveValue("Abcd");
        expect(getByRole("status")).toHaveTextContent("Abcd");
    });

    it("should keep the selected option when selecting re-renders the parent", async () => {

        const { getByRole } = render(
            <RerenderingParent label="Color" type="select" options={["red", "blue"]} labels={["Red", "Blue"]} defaultValue="red" />
        );
        const select = getByRole("combobox");

        await userEvent.selectOptions(select, "blue");

        expect(getByRole("combobox")).toBe(select);
        expect(select).toHaveValue("blue");
        expect(getByRole("status")).toHaveTextContent("blue");
    });

    it("should update the label and description without replacing the input", () => {

        const { getByRole, getByText, rerender } = render(<FormField label="Before" description="Old" />);
        const input = getByRole("textbox");

        rerender(<FormField label="After" description="New" />);

        expect(getByText("After")).toBeInTheDocument();
        expect(getByText("New")).toBeInTheDocument();
        expect(getByRole("textbox")).toBe(input);
    });
});
