import { MonthPickerInput } from "@mantine/dates";
import type { InputFieldT } from "../../../types/types";
import { IconCalendarDue, type ReactNode } from "@tabler/icons-react";
import type { FormikProps } from "formik";

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

export default function MonthInput({ field, formik }: Props) {
  return (
    <MonthPickerInput
      type={field.monthType || "default"}
      label={field.label}
      placeholder={field.placeholder}
      withAsterisk={field.isRequired}
      disabled={field.isDisabled}
      description={field.description}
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
      value={formik ? formik?.values[field.name] : field.value[field.name]}
      onChange={(val) => {
        if (formik) {
          formik.setFieldTouched(field.name, true);
          if (field.monthType === "range" && val && !val[0] && !val[1]) {
            return formik.setFieldValue(field.name, []);
          }
          return formik.setFieldValue(field.name, val);
        } else {
          if (field.monthType === "range" && val && !val[0] && !val[1]) {
            return field.onChange(null);
          }
          return field.onChange(val);
        }
      }}
      valueFormat="MMM YYYY"
      clearable
      leftSection={""}
      leftSectionPointerEvents="none"
      rightSection={<IconCalendarDue size={16} />}
      rightSectionPointerEvents="none"
    />
  );
}
