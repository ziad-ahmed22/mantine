import type { InputFieldT } from "../../../types/types";
import { Box, Flex, Group, Image, Text } from "@mantine/core";
import { IconPhoto, IconX } from "@tabler/icons-react";
import {
  Dropzone,
  type FileWithPath,
  type FileRejection,
} from "@mantine/dropzone";
import { useEffect, useState } from "react";
import IconButton from "../../common/IconButton";
import type { FormikProps } from "formik";

const imageTypes = {
  "image/png": [".png"],
  "image/gif": [".gif"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/svg+xml": [".svg"],
  "image/webp": [".webp"],
  "image/avif": [".avif"],
  "image/heic": [".heic"],
  "image/heif": [".heif"],
};

const videoTypes = {
  "video/mp4": [".mp4"],
  "video/webm": [".webm"],
  "video/ogg": [".ogg"],
};

const isVideo = (file: any) => {
  if (typeof file === "string") {
    return file.match(/\.(mp4|webm|ogg)$/i);
  }
  return file?.type?.startsWith("video");
};

type Props = {
  field: InputFieldT;
  formik?: FormikProps<any>;
};

export default function ImageDropzone({ field, formik }: Props) {
  const [selectedFiles, setSelectedFiles] = useState<
    FileWithPath[] | FileWithPath | null
  >(null);
  const [inputError, setInputError] = useState<string | null>(null);
  const acceptTypes =
    field.mediaType === "image"
      ? imageTypes
      : field.mediaType === "video"
        ? videoTypes
        : { ...imageTypes, ...videoTypes };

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
      formik.setFieldValue(field.name, null);
    } else {
      field.onChange(null);
    }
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
      formik?.errors[field.name] &&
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
        accept={acceptTypes}
        onDrop={onDrop}
        onReject={onReject}
        multiple={field.isMulti}
        maxSize={5 * 1024 ** 2}
        mih={110}
        p={0}
        className={`${inputError ? "mantine-dropzone-input-error" : ""} ${
          field.isDisabled ? "cursor-not-allowed" : ""
        }`}
        disabled={field.isDisabled}
      >
        <Flex
          mih={110}
          align={"center"}
          justify={"center"}
          gap="xs"
          pos={"relative"}
          ps="sm"
          pe="xl"
          py={10}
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

          {/* {selectedFiles &&
            (Array.isArray(selectedFiles) ? (
              <Flex
                wrap={"wrap"}
                align={"center"}
                justify={"center"}
                gap={"sm"}
              >
                {selectedFiles.map((f, idx) => (
                  <Image
                    key={idx}
                    h={90}
                    w={90}
                    radius={"sm"}
                    src={typeof f === "object" ? URL.createObjectURL(f) : f}
                    onLoad={() =>
                      typeof f === "object" &&
                      URL.revokeObjectURL(URL.createObjectURL(f))
                    }
                  />
                ))}
              </Flex>
            ) : (
              <Image
                h={90}
                w={90}
                radius={"sm"}
                src={
                  typeof selectedFiles === "object"
                    ? URL.createObjectURL(selectedFiles)
                    : selectedFiles
                }
                onLoad={() =>
                  typeof selectedFiles === "object" &&
                  URL.revokeObjectURL(URL.createObjectURL(selectedFiles))
                }
              />
            ))} */}

          {selectedFiles &&
            (Array.isArray(selectedFiles) ? (
              <Flex
                wrap={"wrap"}
                align={"center"}
                justify={"center"}
                gap={"sm"}
              >
                {selectedFiles.map((f, idx) => {
                  const src =
                    typeof f === "object" ? URL.createObjectURL(f) : f;

                  return isVideo(f) ? (
                    <video
                      key={idx}
                      src={src}
                      height={90}
                      width={130}
                      autoPlay
                      muted
                      style={{ borderRadius: 6, objectFit: "cover" }}
                      onLoadedData={() => {
                        if (typeof f === "object") URL.revokeObjectURL(src);
                      }}
                    />
                  ) : (
                    <Image
                      key={idx}
                      h={90}
                      w={90}
                      radius={"sm"}
                      src={src}
                      onLoad={() => {
                        if (typeof f === "object") URL.revokeObjectURL(src);
                      }}
                    />
                  );
                })}
              </Flex>
            ) : (
              (() => {
                const src =
                  typeof selectedFiles === "object"
                    ? URL.createObjectURL(selectedFiles)
                    : selectedFiles;

                return isVideo(selectedFiles) ? (
                  <video
                    src={src}
                    height={90}
                    width={130}
                    autoPlay
                    muted
                    style={{ borderRadius: 6, objectFit: "cover" }}
                    onLoadedData={() => {
                      if (typeof selectedFiles === "object")
                        URL.revokeObjectURL(src);
                    }}
                  />
                ) : (
                  <Image
                    h={90}
                    w={90}
                    radius={"sm"}
                    src={src}
                    onLoad={() => {
                      if (typeof selectedFiles === "object")
                        URL.revokeObjectURL(src);
                    }}
                  />
                );
              })()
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

      {inputError && <Text className="mantine-input-error">{inputError}</Text>}
    </Box>
  );
}
