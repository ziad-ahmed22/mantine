import { NumberInput as MantineNumberInput } from "@mantine/core";
import type { InputFieldT } from "../../../types/types";
import type { FormikProps } from "formik";
import type { ReactNode } from "react";

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

export default function NumberInput({ field, formik }: Props) {
  return (
    <MantineNumberInput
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
        return formik
          ? formik?.setFieldValue(field.name, val)
          : field.onChange(val);
      }}
      min={field.min}
      max={field.max}
      allowDecimal={true}
      decimalScale={2}
      decimalSeparator="."
      thousandSeparator=","
      leftSection={""}
      rightSection={""}
      hideControls={false}
      stepHoldDelay={500}
      stepHoldInterval={20}
      step={1}
    />
  );
}
