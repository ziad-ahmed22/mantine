import { Flex, Radio } from "@mantine/core";
import type { InputFieldT } from "../../../types/types";
import type { FormikProps } from "formik";
import type { ReactNode } from "react";

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

export default function RadioGroup({ field, formik }: Props) {
  return (
    <Radio.Group
      name={field.name}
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
      value={formik ? formik?.values[field.name] : field.value[field.name]}
      onChange={(val) => {
        return formik
          ? formik?.setFieldValue(field.name, val)
          : field.onChange(val);
      }}
      color="main"
      variant="filled"
    >
      <Flex mt="xs" direction={field.direction || "row"} gap={"xl"} mb="sm">
        {field.options?.map((op) => (
          <Radio
            key={op.value}
            color="main"
            value={op.value}
            label={op.label}
          />
        ))}
      </Flex>
    </Radio.Group>
  );
}
