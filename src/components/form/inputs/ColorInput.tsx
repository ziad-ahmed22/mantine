import { ColorInput as MantineColorInput } from "@mantine/core";
import type { InputFieldT } from "../../../types/types";
import type { FormikProps } from "formik";
import type { ReactNode } from "react";

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

const swatches = [
  "#FF0000",
  "#008000",
  "#0000FF",
  "#FFFF00",
  "#000000",
  "#FFFFFF",
  "#800080",
  "#FFC0CB",
  "#FFA500",
  "#00FFFF",
  "#008080",
  "#808080",
  "#FF00FF",
  "#FF6347",
];

export default function ColorInput({ field, formik }: Props) {
  return (
    <MantineColorInput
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
      format="hex"
      fixOnBlur={true}
      onChangeEnd={() => {}}
      disallowInput={false}
      swatches={swatches}
      swatchesPerRow={7}
      withPicker={true}
      closeOnColorSwatchClick={false}
      withEyeDropper={true}
      // eyeDropperIcon={}
      leftSection={""}
      rightSection={""}
    />
  );
}
