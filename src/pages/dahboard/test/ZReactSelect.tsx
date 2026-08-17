import "./z-reacr-select.css";
import closeIcon from "./close.svg";
import dropdownIcon from "./dropdown.svg";
import { useEffect, useRef, useState } from "react";

type OptionT = { label: string; value: string };
type ValueT = string | any[];

type Props = {
  value: ValueT;
  onChange: (value: ValueT) => void;
  options: OptionT[];
  isMulti?: boolean;
};

export default function ZReactSelect({
  value,
  onChange,
  options = [],
  isMulti = false,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<ValueT>(value || isMulti ? [] : "");
  const [search, setSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const clearRef = useRef<HTMLButtonElement>(null);
  const dropdownIconRef = useRef<HTMLButtonElement>(null);

  const openDropdown = () => setIsOpen(true);
  const closeDropdown = () => setIsOpen(false);
  const clearValue = () => setSelected("");

  const handleChange = (option: OptionT) => {
    if (isMulti) {
      const selectedArray = Array.isArray(selected) ? selected : [];
      if (selectedArray.includes(option.value)) {
        setSelected(selectedArray.filter((item) => item !== option.value));
      } else {
        setSelected([...selectedArray, option.value]);
      }
    } else {
      setSelected(option.value);
      closeDropdown();
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const handleClearSelectedValue = (item: any) => {
    setSelected((prevSelected) => {
      if (Array.isArray(prevSelected)) {
        return prevSelected.filter((i) => i !== item);
      }
      return "";
    });
  };

  useEffect(() => {
    onChange(selected);
  }, [selected]);

  useEffect(() => {
    window.addEventListener("click", (e) => {
      if (dropdownRef.current?.contains(e.target as Node)) {
        console.log("dropdownRef");
      } else if (
        inputRef.current?.contains(e.target as Node) ||
        dropdownIconRef.current?.contains(e.target as Node)
      ) {
        openDropdown();
      } else if (clearRef.current?.contains(e.target as Node)) {
        clearValue();
      } else {
        closeDropdown();
      }
    });
  }, []);

  return (
    <div className="z-dropdown-wrapper">
      <div className="z-dropdown-container">
        <label className="z-dropdown-label">
          Select <span className="z-dropdown-asterisk">*</span>
        </label>
        <p className="z-dropdown-description">description for react select</p>
        <div className="z-dropdown-box">
          {isMulti && Array.isArray(selected) && selected.length > 0 && (
            <div className="z-dropdown-values">
              {selected.map((item: any) => (
                <div key={item} className="z-dropdown-value">
                  {options.find((op) => op.value === item)?.label || ""}

                  <button
                    className="z-dropdown-value-clear"
                    onClick={() => handleClearSelectedValue(item)}
                  >
                    <img src={closeIcon} />
                  </button>
                </div>
              ))}
            </div>
          )}
          <input
            className="z-dropdown-input"
            type="text"
            placeholder="Select"
            value={
              isMulti
                ? search
                : options.find((op) => op.value === value)?.label || ""
            }
            ref={inputRef}
            onChange={handleSearch}
          />
          <div className="z-dropdown-end">
            <button className="z-dropdown-clear" ref={clearRef}>
              <img src={closeIcon} />
            </button>
            <button className="z-dropdown-post-icon" ref={dropdownIconRef}>
              <img src={dropdownIcon} />
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="z-dropdown-menu" ref={dropdownRef}>
          {options.map((op) => (
            <button
              key={op.value}
              className={`z-dropdown-item ${
                isMulti
                  ? selected.includes(op.value) && "active"
                  : op.value === selected && "active"
              }`}
              onClick={() => handleChange(op)}
            >
              {op.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
