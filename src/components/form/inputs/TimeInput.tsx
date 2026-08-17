import { TimeInput as MantineTimeInput } from "@mantine/dates";
import { useRef, type ReactNode } from "react";
import type { InputFieldT } from "../../../types/types";
import { ActionIcon } from "@mantine/core";
import { IconClock } from "@tabler/icons-react";
import type { FormikProps } from "formik";

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

export default function TimeInput({ field, formik }: Props) {
  const ref = useRef<HTMLInputElement>(null);

  return (
    <MantineTimeInput
      ref={ref}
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
      onChange={(e) => {
        return formik
          ? formik?.setFieldValue(field.name, e.currentTarget.value)
          : field.onChange(e.currentTarget.value);
      }}
      withSeconds={false}
      leftSection={""}
      rightSection={
        <ActionIcon
          variant="subtle"
          color="gray"
          onClick={() => ref.current?.showPicker()}
        >
          <IconClock size={16} />
        </ActionIcon>
      }
    />
  );
}
