import * as Yup from "yup";

// text, email, url, password, number, textarea, color, switch, switch-group, checkbox, checkbox-group, radio-group, date, datetime,
//  time, month, year, file, file-multi, image-dropzone, image-dropzone-multi, select, multi-select, api-select, multi-api-select

const useValidationSchema = () => {
  const loginSchema = Yup.object({
    // email: Yup.string()
    //   .email("invalid email address")
    //   .required("email is required"),
    // password: Yup.string().required("password is required"),
    // asd: Yup.string().required("asd is required"),
    // text: Yup.string().required("text is required"),
    // email: Yup.string()
    //   .email("invalid email address")
    //   .required("email is required"),
    // url: Yup.string().url("invalid url").required("url is required"),
    // password: Yup.string().required("password is required"),
    // number: Yup.number().required("number is required"),
    // textarea: Yup.string().required("textarea is required"),
    // color: Yup.string().required("color is required"),
    // switch: Yup.boolean().oneOf([true], "switch must be on"),
    // "switch-group": Yup.array().min(1, "at least one switch must be on"),
    // checkbox: Yup.boolean().oneOf([true], "checkbox must be checked"),
    // "checkbox-group": Yup.array().min(
    //   1,
    //   "at least one checkbox must be checked",
    // ),
    // "radio-group": Yup.string().required("radio is required"),
    // date: Yup.date().required("date is required"),
    // datetime: Yup.date().required("datetime is required"),
    // time: Yup.string().required("time is required"),
    // month: Yup.string().required("month is required"),
    // year: Yup.string().required("year is required"),
    // file: Yup.mixed().required("file is required"),
    // "file-multi": Yup.array().min(1, "at least one file must be uploaded"),
    // "image-dropzone": Yup.mixed().required("image is required"),
    // "image-dropzone-multi": Yup.array().min(
    //   1,
    //   "at least one image must be uploaded",
    // ),
    // select: Yup.string().required("select is required"),
    // "multi-select": Yup.array().min(1, "at least one option must be selected"),
    // "api-select": Yup.string().required("api select is required"),
    // "multi-api-select": Yup.array().min(
    //   1,
    //   "at least one option must be selected",
    // ),
  });

  return {
    loginSchema,
  };
};

export default useValidationSchema;
