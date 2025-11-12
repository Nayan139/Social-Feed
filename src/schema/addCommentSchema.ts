import * as yup from "yup";

export const addCommentSchema = yup.object({
	body: yup.string().required("Required").max(200, "Max 200 characters"),
});