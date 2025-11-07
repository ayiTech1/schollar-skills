// components/ui/radio-group.tsx
import { useController, UseControllerProps } from 'react-hook-form';

type RadioOption = { label: string; value: string };

interface RadioGroupProps extends UseControllerProps<any> {
  options: RadioOption[];
  label: string;
}

export function RadioGroup({ options, label, ...controllerProps }: RadioGroupProps) {
  const {
    field,
    fieldState: { error },
  } = useController(controllerProps);

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="flex space-x-6">
        {options.map((opt) => (
          <label key={opt.value} className="flex items-center cursor-pointer">
            <input
              type="radio"
              {...field}
              value={opt.value}
              checked={field.value === opt.value}
              className="mr-2 h-4 w-4 text-primary focus:ring-primary"
            />
            <span className="text-sm">{opt.label}</span>
          </label>
        ))}
      </div>
      {error && <p className="text-sm text-red-600">{error.message}</p>}
    </div>
  );
}