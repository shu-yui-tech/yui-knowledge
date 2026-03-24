export type Document = {
  id: string;
  title: string;
  original_filename: string;
  file_path: string;
  status: string;
  created_at: string;
  updated_at: string;
};

export type DocumentsResponse = {
  items: Document[];
};