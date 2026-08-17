import { Select } from "@mantine/core";
import type { InputFieldT } from "../../../types/types";
import type { FormikProps } from "formik";
import type { ReactNode } from "react";

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

// =============================
// // Usage => State
// const [data, setData] = useState<any>({ test: null });
// useEffect(() => {
//   getAllUsersApi({}, {}).then(() => {
//     setData({
//       test: "2",
//     });
//   });
// }, []);
{
  /* <InputField
  field={{
    type: "select",
    label: "Test",
    name: "test",
    placeholder: "Enter your test",
    isRequired: true,
    isSearchable: true,
    value: data,
    onChange: (val: any) => setData((prev) => ({ ...prev, test: val })),
    options: [
      { label: "One", value: "1" },
      { label: "Two", value: "2" },
      { label: "Three", value: "3" },
      { label: "Four", value: "4" },
      { label: "Five", value: "5" },
    ],
  }}
/>; */
}
// =============================
// // Usage => Formik
// initialValues: {
//   ...formikInitialValues(FIELDS),
//   test: "2",
// },
// {
//   type: "select",
//   label: "Test",
//   name: "test",
//   placeholder: "Enter your test",
//   isRequired: true,
//   isSearchable: true,
//   options: [
//     { label: "One", value: "1" },
//     { label: "Two", value: "2" },
//     { label: "Three", value: "3" },
//     { label: "Four", value: "4" },
//     { label: "Five", value: "5" },
//   ],
// },
// =============================

export default function SelectInput({ field, formik }: Props) {
  return (
    <Select
      label={field.label}
      description={field.description}
      placeholder={field.placeholder}
      disabled={field.isDisabled}
      withAsterisk={field.isRequired}
      data={field.options}
      value={formik ? formik.values[field.name] : field.value[field.name]}
      onFocus={field.onFocus}
      onBlur={() =>
        formik ? formik?.setFieldTouched(field.name, true) : field.onBlur?.()
      }
      error={
        formik
          ? formik.touched[field.name] &&
            (formik.errors[field.name] as ReactNode)
          : field.error
      }
      onChange={(val) => {
        return formik
          ? formik?.setFieldValue(field.name, val)
          : field.onChange(val);
      }}
      autoSelectOnBlur={false}
      searchable={field.isSearchable}
      clearable
      allowDeselect={false}
      nothingFoundMessage="No data found"
      withCheckIcon
      withAlignedLabels={false}
      checkIconPosition="left"
      withScrollArea={false}
      styles={{ dropdown: { maxHeight: 200, overflowY: "auto" } }}
      comboboxProps={{
        transitionProps: { transition: "pop", duration: 200 },
      }}
      // onSearchChange={(val) => console.log(val)}
      // leftSectionPointerEvents="none"
      // leftSection={""}
      // rightSectionPointerEvents="none"
      // rightSection={""}
      // dropdownOpened={false}
      // onChange={(_val, op) => field.onChange(op)}
      // limit={10}
      // renderOption={(item) =><></>}
      // maxDropdownHeight={200}
    />
  );
}
