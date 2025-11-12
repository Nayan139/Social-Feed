import "@ant-design/v5-patch-for-react-19";
import React from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { addCommentSchema } from "@/schema/addCommentSchema";
import Button from "@/components/form/Button/Button";
import TextArea from "@/components/form/TextArea/TextArea";

type FormValues = { body: string };

export default function AddCommentForm({
	onAdd,
}: Readonly<{ onAdd: (body: string) => void }>) {
	const { control, handleSubmit, reset, formState } = useForm<FormValues>({
		resolver: yupResolver(addCommentSchema),
	});

	return (
		<form
			onSubmit={handleSubmit((data) => {
				onAdd(data.body);
				reset();
			})}>
			<Controller
				name="body"
				control={control}
				render={({ field }) => (
					<TextArea
						value={field.value ?? ""}
						onChange={(e) => field.onChange(e.target.value)}
						onBlur={field.onBlur}
						rows={3}
						placeholder="Add comment (max 200 chars)..."
					/>
				)}
			/>
			{formState.errors.body && (
				<div className="text-red-500">
					{String(formState.errors.body.message)}
				</div>
			)}
			<div className="flex gap-2 mt-1.5">
				<div className="text-xs text-gray-500 self-center"></div>
				<Button htmlType="submit">Add comment</Button>
			</div>
		</form>
	);
}
