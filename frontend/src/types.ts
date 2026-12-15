export type Todo = {
  content: string;
  status: "pending" | "in_progress" | "completed";
};

export type ResearchFile = {
  path: string;
  content: string;
};

export type Source = {
  title: string;
  url: string;
};
