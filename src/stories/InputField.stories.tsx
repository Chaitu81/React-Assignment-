import type { Meta, StoryObj } from "@storybook/react";
import { InputField } from "../components/InputField";

const meta: Meta<typeof InputField> = {
  title: "Form/InputField",
  component: InputField,
};
export default meta;

type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  args: { label: "Name", placeholder: "Enter your name", helperText: "This is a helper text" },
};

export const Error: Story = {
  args: { label: "Email", invalid: true, errorMessage: "Invalid email" },
};

export const Disabled: Story = {
  args: { label: "Username", disabled: true, value: "chakri" },
};

export const Loading: Story = {
  args: { label: "Search", placeholder: "Loading input", loading: true },
};

export const Password: Story = {
  args: { label: "Password", type: "password", placeholder: "••••••", clearable: true },
};

export const Variants: Story = {
  args: { label: "Custom", placeholder: "Outlined", variant: "outlined" },
};

export const Sizes: Story = {
  args: { label: "Custom", placeholder: "Large size", size: "lg" },
};
