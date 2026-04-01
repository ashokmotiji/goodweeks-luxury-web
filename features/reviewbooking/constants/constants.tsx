import { SelectionOption } from "@/components/form/Selection";
import { GroupBase, StylesConfig } from "react-select";

export const defaultStyles: StylesConfig<SelectionOption, boolean, GroupBase<SelectionOption>> = {
    control: (base, state) => ({
        ...base,
        border: "1px solid #999999",
        borderRadius: "8px",
        padding: "2px 8px",
        minHeight: "45.6px",
        backgroundColor: "#ffffff",
        boxShadow: "none",
        "&:hover": {
            borderColor: "#374151",
        },
    }),
    valueContainer: (base) => ({
        ...base,
        padding: "0 4px",
    }),
    placeholder: (base) => ({
        ...base,
        color: "#9ca3af",
        fontSize: "14px",
    }),
    input: (base) => ({
        ...base,
        color: "#1f2937",
        fontSize: "14px",
        margin: "0",
        padding: "0",
    }),
    singleValue: (base) => ({
        ...base,
        color: "#1f2937",
        fontSize: "14px",
        width: "40px",
    }),
    multiValue: (base) => ({
        ...base,
        backgroundColor: "#000000",
        borderRadius: "4px",
        margin: "2px",
    }),
    multiValueLabel: (base) => ({
        ...base,
        color: "#ffffff",
        fontSize: "13px",
        padding: "2px 6px",
    }),
    multiValueRemove: (base) => ({
        ...base,
        color: "#ffffff",
        borderRadius: "0 4px 4px 0",
        "&:hover": {
            backgroundColor: "#374151",
            color: "#ffffff",
        },
    }),
    option: (base, state) => ({
        ...base,
        backgroundColor: state.isSelected
            ? "#000000"
            : state.isFocused
                ? "#f3f4f6"
                : "#ffffff",
        color: state.isSelected ? "#ffffff" : "#1f2937",
        fontSize: "14px",
        padding: "10px 16px",
        cursor: state.isDisabled ? "not-allowed" : "pointer",
        opacity: state.isDisabled ? 0.5 : 1,
        "&:active": {
            backgroundColor: state.isSelected ? "#000000" : "#e5e7eb",
        },
    }),
    menu: (base) => ({
        ...base,
        borderRadius: "8px",
        border: "1px solid #e5e7eb",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
        marginTop: "4px",
        zIndex: 1050,
    }),
    menuList: (base) => ({
        ...base,
        borderRadius: "8px",
        padding: "4px 0",
    }),
    noOptionsMessage: (base) => ({
        ...base,
        color: "#9ca3af",
        fontSize: "14px",
        padding: "12px 16px",
    }),
    indicatorSeparator: () => ({
        display: "none",
    }),
    dropdownIndicator: (base, state) => ({
        ...base,
        color: "#9ca3af",
        padding: "0px",
        transform: state.selectProps.menuIsOpen ? "rotate(180deg)" : "rotate(0deg)",
        transition: "transform 0.2s ease",
        "&:hover": {
            color: "#6b7280",
        },
    }),
    clearIndicator: (base) => ({
        ...base,
        color: "#9ca3af",
        padding: "6px",
        "&:hover": {
            color: "#6b7280",
        },
    }),


};