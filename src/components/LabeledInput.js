import React from "react";

const LabeledInput = ({
  label,
  required = false,
  type = "text",
  placeholder,
  value,
  onChange,
  rightNode,
  error,
}) => {
  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full px-3 py-2 ${
            rightNode ? "pr-10" : ""
          } border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 ${
            error ? "border-red-400" : ""
          }`}
        />
        {rightNode && (
          <div className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400">
            {rightNode}
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
};

export default LabeledInput;
