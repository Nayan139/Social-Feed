"use client";
import React from "react";
import { Input as AntdInput } from "antd";
import type { InputRef } from "antd";

export type InputProps = React.ComponentProps<typeof AntdInput> & {
	label?: React.ReactNode;
	className?: string;
};

const Input = React.forwardRef<
	HTMLInputElement | HTMLTextAreaElement,
	InputProps
>(function Input(props, ref) {
	const { label, className, ...rest } = props as InputProps;

	return (
		<div className={className ?? "w-full"}>
			{label ? (
				<label className="block mb-1 text-sm font-medium">{label}</label>
			) : null}
			<AntdInput
				ref={ref as unknown as React.Ref<InputRef>}
				{...(rest as unknown as React.ComponentProps<typeof AntdInput>)}
			/>
		</div>
	);
});

Input.displayName = "Input";

export default Input;
