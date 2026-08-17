import { useState } from "react";

type Payload = {
  type: "id" | "data" | "id-data";
  id?: any;
  data?: any;
};

type Props = {
  api: any;
  onSuccess?: (p: any) => any;
  onError?: (p: any) => any;
};

export const useResponse = ({ api, onSuccess, onError }: Props) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function hitApi(payload: Payload) {
    if (payload) {
      setLoading(true);
      setError("");

      let prom = null;

      if (payload.type === "id") {
        prom = api(payload.id);
      } else if (payload.type === "data") {
        prom = api(payload.data);
      } else {
        prom = api(payload.id, payload.data);
      }

      prom
        .then(({ data }: any) => {
          setSuccess(true);
          onSuccess?.(data);
          setLoading(false);
          setError("");
        })
        .catch((error: any) => {
          console.error(error);

          onError?.(error);
          setSuccess(false);
          setLoading(false);

          const res = error.response;

          if (res) {
            const errMsg = res.data.errors
              ? res.data.errors[0]
              : Array.isArray(res.data.message)
              ? res.data.message[0]
              : res.data.message || "Something went wrong";

            setError(errMsg);
          }
        });
    }
  }

  return {
    loading,
    error,
    success,
    setLoading,
    setError,
    setSuccess,
    hitApi,
  };
};
