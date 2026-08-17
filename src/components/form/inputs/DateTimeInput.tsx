import { DateTimePicker } from "@mantine/dates";
import type { InputFieldT } from "../../../types/types";
import { IconCalendarDue, type ReactNode } from "@tabler/icons-react";
import dayjs from "dayjs";
import type { FormikProps } from "formik";

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

export default function DateTimeInput({ field, formik }: Props) {
  return (
    <DateTimePicker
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
          formik?.setFieldValue(field.name, val);
        } else {
          field.onChange(val);
        }
      }}
      withSeconds={false}
      valueFormat="DD/MM/YYYY hh:mm A"
      clearable
      timePickerProps={{
        withDropdown: true,
        popoverProps: { withinPortal: false },
        format: "12h",
      }}
      leftSection={""}
      leftSectionPointerEvents="none"
      rightSection={<IconCalendarDue size={16} />}
      rightSectionPointerEvents="none"
      presets={[
        {
          value: dayjs().subtract(1, "day").format("YYYY-MM-DD HH:mm:ss"),
          label: "Yesterday",
        },
        { value: dayjs().format("YYYY-MM-DD HH:mm:ss"), label: "Today" },
        {
          value: dayjs().add(1, "day").format("YYYY-MM-DD HH:mm:ss"),
          label: "Tomorrow",
        },
        {
          value: dayjs().add(1, "month").format("YYYY-MM-DD HH:mm:ss"),
          label: "Next month",
        },
        {
          value: dayjs().add(1, "year").format("YYYY-MM-DD HH:mm:ss"),
          label: "Next year",
        },
        {
          value: dayjs().subtract(1, "month").format("YYYY-MM-DD HH:mm:ss"),
          label: "Last month",
        },
        {
          value: dayjs().subtract(1, "year").format("YYYY-MM-DD HH:mm:ss"),
          label: "Last year",
        },
      ]}
    />
  );
}
