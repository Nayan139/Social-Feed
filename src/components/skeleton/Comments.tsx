import React from "react";

const CommentsSkeleton = () => {
	return (
		<div className="space-y-2 animate-pulse">
			<div className="h-3 bg-gray-200 rounded w-3/4" />
			<div className="h-3 bg-gray-200 rounded w-1/2" />
			<div className="h-3 bg-gray-200 rounded w-2/3" />
		</div>
	);
};

export default CommentsSkeleton;
