export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface RequestLogEntry {
  timestamp: string;   // ISO string or any parseable date
  method: string;      // GET, POST, etc.
  path: string;
  status: number;
  duration: number;    // in ms
}

export type RequestFilter = "all" | "success" | "failure";