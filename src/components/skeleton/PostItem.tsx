import React from "react";

const PostItemSkeleton = () => {
	return (
		<div className="border border-gray-300 p-3 mb-2">
			<div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
			<div className="h-3 bg-gray-200 rounded w-full mb-1" />
			<div className="h-3 bg-gray-200 rounded w-5/6" />
		</div>
	);
};

export default PostItemSkeleton;
