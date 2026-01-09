"use client";
import { useState } from "react";
import { Switch } from "./ui/switch";

interface AzureOpenAIConfigProps {
  azureOpenaiApiKey: string;
  azureOpenaiEndpoint: string;
  azureOpenaiChatDeploymentName: string;
  azureOpenaiApiVersion: string;
  webGrounding?: boolean;
  onInputChange: (value: string | boolean, field: string) => void;
}

export default function AzureOpenAIConfig({
  azureOpenaiApiKey,
  azureOpenaiEndpoint,
  azureOpenaiChatDeploymentName,
  azureOpenaiApiVersion,
  webGrounding,
  onInputChange,
}: AzureOpenAIConfigProps) {
  const [endpoint, setEndpoint] = useState(azureOpenaiEndpoint);

  const onEndpointChange = (value: string) => {
    setEndpoint(value);
    onInputChange(value, "azure_openai_endpoint");
  };

  return (
    <div className="space-y-6">
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Azure OpenAI API Key
        </label>
        <div className="relative">
          <input
            type="text"
            value={azureOpenaiApiKey}
            onChange={(e) => onInputChange(e.target.value, "azure_openai_api_key")}
            className="w-full px-4 py-2.5 outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
            placeholder="Enter your Azure OpenAI API key"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Azure OpenAI Endpoint
        </label>
        <div className="relative">
          <input
            type="text"
            value={endpoint}
            onChange={(e) => onEndpointChange(e.target.value)}
            className="w-full px-4 py-2.5 outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
            placeholder="https://xxx.openai.azure.com/"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Chat Deployment Name
        </label>
        <div className="relative">
          <input
            type="text"
            value={azureOpenaiChatDeploymentName}
            onChange={(e) =>
              onInputChange(e.target.value, "azure_openai_chat_deployment_name")
            }
            className="w-full px-4 py-2.5 outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
            placeholder="gpt-5.2"
          />
        </div>
        <p className="mt-2 text-sm text-gray-500 flex items-center gap-2">
          <span className="block w-1 h-1 rounded-full bg-gray-400"></span>
          Azure OpenAIでは model にはデプロイ名を指定します。
        </p>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          API Version
        </label>
        <div className="relative">
          <input
            type="text"
            value={azureOpenaiApiVersion}
            onChange={(e) => onInputChange(e.target.value, "azure_openai_api_version")}
            className="w-full px-4 py-2.5 outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
            placeholder="2025-04-01-preview"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4 bg-green-50 p-2 rounded-sm">
          <label className="text-sm font-medium text-gray-700">
            Enable Web Grounding
          </label>
          <Switch
            checked={!!webGrounding}
            onCheckedChange={(checked) => onInputChange(checked, "web_grounding")}
          />
        </div>
        <p className="mt-2 text-sm text-gray-500 flex items-center gap-2">
          <span className="block w-1 h-1 rounded-full bg-gray-400"></span>
          Azure OpenAIでは機能により未対応の場合があります。
        </p>
      </div>
    </div>
  );
}
