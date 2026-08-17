import { Checkbox as MantineCheckbox } from "@mantine/core";
import type { InputFieldT } from "../../../types/types";
import type { FormikProps } from "formik";
import type { ReactNode } from "react";

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

export default function Checkbox({ field, formik }: Props) {
  return (
    <MantineCheckbox
      label={field.label}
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
      checked={formik ? formik?.values[field.name] : field.value[field.name]}
      onChange={(e) => {
        return formik
          ? formik?.setFieldValue(field.name, e.currentTarget.checked)
          : field.onChange(e.currentTarget.checked);
      }}
      color="main"
      indeterminate={false}
      variant="filled"
      // icon={({ indeterminate, ...others }) => {
      //   return indeterminate ? (
      //     <IconSquareRoundedMinusFilled {...others} />
      //   ) : (
      //     <IconShieldCheckFilled {...others} />
      //   );
      // }}
    />
  );
}
