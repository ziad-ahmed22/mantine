import { Switch as MantineSwitch } from "@mantine/core";
import type { InputFieldT } from "../../../types/types";
import type { FormikProps } from "formik";
import type { ReactNode } from "react";

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

export default function Switch({ field, formik }: Props) {
  return (
    <MantineSwitch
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
      variant="filled"
      // onLabel={<></>}
      // offLabel={<></>}
      // thumbIcon={
      //   field.value ? (
      //     <Box c="main">
      //       <IconCheck size={12} />
      //     </Box>
      //   ) : (
      //     <Box c="error">
      //       <IconX size={12} />
      //     </Box>
      //   )
      // }
    />
  );
}
