import { useEffect, useState } from "react";

type Props = {
  api: any;
  id: number | string | undefined;
  onSuccess?: (res: any) => any;
  onError?: (err: any) => any;
};

export const useGetInstence = ({ api, id, onSuccess, onError }: Props) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [refetch, setRefetch] = useState(false);

  const refetchInstance = () => setRefetch(!refetch);

  useEffect(() => {
    const fetchInstence = () => {
      setLoading(true);
      setError("");
      setSuccess(false);

      api(id)
        .then((res: any) => {
          onSuccess?.(res);
          setSuccess(true);
          setLoading(false);
        })
        .catch((error: any) => {
          console.error(error);

          onError?.(error);
          setLoading(false);
          setSuccess(false);

          const res = error.response;

          const errMsg = res.data.errors
            ? res.data.errors[0]
            : Array.isArray(res.data.message)
            ? res.data.message[0]
            : res.data.message || "Something went wrong";

          setError(errMsg);
        });
    };

    if (id) fetchInstence();
  }, [id, refetch]);

  return {
    instenceSuccess: success,
    instenceLoading: loading,
    instenceError: error,
    refetchInstance,
  };
};
