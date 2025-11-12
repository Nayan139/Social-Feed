import "@ant-design/v5-patch-for-react-19";
import React, { forwardRef } from "react";
import { Input } from "antd";
import type { TextAreaRef } from "antd/es/input/TextArea";
import type { TextAreaProps as AntdTextAreaProps } from "antd/lib/input";

type TextAreaProps = AntdTextAreaProps;

const TextArea = forwardRef<TextAreaRef, TextAreaProps>((props, ref) => {
	const { rows = 4, onChange, className, ...rest } = props;

	const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
		onChange?.(e);
	};

	return (
		<Input.TextArea
			ref={ref}
			rows={rows}
			className={className}
			onChange={handleChange}
			{...rest}
		/>
	);
});

TextArea.displayName = "TextArea";

export default TextArea;
