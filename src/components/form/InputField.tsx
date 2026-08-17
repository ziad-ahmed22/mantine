import type { InputFieldT } from "../../types/types";
import FileInput from "./inputs/FileInput";
import TextInput from "./inputs/TextInput";
import PasswordInput from "./inputs/PasswordInput";
import NumberInput from "./inputs/NumberInput";
import TextareaInput from "./inputs/TextareaInput";
import ColorInput from "./inputs/ColorInput";
import Switch from "./inputs/Switch";
import SwitchGroup from "./inputs/SwitchGroup";
import Checkbox from "./inputs/Checkbox";
import CheckboxGroup from "./inputs/CheckboxGroup";
import RadioGroup from "./inputs/RadioGroup";
import DateInput from "./inputs/DateInput";
import DateTimeInput from "./inputs/DateTimeInput";
import TimeInput from "./inputs/TimeInput";
import MonthInput from "./inputs/MonthInput";
import YearInput from "./inputs/YearInput";
import ImageDropzone from "./inputs/ImageDropzone";
import SelectInput from "./inputs/SelectInput";
import type { FormikProps } from "formik";
import ApiSelectInput from "./inputs/ApiSelectInput";
import MultiSelectInput from "./inputs/MultiSelectInput";
import MultiApiSelectInput from "./inputs/MultiApiSelectInput";

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

export default function InputField({ field, formik }: Props) {
  switch (field.type) {
    case "text":
    case "email":
    case "url":
      return <TextInput field={field} formik={formik} />;

    case "password":
      return <PasswordInput field={field} formik={formik} />;

    case "number":
      return <NumberInput field={field} formik={formik} />;

    case "textarea":
      return <TextareaInput field={field} formik={formik} />;

    case "color":
      return <ColorInput field={field} formik={formik} />;

    case "switch":
      return <Switch field={field} formik={formik} />;

    case "switch-group":
      return <SwitchGroup field={field} formik={formik} />;

    case "checkbox":
      return <Checkbox field={field} formik={formik} />;

    case "checkbox-group":
      return <CheckboxGroup field={field} formik={formik} />;

    case "radio-group":
      return <RadioGroup field={field} formik={formik} />;

    case "date":
      return <DateInput field={field} formik={formik} />;

    case "datetime":
      return <DateTimeInput field={field} formik={formik} />;

    case "time":
      return <TimeInput field={field} formik={formik} />;

    case "month":
      return <MonthInput field={field} formik={formik} />;

    case "year":
      return <YearInput field={field} formik={formik} />;

    case "file":
      return <FileInput field={field} formik={formik} />;

    case "image-dropzone":
      return <ImageDropzone field={field} formik={formik} />;

    case "select":
      return <SelectInput field={field} formik={formik} />;

    case "api-select":
      return <ApiSelectInput field={field} formik={formik} />;

    case "multi-select":
      return <MultiSelectInput field={field} formik={formik} />;

    case "multi-api-select":
      return <MultiApiSelectInput field={field} formik={formik} />;

    default:
      break;
  }
}
