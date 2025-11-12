"use client";
import "@ant-design/v5-patch-for-react-19";
import React from "react";
import { message } from "antd";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema, type LoginFormValues } from "@/schema/loginSchema";
import { setCookie } from "@/utils/cookie";
import Input from "@/components/form/Input/Input";
import Button from "@/components/form/Button/Button";
import { useRouter } from "next/navigation";

const initialValues: LoginFormValues = {
	email: "",
	password: "",
} as LoginFormValues;

const Login: React.FC = () => {
	const router = useRouter();
	const { control, handleSubmit, reset, formState } = useForm<LoginFormValues>({
		resolver: yupResolver(loginSchema),
		defaultValues: initialValues,
		mode: "onBlur",
	});

	const onSubmit = async (values: LoginFormValues) => {
		try {
			console.log("Submitting login", values);
			if (
				values.email === "testuser@logicwind.com" &&
				values.password === "Test123!"
			) {
				await new Promise((r) => setTimeout(r, 800));
				message.success("Signed in successfully");
				setCookie("isAuthenticated", "true", 7);
				router.push("/posts");
				reset();
			} else {
				message.error("Invalid email or password");
			}
		} catch {
			message.error("Something went wrong");
		}
	};

	return (
		<div className="min-w-2xs md:min-w-xs mx-auto p-6 bg-white/60 backdrop-blur-sm rounded-lg shadow-md">
			<h2 className="text-2xl font-bold mb-1">Welcome back</h2>
			<p className="text-sm text-slate-500 mb-6">
				Sign in to continue to your account
			</p>

			<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
				<div>
					<Controller
						control={control}
						name="email"
						render={({ field }) => (
							<Input
								{...field}
								label="Email"
								placeholder="your@email.com"
								className="w-full"
								onBlur={() => field.onBlur()}
							/>
						)}
					/>
					{formState.errors.email ? (
						<p className="text-sm text-red-600 mt-1">
							{formState.errors.email.message}
						</p>
					) : null}
				</div>

				<div>
					<Controller
						control={control}
						name="password"
						render={({ field }) => (
							<Input
								{...field}
								label="Password"
								placeholder="Your password is Test123!"
								type="password"
								className="w-full"
								onBlur={() => field.onBlur()}
							/>
						)}
					/>
					{formState.errors.password ? (
						<p className="text-sm text-red-600 mt-1">
							{formState.errors.password.message}
						</p>
					) : null}
				</div>

				<div className="pt-2">
					<Button
						htmlType="submit"
						type="primary"
						loading={formState.isSubmitting}
						className="w-full">
						{formState.isSubmitting ? "Signing in..." : "Sign in"}
					</Button>
				</div>
			</form>
		</div>
	);
};

export default Login;
