import { useState, FormEvent } from "react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import type { NamingFormProps, FormData, FrontendType, FrontendConvention } from "../types";

interface InternalFormData {
  type: FrontendType;
  convention: FrontendConvention;
  framework: string;
  description: string;
  count: string;
}

export function NamingForm({ onSubmit }: NamingFormProps) {
  const [formData, setFormData] = useState<InternalFormData>({
    type: "component",
    convention: "camelCase",
    framework: "react",
    description: "",
    count: "5"
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const formElement = e.target as HTMLFormElement;
    const formDataObj = new FormData(formElement);
    const textareaValue = (formDataObj.get("description") as string) || "";
    
    const data: FormData = {
      type: formData.type,
      convention: formData.convention,
      framework: formData.framework,
      description: textareaValue,
      count: parseInt(formData.count),
    };
    
    console.log("Form data being submitted:", data);
    onSubmit(data);
  };

  const updateFormData = <K extends keyof InternalFormData>(
    field: K, 
    value: InternalFormData[K]
  ): void => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Generate Names</h2>
        <p className="text-sm text-gray-600">Configure your naming preferences below</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="type">Code Element Type</Label>
          <Select 
            value={formData.type} 
            onValueChange={(value: FrontendType) => updateFormData("type", value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="What are you naming?" />
            </SelectTrigger>
            <SelectContent className="z-50 bg-white border border-gray-200 shadow-lg">
              <SelectItem value="component" className="hover:bg-gray-100 focus:bg-gray-100">
                🧩 Component
              </SelectItem>
              <SelectItem value="hook" className="hover:bg-gray-100 focus:bg-gray-100">
                🪝 Custom Hook
              </SelectItem>
              <SelectItem value="function" className="hover:bg-gray-100 focus:bg-gray-100">
                ⚡ Function
              </SelectItem>
              <SelectItem value="variable" className="hover:bg-gray-100 focus:bg-gray-100">
                📦 Variable
              </SelectItem>
              <SelectItem value="constant" className="hover:bg-gray-100 focus:bg-gray-100">
                🔒 Constant
              </SelectItem>
              <SelectItem value="boolean" className="hover:bg-gray-100 focus:bg-gray-100">
                ✅ Boolean Variable
              </SelectItem>
              <SelectItem value="interface" className="hover:bg-gray-100 focus:bg-gray-100">
                📋 Interface/Type
              </SelectItem>
              <SelectItem value="api" className="hover:bg-gray-100 focus:bg-gray-100">
                🌐 API Endpoint
              </SelectItem>
              <SelectItem value="project" className="hover:bg-gray-100 focus:bg-gray-100">
                📁 Project/Package
              </SelectItem>
              <SelectItem value="file" className="hover:bg-gray-100 focus:bg-gray-100">
                📄 File/Folder
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="convention">Naming Convention</Label>
          <Select 
            value={formData.convention} 
            onValueChange={(value: FrontendConvention) => updateFormData("convention", value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Choose naming style" />
            </SelectTrigger>
            <SelectContent className="z-50 bg-white border border-gray-200 shadow-lg">
              <SelectItem value="camelCase" className="hover:bg-gray-100 focus:bg-gray-100">
                🐪 camelCase <span className="text-gray-500 text-xs ml-2">getUserData</span>
              </SelectItem>
              <SelectItem value="PascalCase" className="hover:bg-gray-100 focus:bg-gray-100">
                🏛️ PascalCase <span className="text-gray-500 text-xs ml-2">UserProfile</span>
              </SelectItem>
              <SelectItem value="kebab-case" className="hover:bg-gray-100 focus:bg-gray-100">
                🍢 kebab-case <span className="text-gray-500 text-xs ml-2">user-profile</span>
              </SelectItem>
              <SelectItem value="snake_case" className="hover:bg-gray-100 focus:bg-gray-100">
                🐍 snake_case <span className="text-gray-500 text-xs ml-2">user_profile</span>
              </SelectItem>
              <SelectItem value="SCREAMING_SNAKE_CASE" className="hover:bg-gray-100 focus:bg-gray-100">
                📢 SCREAMING_SNAKE_CASE <span className="text-gray-500 text-xs ml-2">API_BASE_URL</span>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="framework">Tech Stack</Label>
          <Select 
            value={formData.framework} 
            onValueChange={(value: string) => updateFormData("framework", value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select your framework" />
            </SelectTrigger>
            <SelectContent className="z-50 bg-white border border-gray-200 shadow-lg">
              <SelectItem value="react" className="hover:bg-gray-100 focus:bg-gray-100">
                ⚛️ React
              </SelectItem>
              <SelectItem value="vue" className="hover:bg-gray-100 focus:bg-gray-100">
                💚 Vue.js
              </SelectItem>
              <SelectItem value="angular" className="hover:bg-gray-100 focus:bg-gray-100">
                🅰️ Angular
              </SelectItem>
              <SelectItem value="typescript" className="hover:bg-gray-100 focus:bg-gray-100">
                🔷 TypeScript
              </SelectItem>
              <SelectItem value="javascript" className="hover:bg-gray-100 focus:bg-gray-100">
                🟨 JavaScript
              </SelectItem>
              <SelectItem value="nodejs" className="hover:bg-gray-100 focus:bg-gray-100">
                🟢 Node.js
              </SelectItem>
              <SelectItem value="nextjs" className="hover:bg-gray-100 focus:bg-gray-100">
                ⚫ Next.js
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Functionality Description</Label>
          <Textarea 
            id="description" 
            name="description" 
            placeholder="Describe what this code element does... e.g., 'Handles user authentication and token management'" 
            className="min-h-[80px] resize-none" 
            maxLength={500}
            onChange={(e) => updateFormData("description", e.target.value)}
            value={formData.description}
          />
          <div className="text-xs text-gray-500 text-right">
            {formData.description.length}/500 characters
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="count">Number of Suggestions</Label>
          <Select 
            value={formData.count} 
            onValueChange={(value: string) => updateFormData("count", value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="5" />
            </SelectTrigger>
            <SelectContent className="z-50 bg-white border border-gray-200 shadow-lg">
              <SelectItem value="3" className="hover:bg-gray-100 focus:bg-gray-100">
                3 suggestions
              </SelectItem>
              <SelectItem value="5" className="hover:bg-gray-100 focus:bg-gray-100">
                5 suggestions
              </SelectItem>
              <SelectItem value="8" className="hover:bg-gray-100 focus:bg-gray-100">
                8 suggestions
              </SelectItem>
              <SelectItem value="10" className="hover:bg-gray-100 focus:bg-gray-100">
                10 suggestions
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <Button 
            type="submit" 
            className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 rounded-xl"
          >
            <span className="flex items-center gap-3">
              <span className="text-2xl">🚀</span>
              <span>Generate Smart Names</span>
              <span className="text-xl">✨</span>
            </span>
          </Button>
          <p className="text-xs text-gray-500 text-center mt-2">
            Click to generate AI-powered naming suggestions
          </p>
        </div>
      </form>
    </div>
  );
}