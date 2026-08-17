import { useEffect, useState } from "react";

type PageInfo = {
  totalItems: number;
  totalPages: number;
};

type ApiResponse<T> = {
  data: {
    data: {
      result: T;
      pageInfo: PageInfo;
    };
  };
};

type ApiFunction<Payload, Result> = (
  payload: Payload | undefined,
  params: { page: number; perPage: number },
) => Promise<ApiResponse<Result>>;

type Meta<Payload> = {
  page: number;
  payload: Payload | any;
};

export function usePagination<Payload = any, Result = any>(
  apiPromise: ApiFunction<Payload, Result>,
  initialPayload?: Payload,
) {
  const [response, setResponse] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [meta, setMeta] = useState<Meta<Payload>>({
    page: 1,
    payload: initialPayload,
  });

  const [perPage, setPerPage] = useState(meta.payload?.perPage || 10);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchData = () => {
      setLoading(true);
      apiPromise(meta.payload, { page: meta.page, perPage })
        .then((res) => {
          if (res) {
            setResponse(res);
          } else {
            setResponse(null);
          }

          if (res.data?.data.pageInfo) {
            setTotalItems(res.data?.data.pageInfo.totalItems);
            setTotalPages(res.data?.data.pageInfo.totalPages);
          }

          setError("");
        })
        .catch((error: any) => {
          console.error(error);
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
        })
        .finally(() => {
          setLoading(false);
        });
    };

    fetchData();
  }, [meta, perPage, apiPromise]);

  return {
    response,
    loading,
    error,
    totalItems,
    totalPages,
    setPerPage,
    meta,
    setMeta,
    page: meta.page,
    setPage: (x: number) => {
      setMeta({ ...meta, page: x });
    },
    setPayload: (x: Payload) => {
      setMeta({ ...meta, payload: x });
    },
    setMetaKey: <K extends keyof Payload>(key: K, value: Payload[K]) => {
      setMeta((prev) => ({
        ...prev,
        payload: { ...(prev.payload || {}), [key]: value } as Payload,
      }));
    },
  };
}
