import type { InputFieldT } from "../types/types";

export const formikInitialValues = (fields: InputFieldT[]) => {
  return fields.reduce((acc: any, field) => {
    if (field.type === "checkbox" || field.type === "switch") {
      acc[field.name] = false;
    } else if (
      field.type === "checkbox-group" ||
      field.type === "switch-group" ||
      (field.type === "date" &&
        (field.dateType === "multiple" || field.dateType === "range")) ||
      (field.type === "month" &&
        (field.monthType === "multiple" || field.monthType === "range")) ||
      (field.type === "year" &&
        (field.yearType === "multiple" || field.yearType === "range")) ||
      field.type === "multi-select" ||
      field.type === "multi-api-select" ||
      (field.type === "image-dropzone" && field.isMulti) ||
      (field.type === "file" && field.isMulti)
    ) {
      acc[field.name] = [];
    } else if (
      (field.type === "date" &&
        (field.dateType === "default" || !field.dateType)) ||
      (field.type === "month" &&
        (field.monthType === "default" || !field.monthType)) ||
      (field.type === "year" &&
        (field.yearType === "default" || !field.yearType)) ||
      field.type === "datetime" ||
      field.type === "file" ||
      field.type === "image-dropzone" ||
      field.type === "select" ||
      field.type === "api-select"
    ) {
      acc[field.name] = null;
    } else {
      acc[field.name] = "";
    }
    return acc;
  }, {});
};
