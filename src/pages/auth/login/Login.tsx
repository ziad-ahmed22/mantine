import InputField from "../../../components/form/InputField";
import { useResponse } from "../../../hooks/useResponse";
import { loginApi } from "../../../apis/auth";
import MainButton from "../../../components/common/MainButton";
import { useLocation, useNavigate } from "react-router-dom";
import { Divider, Flex, Grid, Paper, Title } from "@mantine/core";
import useValidationSchema from "../../../validation/useValidationSchema";
import { FIELDS } from "./CONSTANT";
import { useFormik } from "formik";
import { formikInitialValues } from "../../../utils/formInitialValues";
import { getAllRolesApi } from "../../../apis/roles";
import { useEffect, useState } from "react";
import { getAllUsersApi } from "../../../apis/users";
import type { InputFieldT } from "../../../types/types";

export default function Login() {
  const { loginSchema } = useValidationSchema();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname;

  const { hitApi, loading } = useResponse({
    api: loginApi,
    onSuccess: (res) => {
      const permissions = res.data.user.role.permissions.map(
        (p: { name: string; token: string }) => p.token,
      );

      localStorage.setItem("auth", JSON.stringify(true));
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("email", res.data.user.email);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("permissions", JSON.stringify(permissions));

      navigate(from || "/", { replace: true });
    },
  });

  // /////////////////////

  // const formik = useFormik({
  //   enableReinitialize: true,
  //   // initialValues: {
  //   //   email: localStorage.getItem("email") || "",
  //   //   password: "",
  //   //   test: [],
  //   // },
  //   initialValues: {
  //     ...formikInitialValues(FIELDS),
  //     // ...data,
  //     // test: ["1"],
  //     // testInitialArr: [{ id: "1", name: "Applicant" }],
  //     // test: ["22"],
  //     // testInitialArr: [{ id: "22", name: "role 22" }],
  //   },
  //   validationSchema: loginSchema,
  //   onSubmit: (values: any) => {
  //     console.log("values", values);
  //     // hitApi({ type: "data", data: values });
  //   },
  // });
  // console.log(formik.errors);
  // console.log(formik.touched);

  // const [data, setData] = useState<any>({ state: "" });
  // console.log("state", data);
  // useEffect(() => {
  //   // setData({
  //   //   state: "s",
  //   // });
  // }, []);

  // console.log("values", formik.values);
  // console.log("error", formik.errors);

  // console.log("data", data);
  // useEffect(() => {
  //   getAllUsersApi({}, {}).then(() => {
  //     // setData({
  //     //   // "api-select": "23",
  //     //   "api-select": "1",
  //     //   "api-selectInitialArr": [{ id: "1", name: "Super Admin" }],
  //     // });
  //     // setData({
  //     //   "multi-api-select": ["1"],
  //     //   "multi-api-selectInitialArr": [{ id: "1", name: "Super Admin" }],
  //     // });
  //     // setData({
  //     //   test: ["22"],
  //     //   testInitialArr: [{ id: "22", name: "role 22" }],
  //     // });
  //     // text, email, url, password, number, textarea, color, switch, switch-group, checkbox, checkbox-group, radio-group, date, datetime,
  //     //  time, month, year, file, file-multi, image-dropzone, image-dropzone-multi, select, multi-select, api-select, multi-api-select
  //     // setData({
  //     //   text: "asd",
  //     //   email: "asd@gmail.com",
  //     //   url: "https://asd.com",
  //     //   password: "123",
  //     //   number: "5",
  //     //   textarea: "asd",
  //     //   color: "#ff0000",
  //     //   switch: true,
  //     //   "switch-group": ["1"],
  //     //   checkbox: true,
  //     //   "checkbox-group": ["1"],
  //     //   "radio-group": "1",
  //     //   date: "2023-01-01",
  //     //   datetime: "2023-01-01T00:00:00",
  //     //   time: "12:00",
  //     //   month: "2023-01",
  //     //   year: "2023",
  //     //   file: fileUrl,
  //     //   "file-multi": [fileUrl, fileUrl],
  //     //   "image-dropzone": imageUrl,
  //     //   "image-dropzone-multi": [imageUrl, imageUrl],
  //     // select: "1",
  //     //   "multi-select": ["1", "2"],
  //     // "api-select": "1",
  //     //   "multi-api-select": ["1", "2"],
  //     // });
  //   });
  //   // setData({
  //   //   asd: "s",
  //   // });
  // }, []);

  // State

  const imageUrl =
    "https://epsilonstorage1.nyc3.digitaloceanspaces.com/stg/fec/files/4e9a1b60-01ca-11f1-9919-3149cee435c1.jpg";
  const fileUrl =
    "https://epsilonstorage1.nyc3.digitaloceanspaces.com/stg/fec/files/df22e9c0-0763-11f1-a6f8-61f0bc481717.pdf";

  const [errors, setErrors] = useState<any>({});
  const [touched, setTouched] = useState<any>({});
  const [data, setData] = useState<any>({
    text: "",
    email: "",
    url: "",
    password: "",
    number: "",
    textarea: "",
    color: "",
    switch: false,
    "switch-group": [],
    checkbox: false,
    "checkbox-group": [],
    "radio-group": "",
    date: null,
    datetime: "",
    time: "",
    month: null,
    year: null,
    // file: "",
    // "file-multi": [],
    // "image-dropzone": "",
    // "image-dropzone-multi": [],
    // select: "",
    // "multi-select": [],
    // "api-select": "",
    // "multi-api-select": [],
  });

  const handleValidation = (data: any, touched: any, validateAll = false) => {
    let isError = false;
    const newErrors: any = {};

    for (const key in data) {
      const value = data[key];
      const shouldValidate = validateAll || touched[key];

      if (!shouldValidate) continue;

      if (!value || (Array.isArray(value) && value.length === 0)) {
        newErrors[key] = `${key} is required`;
        isError = true;
      } else {
        newErrors[key] = "";
      }
    }

    setErrors((prev: any) => ({ ...prev, ...newErrors }));
    return isError;
  };

  const handleChange = (val: any, f: InputFieldT) => {
    const updatedTouched = { ...touched, [f.name]: true };
    setTouched(updatedTouched);
    const updatedData = { ...data, [f.name]: val };
    setData(updatedData);
    handleValidation(updatedData, updatedTouched);
  };

  const handleFocus = (f: InputFieldT) => {
    setTouched((prev: any) => ({ ...prev, [f.name]: true }));
  };

  const handleBlur = () => {
    handleValidation(data, touched);
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const isErrr = handleValidation(data, touched, true);
    if (isErrr) return;
    console.log(data);
  };

  return (
    <Flex mih="100vh" align="center" justify="center" bg="main">
      <Paper shadow="xs" withBorder maw={"100%"} w={"97%"} my={"md"} p={"md"}>
        <Title order={6} mb="sm">
          Enter your credentials to login
        </Title>

        <Divider mb={"md"} />

        {/* <form onSubmit={formik.handleSubmit}> */}
        <form onSubmit={handleSubmit}>
          <Grid mb="xl">
            {FIELDS.map((f) => (
              <Grid.Col key={f.name} span={6}>
                {/* <InputField key={f.name} field={f} formik={formik} /> */}
                <InputField
                  key={f.name}
                  field={{
                    ...f,
                    value: data,
                    onChange: (val: any) => handleChange(val, f),
                    error: errors[f.name],
                    onFocus: () => handleFocus(f),
                    onBlur: () => handleBlur(),
                  }}
                />
              </Grid.Col>
            ))}
          </Grid>

          <MainButton loading={loading} type="submit" />
        </form>
      </Paper>
    </Flex>
  );
}
