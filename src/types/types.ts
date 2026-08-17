import type { ReactNode } from "react";

export type BreadcrumbT = { text: string; path: string };

export type SidebarLinkT = {
  text: string;
  icon: ReactNode;
  path: string;
  children?: SidebarLinkT[];
};

export type InputFieldT = {
  type:
    | "text"
    | "email"
    | "url"
    | "password"
    | "number"
    | "textarea"
    | "color"
    | "checkbox"
    | "checkbox-group"
    | "radio-group"
    | "switch"
    | "switch-group"
    | "date"
    | "datetime"
    | "time"
    | "month"
    | "year"
    | "file"
    | "image-dropzone"
    | "select"
    | "api-select"
    | "multi-select"
    | "multi-api-select";
  name: string;
  label: string;
  placeholder?: string;
  description?: string;
  value?: any;
  onChange?: any;
  onBlur?: any;
  onFocus?: any;
  isRequired?: boolean;
  isDisabled?: boolean;
  error?: string;
  min?: number;
  max?: number;
  options?: {
    label: string;
    value: any;
    disabled?: boolean;
  }[];
  direction?: "row" | "column";
  colWidth?: 12 | 9 | 6 | 3;
  isMulti?: boolean;
  isSearchable?: boolean;
  dateType?: "default" | "multiple" | "range";
  monthType?: "default" | "multiple" | "range";
  yearType?: "default" | "multiple" | "range";
  fileType?: "image" | "file" | "both";
  api?: any;
  apiResKey?: string;
  apiResSubKey?: string;
  apiSearchKey?: string;
  apiMeta?: any;
  mediaType?: "image" | "video" | "all";
  // showIf?: (v: any) => boolean;
};
