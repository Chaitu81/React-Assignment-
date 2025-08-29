import { useState } from "react";

type InputFieldProps = {
  label: string;
  placeholder?: string;
  helperText?: string;
};

export const InputField = ({ label, placeholder, helperText }: InputFieldProps) => {
  const [value, setValue] = useState("");

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow mb-6">
      <label className="block mb-2 font-medium">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full border rounded-lg p-2 bg-white dark:bg-gray-700 dark:text-white dark:border-gray-600"
      />
      {helperText && (
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          {helperText}
        </p>
      )}
      {value && (
        <p className="mt-4 text-green-600 dark:text-green-400 font-semibold">
          Hello, {value}! 👋
        </p>
      )}
    </div>
  );
};
