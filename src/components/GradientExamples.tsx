"use client";

import React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface GradientExample {
  name: string;
  description: string;
  css: string;
  preview: string;
  properties: {
    direction: string;
    colors: string[];
    stops: string[];
  };
  explanation?: string;
}

export const GradientExamples: React.FC = () => {
  const examples: GradientExample[] = [
    {
      name: "Linear Gradient - Top to Bottom",
      description: "Gradient chạy từ trên xuống dưới",
      css: "linear-gradient(to bottom, #667eea, #764ba2)",
      preview: "linear-gradient(to bottom, #667eea, #764ba2)",
      properties: {
        direction: "to bottom",
        colors: ["#667eea", "#764ba2"],
        stops: ["0%", "100%"],
      },
      explanation:
        "0% = đầu trên, 100% = cuối dưới - gradient chạy toàn bộ chiều cao",
    },
    {
      name: "Linear Gradient - Diagonal",
      description: "Gradient chạy theo đường chéo 45 độ",
      css: "linear-gradient(45deg, #ff9a9e, #fecfef)",
      preview: "linear-gradient(45deg, #ff9a9e, #fecfef)",
      properties: {
        direction: "45deg",
        colors: ["#ff9a9e", "#fecfef"],
        stops: ["0%", "100%"],
      },
      explanation:
        "45deg = góc nghiêng, 0% đến 100% = từ góc trên-trái đến góc dưới-phải",
    },
    {
      name: "Linear Gradient - Multiple Colors",
      description: "Gradient với nhiều màu sắc",
      css: "linear-gradient(to right, #4facfe, #00f2fe, #43e97b, #38f9d7)",
      preview: "linear-gradient(to right, #4facfe, #00f2fe, #43e97b, #38f9d7)",
      properties: {
        direction: "to right",
        colors: ["#4facfe", "#00f2fe", "#43e97b", "#38f9d7"],
        stops: ["0%", "33%", "66%", "100%"],
      },
      explanation:
        "4 màu phân bố đều: 0%, 33%, 66%, 100% - tạo gradient mượt mà",
    },
    {
      name: "Linear Gradient - Custom Stops",
      description: "Gradient với vị trí màu tùy chỉnh",
      css: "linear-gradient(90deg, #fa709a 0%, #fee140 50%, #fa709a 100%)",
      preview: "linear-gradient(90deg, #fa709a 0%, #fee140 50%, #fa709a 100%)",
      properties: {
        direction: "90deg",
        colors: ["#fa709a", "#fee140", "#fa709a"],
        stops: ["0%", "50%", "100%"],
      },
      explanation:
        "0% = hồng, 50% = vàng (giữa), 100% = hồng - tạo hiệu ứng đối xứng",
    },
    {
      name: "Linear Gradient - Hard Stops",
      description: "Gradient với đường phân cách rõ ràng",
      css: "linear-gradient(135deg, #667eea 0%, #667eea 49%, #764ba2 51%, #764ba2 100%)",
      preview:
        "linear-gradient(135deg, #667eea 0%, #667eea 49%, #764ba2 51%, #764ba2 100%)",
      properties: {
        direction: "135deg",
        colors: ["#667eea", "#667eea", "#764ba2", "#764ba2"],
        stops: ["0%", "49%", "51%", "100%"],
      },
      explanation:
        "0-49% = xanh, 51-100% = tím - tạo đường phân cách rõ ràng ở giữa",
    },
    {
      name: "Linear Gradient - Transparent",
      description: "Gradient với màu trong suốt",
      css: "linear-gradient(to bottom, rgba(102, 126, 234, 1), rgba(118, 75, 162, 0.3))",
      preview:
        "linear-gradient(to bottom, rgba(102, 126, 234, 1), rgba(118, 75, 162, 0.3))",
      properties: {
        direction: "to bottom",
        colors: ["rgba(102, 126, 234, 1)", "rgba(118, 75, 162, 0.3)"],
        stops: ["0%", "100%"],
      },
      explanation:
        "0% = xanh đậm, 100% = tím mờ (30% opacity) - tạo hiệu ứng fade out",
    },
    {
      name: "Linear Gradient - Concentrated",
      description: "Gradient tập trung ở giữa",
      css: "linear-gradient(90deg, #667eea 20%, #764ba2 80%)",
      preview: "linear-gradient(90deg, #667eea 20%, #764ba2 80%)",
      properties: {
        direction: "90deg",
        colors: ["#667eea", "#764ba2"],
        stops: ["20%", "80%"],
      },
      explanation:
        "20% = bắt đầu, 80% = kết thúc - gradient chỉ hiển thị 60% ở giữa",
    },
    {
      name: "Linear Gradient - Split Effect",
      description: "Gradient tách đôi với khoảng trống",
      css: "linear-gradient(135deg, #667eea 0%, #667eea 40%, transparent 40%, transparent 60%, #764ba2 60%, #764ba2 100%)",
      preview:
        "linear-gradient(135deg, #667eea 0%, #667eea 40%, transparent 40%, transparent 60%, #764ba2 60%, #764ba2 100%)",
      properties: {
        direction: "135deg",
        colors: [
          "#667eea",
          "#667eea",
          "transparent",
          "transparent",
          "#764ba2",
          "#764ba2",
        ],
        stops: ["0%", "40%", "40%", "60%", "60%", "100%"],
      },
      explanation:
        "0-40% = xanh, 40-60% = trong suốt, 60-100% = tím - tạo khoảng trống ở giữa",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">
          Ví dụ về Linear Gradient
        </h2>
        <p className="text-gray-300">
          Khám phá các loại gradient khác nhau và cách tạo ra chúng
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {examples.map(example => (
          <Card
            key={example.name}
            className="bg-white/10 backdrop-blur-sm border-white/20"
          >
            <CardHeader>
              <CardTitle className="text-white">{example.name}</CardTitle>
              <CardDescription className="text-gray-300">
                {example.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Gradient Preview */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-white">
                  Preview
                </label>
                <div
                  className="w-full h-24 rounded-lg shadow-lg"
                  style={{ background: example.preview }}
                />
              </div>

              {/* CSS Code */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-white">
                  CSS Code
                </label>
                <div className="bg-black/30 p-3 rounded-md">
                  <code className="text-green-400 text-sm break-all">
                    background: {example.css};
                  </code>
                </div>
              </div>

              {/* Properties Breakdown */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-white">
                  Thuộc tính
                </label>
                <div className="bg-black/30 p-3 rounded-md space-y-2">
                  <div className="text-gray-300 text-sm">
                    <span className="text-blue-400">Direction:</span>{" "}
                    {example.properties.direction}
                  </div>
                  <div className="text-gray-300 text-sm">
                    <span className="text-green-400">Colors:</span>
                    <div className="flex gap-2 mt-1">
                      {example.properties.colors.map(color => (
                        <div key={color} className="flex items-center gap-1">
                          <div
                            className="w-4 h-4 rounded border border-white/20"
                            style={{ backgroundColor: color }}
                          />
                          <span className="text-xs">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="text-gray-300 text-sm">
                    <span className="text-yellow-400">Stops:</span>{" "}
                    {example.properties.stops.join(", ")}
                  </div>
                </div>
              </div>

              {/* Explanation */}
              {example.explanation && (
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-white">
                    Giải thích Color Stops
                  </label>
                  <div className="bg-blue-900/20 p-3 rounded-md border border-blue-500/30">
                    <p className="text-blue-200 text-sm">
                      {example.explanation}
                    </p>
                  </div>
                </div>
              )}

              {/* Copy Button */}
              <button
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm"
                onClick={() => navigator.clipboard.writeText(example.css)}
              >
                📋 Copy CSS
              </button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* CSS Properties Explanation */}
      <Card className="bg-white/10 backdrop-blur-sm border-white/20">
        <CardHeader>
          <CardTitle className="text-white">
            Giải thích thuộc tính Linear Gradient
          </CardTitle>
          <CardDescription className="text-gray-300">
            Hiểu rõ cách hoạt động của từng thuộc tính
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-white">
                Direction (Hướng)
              </h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div>
                  <span className="text-blue-400">to top:</span> Từ dưới lên
                  trên
                </div>
                <div>
                  <span className="text-blue-400">to bottom:</span> Từ trên
                  xuống dưới
                </div>
                <div>
                  <span className="text-blue-400">to left:</span> Từ phải sang
                  trái
                </div>
                <div>
                  <span className="text-blue-400">to right:</span> Từ trái sang
                  phải
                </div>
                <div>
                  <span className="text-blue-400">45deg:</span> Góc 45 độ
                </div>
                <div>
                  <span className="text-blue-400">to bottom right:</span> Đường
                  chéo
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-white">
                Color Stops (Điểm màu)
              </h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div>
                  <span className="text-green-400">Color:</span> Màu sắc (hex,
                  rgb, rgba, hsl)
                </div>
                <div>
                  <span className="text-green-400">Position:</span> Vị trí (0%,
                  50%, 100%)
                </div>
                <div>
                  <span className="text-green-400">Transparency:</span> Sử dụng
                  rgba() hoặc hsla()
                </div>
                <div>
                  <span className="text-green-400">Multiple stops:</span> Tối đa
                  5 điểm màu
                </div>
              </div>
            </div>
          </div>

          {/* Color Stops Detailed Explanation */}
          <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 p-4 rounded-md border border-blue-500/30">
            <h5 className="text-white font-medium mb-3">
              🎯 Color Stops - Điểm màu quan trọng!
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="text-blue-200">
                  <strong>0%:</strong> Bắt đầu gradient
                </div>
                <div className="text-blue-200">
                  <strong>25%:</strong> 1/4 chiều dài
                </div>
                <div className="text-blue-200">
                  <strong>50%:</strong> Giữa phần tử
                </div>
                <div className="text-blue-200">
                  <strong>75%:</strong> 3/4 chiều dài
                </div>
                <div className="text-blue-200">
                  <strong>100%:</strong> Kết thúc gradient
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-purple-200">
                  <strong>Ví dụ thực tế:</strong>
                </div>
                <div className="text-purple-200 text-xs">
                  • <code>0%, 100%</code> = gradient toàn bộ
                </div>
                <div className="text-purple-200 text-xs">
                  • <code>20%, 80%</code> = gradient tập trung giữa
                </div>
                <div className="text-purple-200 text-xs">
                  • <code>0%, 49%, 51%, 100%</code> = tách đôi rõ ràng
                </div>
                <div className="text-purple-200 text-xs">
                  • <code>0%, 50%, 100%</code> = 3 màu phân bố đều
                </div>
              </div>
            </div>
          </div>

          <div className="bg-black/30 p-4 rounded-md">
            <h5 className="text-white font-medium mb-2">Cú pháp cơ bản:</h5>
            <code className="text-green-400 text-sm">
              linear-gradient(direction, color1 stop1, color2 stop2, ...)
            </code>
            <div className="mt-2 text-gray-300 text-sm">
              <strong>Ví dụ:</strong>{" "}
              <code>
                linear-gradient(45deg, #ff0000 0%, #00ff00 50%, #0000ff 100%)
              </code>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
