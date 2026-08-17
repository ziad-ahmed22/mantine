import { TextInput as MantineTextInput } from "@mantine/core";
import type { InputFieldT } from "../../../types/types";
import { IconAt, IconLink, type ReactNode } from "@tabler/icons-react";
import type { FormikProps } from "formik";

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

export default function TextInput({ field, formik }: Props) {
  return (
    <MantineTextInput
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
      leftSection={""}
      leftSectionPointerEvents="none"
      rightSection={
        field.type === "email" ? (
          <IconAt size={14} />
        ) : field.type === "url" ? (
          <IconLink size={14} />
        ) : (
          ""
        )
      }
      rightSectionPointerEvents="none"
    />
  );
}
