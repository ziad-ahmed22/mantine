import { useEffect, useState } from "react";
import { useApp } from "../../../hooks/useApp";
import InputField from "../../../components/form/InputField";

export default function AddUser() {
  const { setBreadcrumbData } = useApp();

  useEffect(() => {
    setBreadcrumbData([
      { text: "users", path: "/users" },
      { text: "add user", path: "/add" },
    ]);
  }, []);

  const [field, setField] = useState("");
  console.log(field);

  return (
    <div>
      <InputField
        field={{
          type: "password",
          name: "asd",
          label: "asd",
          placeholder: "asd",
          description: "description",
          value: "",
          onChange: () => {},
          isRequired: true,
          // isDisabled: true,
          // error: "asd",
        }}
      />
      <br />

      <InputField
        field={{
          type: "fixed-select",
          // fileType: "both",
          name: "field",
          label: "Field",
          placeholder: "Field",
          description: "description",
          value: field,
          onChange: (val: string) => setField(val),
          isRequired: true,
          // isDisabled: true,
          error: "",
          // isMulti: true,
          options: [
            { label: "One", value: "1" },
            { label: "Two", value: "2" },
            { label: "Three", value: "3" },
            { label: "Four", value: "4" },
            { label: "Five", value: "5" },
            { label: "Six", value: "6" },
            { label: "Seven", value: "7" },
            { label: "Eight", value: "8" },
            { label: "Nine", value: "9" },
            { label: "Ten", value: "10" },
            { label: "Eleven", value: "11" },
            { label: "Twelve", value: "12" },
            { label: "Thirteen", value: "13" },
          ],
          isSearchable: true,
          // direction: "column",
          // yearType: "range",
        }}
      />
    </div>
  );
}
