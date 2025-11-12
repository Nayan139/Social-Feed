"use client";
import React from "react";
import { Button as AntdButton } from "antd";
import type { ButtonProps as AntdButtonProps } from "antd";

export type ButtonProps = React.ComponentProps<typeof AntdButton> & {
	/** Optional wrapper className */
	className?: string;
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
	props,
	ref
) {
	const { className, children, ...rest } = props;

	return (
		<AntdButton
			ref={ref as unknown as React.Ref<HTMLButtonElement>}
			{...(rest as unknown as AntdButtonProps)}
			className={className}>
			{children}
		</AntdButton>
	);
});

Button.displayName = "Button";

export default Button;
