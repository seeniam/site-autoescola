export type InputProps = {
  label?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  disabled?: boolean;
  maxLength?: number;
  required?: boolean;
  name?: string;
  value?: string;
  id?: string;
  type?: string;
  className?: string;
  error?: string;
};
