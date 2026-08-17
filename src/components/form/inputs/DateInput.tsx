import { DatePickerInput } from "@mantine/dates";
import type { InputFieldT } from "../../../types/types";
import { IconCalendarDue, type ReactNode } from "@tabler/icons-react";
import dayjs from "dayjs";
import type { FormikProps } from "formik";

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

export default function DateInput({ field, formik }: Props) {
  return (
    <DatePickerInput
      type={field.dateType || "default"}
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
          if (field.dateType === "range" && val && !val[0] && !val[1]) {
            return formik.setFieldValue(field.name, []);
          }
          return formik.setFieldValue(field.name, val);
        } else {
          if (field.dateType === "range" && val && !val[0] && !val[1]) {
            return field.onChange(null);
          }
          return field.onChange(val);
        }
      }}
      valueFormat="DD/MM/YYYY"
      clearable
      leftSection={""}
      leftSectionPointerEvents="none"
      rightSection={<IconCalendarDue size={16} />}
      rightSectionPointerEvents="none"
      presets={
        field.dateType === "default" || !field.dateType
          ? [
              {
                value: dayjs().subtract(1, "day").format("YYYY-MM-DD"),
                label: "Yesterday",
              },
              { value: dayjs().format("YYYY-MM-DD"), label: "Today" },
              {
                value: dayjs().add(1, "day").format("YYYY-MM-DD"),
                label: "Tomorrow",
              },
              {
                value: dayjs().add(1, "month").format("YYYY-MM-DD"),
                label: "Next month",
              },
              {
                value: dayjs().add(1, "year").format("YYYY-MM-DD"),
                label: "Next year",
              },
              {
                value: dayjs().subtract(1, "month").format("YYYY-MM-DD"),
                label: "Last month",
              },
              {
                value: dayjs().subtract(1, "year").format("YYYY-MM-DD"),
                label: "Last year",
              },
            ]
          : []
      }
    />
  );
}
