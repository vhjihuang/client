import { useState } from "react";
import "./App.css";

import { NamingForm } from "./components/NamingForm";
import ResultList from "./components/ResultList";
import LoadingSpinner from "./components/LoadingSpinner";
import type { 
  FormData, 
  ResultItem, 
  ApiRequest, 
  ApiResponse, 
  ApiErrorResponse,
  FrontendType,
  FrontendConvention 
} from "./types";

function App() {
  const [loading, setLoading] = useState<boolean>(false);
  const [results, setResults] = useState<ResultItem[]>([]);
  const [hasGenerated, setHasGenerated] = useState<boolean>(false);

  // 映射前端类型到后端 API 类型
  const mapTypeToApi = (frontendType: FrontendType): ApiRequest['type'] => {
    const typeMapping: Record<FrontendType, ApiRequest['type']> = {
      component: "class", // React 组件通常用 PascalCase，类似 class
      hook: "function", // Hook 是函数
      function: "function", // 函数
      variable: "variable", // 变量
      boolean: "boolean", // 布尔变量
      constant: "constant", // 常量
      interface: "class", // TypeScript 接口类似 class
      api: "variable", // API 端点通常作为变量
      project: "variable", // 项目名通常作为变量处理
      file: "variable", // 文件名通常作为变量处理
    };
    return typeMapping[frontendType] || "variable";
  };

  // 映射前端命名规范到后端 API 格式
  const mapConventionToApi = (frontendConvention: FrontendConvention): ApiRequest['style'] => {
    const conventionMapping: Record<FrontendConvention, ApiRequest['style']> = {
      camelCase: "camelCase",
      PascalCase: "PascalCase",
      "kebab-case": "kebab-case",
      snake_case: "snake_case",
      SCREAMING_SNAKE_CASE: "UPPER_SNAKE_CASE",
    };
    return conventionMapping[frontendConvention] || "camelCase";
  };

  const handleFormSubmit = async (data: FormData): Promise<void> => {
    console.log("Form submitted with data:", data);
    setLoading(true);
    setHasGenerated(true);

    try {
      // 确保描述不超过 500 字符
      const description = data.description || `A ${data.type} for ${data.framework}`;
      const truncatedDescription = description.length > 500 
        ? description.substring(0, 500) 
        : description;

      // 映射前端数据到后端 API 格式
      const apiPayload: ApiRequest = {
        description: truncatedDescription,
        type: mapTypeToApi(data.type),
        style: mapConventionToApi(data.convention),
      };

      console.log("Sending to API:", apiPayload);

      // 调用真实的 AI API
      const response = await fetch("http://localhost:3001/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(apiPayload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const result: ApiResponse | ApiErrorResponse = await response.json();
      console.log("API Response:", result);

      // 处理 API 响应数据
      if (result.success && 'data' in result && Array.isArray(result.data)) {
        const formattedResults: ResultItem[] = result.data.map((name: string, index: number) => ({
          id: index + 1,
          name: name,
          confidence: Math.floor(Math.random() * 20) + 80, // 80-99% (前端生成用于展示)
          reasoning: `AI-generated ${data.convention} name for ${data.type}`,
          requestId: result.requestId,
          timestamp: result.timestamp,
        }));

        setResults(formattedResults);
        console.log(`Successfully generated ${result.count} naming suggestions`);
      } else if (!result.success) {
        // 后端返回了错误
        const errorResult = result as ApiErrorResponse;
        console.error("Backend error:", errorResult.error);
        throw new Error(errorResult.error || "Backend service error");
      } else {
        throw new Error("Invalid API response format or missing data");
      }
    } catch (error) {
      console.error("API call failed:", error);

      // 如果 API 失败，回退到模拟数据
      const fallbackResults = generateMockNames(data);
      setResults(fallbackResults.slice(0, data.count));

      // 更友好的错误提示
      let errorMessage = "AI 服务暂时不可用，显示备用建议";
      
      if (error instanceof Error) {
        if (error.message.includes('fetch')) {
          errorMessage = "无法连接到服务器，请检查后端是否启动";
        } else if (error.message.includes('OpenAI')) {
          errorMessage = "AI 服务配置问题，显示备用建议";
        } else if (error.message.includes('HTTP error')) {
          errorMessage = `服务器错误 (${error.message})，显示备用建议`;
        }
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // 模拟智能命名生成逻辑
  const generateMockNames = (data: FormData): ResultItem[] => {
    const { type, convention, framework } = data;

    const nameTemplates: Record<FrontendType, string[]> = {
      component: ["UserProfile", "DataTable", "SearchInput", "NavigationBar", "LoadingSpinner"],
      hook: ["useAuth", "useLocalStorage", "useFetch", "useDebounce", "useToggle"],
      function: ["validateEmail", "formatCurrency", "debounceSearch", "parseApiResponse", "generateId"],
      variable: ["userData", "isLoading", "apiEndpoint", "currentUser", "searchQuery"],
      boolean: ["isLoading", "hasError", "isVisible", "canEdit", "isActive"],
      constant: ["API_BASE_URL", "MAX_RETRY_COUNT", "DEFAULT_TIMEOUT", "ERROR_MESSAGES", "ROUTES"],
      interface: ["UserData", "ApiResponse", "ComponentProps", "FormState", "ConfigOptions"],
      api: ["/api/users", "/auth/login", "/data/fetch", "/upload/file", "/settings/update"],
      project: ["user-dashboard", "e-commerce-app", "task-manager", "blog-platform", "chat-application"],
      file: ["UserService", "api-client", "utils", "constants", "types"],
    };

    const baseNames = nameTemplates[type] || nameTemplates.component;

    return baseNames.map((name: string, index: number): ResultItem => ({
      id: index + 1,
      name: formatNameByConvention(name, convention),
      confidence: Math.floor(Math.random() * 20) + 80, // 80-99%
      reasoning: `Follows ${convention} convention for ${type} in ${framework}`,
    }));
  };

  const formatNameByConvention = (name: string, convention: FrontendConvention): string => {
    switch (convention) {
      case "camelCase":
        return name.charAt(0).toLowerCase() + name.slice(1);
      case "PascalCase":
        return name.charAt(0).toUpperCase() + name.slice(1);
      case "kebab-case":
        return name
          .replace(/([A-Z])/g, "-$1")
          .toLowerCase()
          .replace(/^-/, "");
      case "snake_case":
        return name
          .replace(/([A-Z])/g, "_$1")
          .toLowerCase()
          .replace(/^_/, "");
      case "SCREAMING_SNAKE_CASE":
        return name
          .replace(/([A-Z])/g, "_$1")
          .toUpperCase()
          .replace(/^_/, "");
      default:
        return name;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container relative mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-8">
          {/* Header Section */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border shadow-sm">
              <span className="text-3xl">🧠</span>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                DevNamer AI
              </h1>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Smart naming suggestions for your frontend code - components, functions, variables, and more. 
              Stop wasting time on naming decisions and focus on building great products.
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Form Section */}
            <div className="space-y-6">
              <div className="rounded-2xl border bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow duration-300">
                <NamingForm onSubmit={handleFormSubmit} />
              </div>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {hasGenerated && (
                <div className="rounded-2xl border bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="p-6">
                    <div className="min-h-[400px]">
                      {loading ? <LoadingSpinner /> : <ResultList results={results} />}
                    </div>
                  </div>
                </div>
              )}
              
              {!hasGenerated && (
                <div className="rounded-2xl border-2 border-dashed border-gray-200 bg-white/50 backdrop-blur-sm p-12 text-center">
                  <div className="space-y-4">
                    <div className="text-6xl">✨</div>
                    <h3 className="text-xl font-semibold text-gray-700">Ready to Generate</h3>
                    <p className="text-gray-500 max-w-sm mx-auto">
                      Fill out the form on the left and click "Generate Smart Names" to see AI-powered suggestions appear here.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="text-center pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Powered by AI • Built with React & TypeScript
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;