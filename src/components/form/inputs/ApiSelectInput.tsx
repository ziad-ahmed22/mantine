import { Select } from "@mantine/core";
import type { InputFieldT } from "../../../types/types";
import type { FormikProps } from "formik";
import { useEffect, useState, type ReactNode } from "react";
import { usePagination } from "../../../hooks/usePagination";
import { useDebounce } from "../../../hooks/useDebounce";
import ApiResHundlar from "../../common/ApiResHundlar";

type OptionT = {
  id: string | number;
  [key: string]: any;
};

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

// ================================
// // Usage => State
// const [data, setData] = useState<any>({ test: null });
// useEffect(() => {
//   getAllUsersApi({}, {}).then(() => {
//     setData({ test: "1", testInitialArr: [{ id: "1", name: "Applicant" }] });
//   });
// }, []);
// <InputField
//   field={{
//     type: "api-select",
//     label: "Test",
//     name: "test",
//     placeholder: "Enter your test",
//     isRequired: true,
//     api: getAllRolesApi,
//     apiResKey: "roles",
//     apiResSubKey: "name",
//     apiResSubKeyAr: "name",
//     apiSearchKey: "name",
//     apiMeta: { asd: "asd" },
//     value: data,
//     onChange: (val: any) => setData((prev) => ({ ...prev, test: val })),
//   }}
// />;
// ================================
// // Usage => Formik
//  initialValues: {
//   ...formikInitialValues(FIELDS),
//   test: "1", or null
//   testInitialArr: [{ id: "1", name: "Applicant" }],
// },
// {
//   type: "api-select",
//   label: "Test",
//   name: "test",
//   placeholder: "Enter your test",
//   isRequired: true,
//   api: getAllRolesApi,
//   apiResKey: "roles",
//   apiResSubKey: "name",
//   apiResSubKeyAr: "name",
//   apiSearchKey: "name",
//   apiMeta: { asd: "asd" }
// }
// ================================

export default function ApiSelectInput({ field, formik }: Props) {
  const [options, setOptions] = useState<OptionT[]>([]);

  const { response, error, setPayload } = usePagination(field.api, {
    perPage: 10,
    ...field.apiMeta,
  });

  // Set Options
  useEffect(() => {
    if (response) {
      const newOptions = response.data?.data?.[field.apiResKey as string] || [];
      setOptions([
        ...options,
        ...newOptions.filter(
          (o: OptionT) => !options.some((p) => p.id == o.id),
        ),
      ]);
    }
  }, [response]);

  // Set initial options
  useEffect(() => {
    if (formik) {
      if (formik.values?.[`${field.name}InitialArr`]) {
        setOptions([...options, ...formik.values[`${field.name}InitialArr`]]);
      }
    } else {
      if (field.value?.[`${field.name}InitialArr`]) {
        setOptions(
          [...options, ...field.value[`${field.name}InitialArr`]].filter(
            (o: OptionT) => !options.some((p) => p.id == o.id),
          ),
        );
      }
    }
  }, [
    field?.value?.[`${field.name}InitialArr`],
    formik?.values?.[`${field.name}InitialArr`],
  ]);

  const selectOptions =
    options.map((obj: OptionT) => ({
      ...obj,
      label: obj[field.apiResSubKey || "label"],
      value: String(obj.id),
    })) ?? [];

  // // Search
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  useEffect(() => {
    setPayload({
      ...field.apiMeta,
      [field.apiSearchKey || "search"]: debouncedQuery,
    });
  }, [debouncedQuery]);

  return (
    <>
      <ApiResHundlar error={error} />

      {!error && (
        <Select
          label={field.label}
          description={field.description}
          placeholder={field.placeholder}
          disabled={field.isDisabled}
          withAsterisk={field.isRequired}
          data={selectOptions}
          onFocus={field.onFocus}
          onBlur={() =>
            formik
              ? formik?.setFieldTouched(field.name, true)
              : field.onBlur?.()
          }
          error={
            formik
              ? formik.touched[field.name] &&
                (formik.errors[field.name] as ReactNode)
              : field.error
          }
          value={formik ? formik.values[field.name] : field.value[field.name]}
          onChange={(val) => {
            return formik
              ? formik?.setFieldValue(field.name, val)
              : field.onChange(val);
          }}
          onSearchChange={(val) => setQuery(val)}
          autoSelectOnBlur={false}
          searchable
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
          // onKeyUp={(e) => setQuery(e.currentTarget.value)}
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
      )}
    </>
  );
}
