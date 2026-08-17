import { useEffect, useState, useRef } from "react";

export function useScrollPagination(
  apiPromise: any,
  responseKey: string,
  payload: any = null
) {
  const [response, setResponse] = useState<any>({});
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [meta, setMeta] = useState({ page: 1, payload: payload });

  const [perPage, setPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const containerRef = useRef<HTMLDivElement>(null);
  const [updateRef, setUpdateRef] = useState(false); // if the containerRef isn't in the page like dropdown

  useEffect(() => {
    const currentRef = containerRef.current;

    const loadMoreData = () => {
      if (!currentRef || loading || meta.page >= totalPages) return null;

      const { scrollTop, scrollHeight, clientHeight } = currentRef;

      if (scrollTop + clientHeight >= scrollHeight - 100) {
        setMeta((prevMeta) => ({
          ...prevMeta,
          page: prevMeta.page + 1,
        }));
      }
    };

    if (currentRef) currentRef.addEventListener("scroll", loadMoreData);

    return () => {
      if (currentRef) currentRef.removeEventListener("scroll", loadMoreData);
    };
  }, [updateRef, loading, containerRef]);

  useEffect(() => {
    const fetchData = () => {
      setLoading(true);
      apiPromise(meta.payload, { page: meta.page, perPage })
        .then((res: any) => {
          if (res) {
            setResponse(res);

            setData((prevResponse) =>
              meta.page === 1
                ? res.data.data[responseKey]
                : [...prevResponse, ...res.data.data[responseKey]]
            );
          } else {
            setResponse({});
            setData([]);
          }
          if (res.data.data.pageInfo) {
            setTotalItems(res.data.data.pageInfo.totalItems);
            setTotalPages(res.data.data.pageInfo.totalPages);
          }
          setLoading(false);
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
        });
    };

    fetchData();
  }, [meta, perPage]);

  return {
    containerRef,
    setUpdateRef,
    data,
    response,
    loading,
    error,
    totalItems,
    totalPages,
    setPerPage,
    meta,
    setMeta,
    page: meta.page,
    setPage: (x: any) => {
      setMeta({ ...meta, page: x });
    },
    setPayload: (x: any) => {
      setMeta({ ...meta, payload: x });
    },
    setMetaKey: (key: any, value: any) => {
      setMeta({ ...meta, payload: { ...meta.payload, [key]: value } });
    },
  };
}
