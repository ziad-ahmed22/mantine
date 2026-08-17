import type { InputFieldT } from "../../../types/types";
import { Box, Flex, Group, Text } from "@mantine/core";
import { IconPhoto, IconX } from "@tabler/icons-react";
import {
  Dropzone,
  type FileWithPath,
  type FileRejection,
} from "@mantine/dropzone";
import { useEffect, useState } from "react";
import IconButton from "../../common/IconButton";
import type { FormikProps } from "formik";

const fileAccept = {
  "application/zip": [".zip"],
  "application/x-rar-compressed": [".rar"],
  "application/x-7z-compressed": [".7z"],
  "text/csv": [".csv"],
  "application/pdf": [".pdf"],
  "application/msword": [".doc"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    ".docx",
  ],
  "application/vnd.ms-excel": [".xls"],
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
    ".xlsx",
  ],
  "application/vnd.ms-powerpoint": [".ppt"],
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": [
    ".pptx",
  ],
  "application/vnd.microsoft.portable-executable": [".exe"],
  "text/html": [".html", ".htm"],
  "text/plain": [".txt"],
};

const imageAccept = {
  "image/png": [".png"],
  "image/gif": [".gif"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/svg+xml": [".svg"],
  "image/webp": [".webp"],
  "image/avif": [".avif"],
  "image/heic": [".heic"],
  "image/heif": [".heif"],
  "video/mp4": [".mp4"],
};

const bothAccept = { ...fileAccept, ...imageAccept };

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

export default function FileInput({ field, formik }: Props) {
  const [selectedFiles, setSelectedFiles] = useState<
    FileWithPath[] | FileWithPath | null
  >(null);
  const [inputError, setInputError] = useState<string | null>(null);
  const accept =
    field.fileType === "image"
      ? imageAccept
      : field.fileType === "file"
        ? fileAccept
        : bothAccept;

  const onDrop = (files: FileWithPath[]) => {
    if (field.isMulti) {
      setSelectedFiles(files);
      if (formik) {
        formik?.setFieldTouched(field.name, true);
        formik.setFieldValue(field.name, files);
      } else {
        field.onFocus?.();
        field.onChange(files);
      }
    } else {
      setSelectedFiles(files[0]);
      if (formik) {
        formik?.setFieldTouched(field.name, true);
        formik.setFieldValue(field.name, files[0]);
      } else {
        field.onFocus?.();
        field.onChange(files[0]);
      }
    }
    setInputError(null);
  };

  const onReject = (files: FileRejection[]) => {
    if (!field.isMulti) {
      const err = files[0].errors[0].message || "file type not accepted";
      setInputError(err);
      setSelectedFiles(null);
      if (formik) {
        formik.setFieldError(field.name, err);
        formik.setFieldValue(field.name, null);
      }
    }
  };

  const handleRemoveAll = (e: any) => {
    e.stopPropagation();
    setSelectedFiles(null);
    if (formik) {
      if (field.isMulti) {
        formik.setFieldValue(field.name, []);
      } else {
        formik.setFieldValue(field.name, null);
      }
    } else {
      if (field.isMulti) {
        field.onChange([]);
      } else {
        field.onChange(null);
      }
    }
  };

  const handleDownload = () => {
    if (!selectedFiles) return;

    const filesArray = Array.isArray(selectedFiles)
      ? selectedFiles
      : [selectedFiles];

    const newWindow = window.open("", "_blank");

    if (!newWindow) return;

    filesArray.forEach((item, index) => {
      if (typeof item === "string") {
        setTimeout(() => {
          newWindow.location.href = item;
        }, index * 800);
      } else {
        const url = URL.createObjectURL(item);
        const a = document.createElement("a");
        a.href = url;
        a.download = item.name;
        a.click();
        URL.revokeObjectURL(url);
      }
    });
  };

  useEffect(() => {
    // On Edit
    if (
      (!field.isMulti && formik?.values[field.name]) ||
      (field.isMulti && formik?.values[field.name]?.length > 0)
    ) {
      setSelectedFiles(formik?.values[field.name]);
    }

    // Error
    if (
      formik &&
      formik.errors[field.name] &&
      formik.touched[field.name] &&
      !inputError
    ) {
      setInputError(formik.errors[field.name] as string);
    }
  }, [formik]);

  useEffect(() => {
    // On Edit
    if (
      (!field.isMulti && field?.value) ||
      (field.isMulti && field?.value?.[field.name]?.length > 0)
    ) {
      setSelectedFiles(field?.value[field.name]);
    }

    // Error
    if (field && field?.error) setInputError(field.error);
  }, [field]);

  return (
    <Box>
      <Flex direction={"column"}>
        <label className="mantine-input-label">
          {field.label}
          {field.isRequired && <span className="mantine-input-astike">*</span>}
        </label>
        {field.description && (
          <Text className="mantine-input-description">{field.description}</Text>
        )}
      </Flex>

      <Dropzone
        accept={accept}
        onDrop={onDrop}
        onReject={onReject}
        multiple={field.isMulti}
        maxSize={5 * 1024 ** 2}
        mih={36}
        p={0}
        className={`${inputError ? "mantine-dropzone-input-error" : ""} ${
          field.isDisabled ? "cursor-not-allowed" : ""
        }`}
        disabled={field.isDisabled}
      >
        <Flex
          mih={36}
          align={"center"}
          justify={"center"}
          gap="xs"
          pos={"relative"}
          ps="sm"
          pe="xl"
        >
          {selectedFiles && (
            <IconButton
              size="sm"
              disabled={field.isDisabled}
              icon={<IconX size={14} />}
              onClick={handleRemoveAll}
              variant="subtle"
              style={{
                position: "absolute",
                right: 6,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 10,
                pointerEvents: "auto",
              }}
            />
          )}

          {selectedFiles &&
            (Array.isArray(selectedFiles) ? (
              <>
                <Text size="sm">
                  {selectedFiles
                    .map((f, idx) => f.name || `file_${idx + 1}`)
                    .join(" , ")}
                </Text>
              </>
            ) : (
              <Text size="sm">{selectedFiles.name || "file"}</Text>
            ))}

          {!selectedFiles && (
            <>
              <Group c="gray.5">
                <IconPhoto size={16} />
              </Group>

              <Dropzone.Accept>
                <Text size="sm" c="gray.5">
                  Drag images here or click to select files
                </Text>
              </Dropzone.Accept>

              <Dropzone.Reject>
                <Text size="sm" c="gray.5">
                  File type not accepted
                </Text>
              </Dropzone.Reject>

              <Dropzone.Idle>
                <Text size="sm" c="gray.5">
                  Drag images here or click to select files
                </Text>
              </Dropzone.Idle>
            </>
          )}
        </Flex>
      </Dropzone>

      {(!field.isMulti && selectedFiles) ||
      (selectedFiles &&
        Array.isArray(selectedFiles) &&
        selectedFiles.length > 0) ? (
        <Flex justify={"end"}>
          <Text
            size="sm"
            fw={500}
            c="main"
            onClick={handleDownload}
            className="cursor-pointer"
          >
            downoad
          </Text>
        </Flex>
      ) : null}

      {inputError && <Text className="mantine-input-error">{inputError}</Text>}
    </Box>
  );
}
