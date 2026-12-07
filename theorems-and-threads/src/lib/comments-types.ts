export type CommentItem = {
  id: string;
  slug: string;
  parentId: string | null;
  author: string;
  body: string;
  createdAt: string;
  likes: number;
};

export type CommentSort = "newest" | "top" | "oldest";
