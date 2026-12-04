import type { Comment, CommentModeration } from './types';

export function isModerated(comment: CommentModeration): boolean {
	return Boolean(comment.isMinimized || comment.deletedAt);
}

export function applyCommentModeration(comments: Comment[]): Comment[] {
	return comments.map((comment) => {
		const replies = {
			...comment.replies,
			nodes: comment.replies.nodes.filter((reply) => !isModerated(reply))
		};

		// Retain the parent slot and its visible replies without storing the
		// moderated content, attribution, answer badge or reactions.
		if (isModerated(comment)) {
			return {
				...comment,
				bodyHTML: '',
				author: null,
				isAnswer: false,
				reactionGroups: [],
				replies
			};
		}
		return { ...comment, replies };
	});
}
