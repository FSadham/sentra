import Select from "react-select"
import { Controller } from "react-hook-form"

function FormSelect({ control, name, options, error, label }) {
  return (
    <div className="mb-4">
      <label className="block mb-2 text-sm font-medium">
        {label}
      </label>

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select
            {...field}
            options={options}
          />
        )}
      />

      {error && (
        <p className="text-red-500 text-sm mt-1">
          {error.message}
        </p>
      )}
    </div>
  )
}

export default FormSelect
