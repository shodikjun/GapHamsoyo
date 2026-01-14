
export interface TableRow {
  id: string;
  name: string;
  gap: string;
  dasturxon: string;
  kassa: string;
}

export interface Person {
  id: string;
  name: string;
  headerLabel?: string;
  records: TableRow[];
}
