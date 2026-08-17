import { Textarea } from "@mantine/core";
import type { InputFieldT } from "../../../types/types";
import type { FormikProps } from "formik";
import type { ReactNode } from "react";

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

export default function TextareaInput({ field, formik }: Props) {
  return (
    <Textarea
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
      autosize
      minRows={4}
      maxRows={4}
      resize="none"
    />
  );
}
