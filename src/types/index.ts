// 前端类型定义
export type FrontendType = 
  | "component" 
  | "hook" 
  | "function" 
  | "variable" 
  | "boolean" 
  | "constant" 
  | "interface" 
  | "api" 
  | "project" 
  | "file";

export type FrontendConvention = 
  | "camelCase" 
  | "PascalCase" 
  | "kebab-case" 
  | "snake_case" 
  | "SCREAMING_SNAKE_CASE";

// API 相关类型
export interface ApiRequest {
  description: string;
  type: "function" | "variable" | "class" | "boolean" | "constant";
  style: "camelCase" | "snake_case" | "PascalCase" | "kebab-case" | "UPPER_SNAKE_CASE";
}

export interface ApiResponse {
  success: true;
  data: string[];
  count: number;
  requestId: string;
  timestamp: string;
}

export interface ApiErrorResponse {
  success: false;
  error: string;
  errorType?: string;
  timestamp: string;
  requestId: string;
}

// 表单相关类型
export interface FormData {
  type: FrontendType;
  convention: FrontendConvention;
  framework: string;
  description: string;
  count: number;
}

// 结果相关类型
export interface ResultItem {
  id: number;
  name: string;
  confidence?: number;
  reasoning?: string;
  requestId?: string;
  timestamp?: string;
}

// 组件 Props 类型
export interface NamingFormProps {
  onSubmit: (data: FormData) => void;
}

export interface ResultListProps {
  results?: ResultItem[];
}