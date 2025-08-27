"use client";

import React, { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { GradientButton } from "./GradientButton";

interface GradientStop {
  color: string;
  position: number;
}

interface GradientPlaygroundProps {
  className?: string;
}

export const GradientPlayground: React.FC<GradientPlaygroundProps> = ({
  className,
}) => {
  const [direction, setDirection] = useState<string>("135deg");
  const [stops, setStops] = useState<GradientStop[]>([
    { color: "#667eea", position: 0 },
    { color: "#764ba2", position: 100 },
  ]);

  const addStop = () => {
    if (stops.length < 5) {
      const newStop: GradientStop = {
        color: `#${Math.floor(Math.random() * 16777215).toString(16)}`,
        position: Math.floor(Math.random() * 100),
      };
      setStops([...stops, newStop].sort((a, b) => a.position - b.position));
    }
  };

  const removeStop = (index: number) => {
    if (stops.length > 2) {
      setStops(stops.filter((_, i) => i !== index));
    }
  };

  const updateStop = (
    index: number,
    field: keyof GradientStop,
    value: string | number,
  ) => {
    const newStops = [...stops];
    newStops[index] = { ...newStops[index], [field]: value };
    setStops(newStops.sort((a, b) => a.position - b.position));
  };

  const generateGradientCSS = () => {
    const stopsString = stops
      .map(stop => `${stop.color} ${stop.position}%`)
      .join(", ");
    return `linear-gradient(${direction}, ${stopsString})`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateGradientCSS());
  };

  const presetGradients = [
    {
      name: "Sunset",
      direction: "45deg",
      stops: [
        { color: "#ff9a9e", position: 0 },
        { color: "#fecfef", position: 100 },
      ],
    },
    {
      name: "Ocean",
      direction: "135deg",
      stops: [
        { color: "#667eea", position: 0 },
        { color: "#764ba2", position: 100 },
      ],
    },
    {
      name: "Forest",
      direction: "90deg",
      stops: [
        { color: "#4facfe", position: 0 },
        { color: "#00f2fe", position: 100 },
      ],
    },
    {
      name: "Fire",
      direction: "0deg",
      stops: [
        { color: "#fa709a", position: 0 },
        { color: "#fee140", position: 100 },
      ],
    },
    {
      name: "Aurora",
      direction: "180deg",
      stops: [
        { color: "#a8edea", position: 0 },
        { color: "#fed6e3", position: 100 },
      ],
    },
    // Thêm các preset mới để minh họa Color Stops
    {
      name: "Concentrated",
      direction: "90deg",
      stops: [
        { color: "#667eea", position: 20 },
        { color: "#764ba2", position: 80 },
      ],
    },
    {
      name: "Split",
      direction: "135deg",
      stops: [
        { color: "#667eea", position: 0 },
        { color: "#667eea", position: 49 },
        { color: "#764ba2", position: 51 },
        { color: "#764ba2", position: 100 },
      ],
    },
    {
      name: "Center Focus",
      direction: "45deg",
      stops: [
        { color: "#ff9a9e", position: 0 },
        { color: "#fee140", position: 50 },
        { color: "#ff9a9e", position: 100 },
      ],
    },
  ];

  const applyPreset = (preset: (typeof presetGradients)[0]) => {
    setDirection(preset.direction);
    setStops([...preset.stops]);
  };

  return (
    <div
      className={`space-y-6 ${className}`}
      style={{
        background:
          "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)",
        padding: "2rem",
        borderRadius: "1rem",
        border: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">
          🎨 Gradient Playground
        </h2>
        <p className="text-gray-300 mb-4">
          Thử nghiệm với các thuộc tính của linear gradient
        </p>

        {/* Parameter Description */}
        <div className="max-w-4xl mx-auto bg-black/40 backdrop-blur-sm rounded-lg p-6 border border-white/20 mb-6">
          <h3 className="text-xl font-semibold text-white mb-4 text-center">
            📚 Thông số Linear Gradient
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="space-y-3">
              <h4 className="text-lg font-medium text-blue-300">
                🎯 Direction (Hướng)
              </h4>
              <div className="space-y-2 text-gray-300">
                <div>
                  <strong>to top:</strong> Từ dưới lên trên
                </div>
                <div>
                  <strong>to bottom:</strong> Từ trên xuống dưới
                </div>
                <div>
                  <strong>to left:</strong> Từ phải sang trái
                </div>
                <div>
                  <strong>to right:</strong> Từ trái sang phải
                </div>
                <div>
                  <strong>45deg:</strong> Góc 45 độ (đường chéo)
                </div>
                <div>
                  <strong>to bottom right:</strong> Đường chéo góc dưới-phải
                </div>
                <div>
                  <strong>to top left:</strong> Đường chéo góc trên-trái
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-lg font-medium text-green-300">
                🎨 Color Stops (Điểm màu)
              </h4>
              <div className="space-y-2 text-gray-300">
                <div>
                  <strong>Color:</strong> Màu sắc (hex, rgb, rgba, hsl, hsla)
                </div>
                <div>
                  <strong>Position:</strong> Vị trí (0%, 25%, 50%, 75%, 100%)
                </div>
                <div>
                  <strong>Transparency:</strong> Sử dụng rgba() hoặc hsla()
                </div>
                <div>
                  <strong>Multiple stops:</strong> Tối đa 5 điểm màu
                </div>
                <div>
                  <strong>Hard stops:</strong> Tạo đường phân cách rõ ràng
                </div>
                <div>
                  <strong>Soft stops:</strong> Tạo chuyển màu mượt mà
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-lg font-medium text-purple-300">
                ⚙️ Các thuộc tính nâng cao
              </h4>
              <div className="space-y-2 text-gray-300">
                <div>
                  <strong>Repeating:</strong> linear-gradient() lặp lại
                </div>
                <div>
                  <strong>Conic:</strong> conic-gradient() cho góc
                </div>
                <div>
                  <strong>Radial:</strong> radial-gradient() từ tâm
                </div>
                <div>
                  <strong>Multiple:</strong> Kết hợp nhiều gradient
                </div>
                <div>
                  <strong>Blend modes:</strong> Hòa trộn với background
                </div>
                <div>
                  <strong>Animation:</strong> Thay đổi theo thời gian
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-md border border-blue-500/30">
            <h5 className="text-white font-medium mb-3">💡 Cú pháp cơ bản:</h5>
            <div className="space-y-2 text-sm">
              <div className="text-gray-300">
                <strong>Đơn giản:</strong>{" "}
                <code className="text-green-400">
                  linear-gradient(to right, #ff0000, #00ff00)
                </code>
              </div>
              <div className="text-gray-300">
                <strong>Với góc:</strong>{" "}
                <code className="text-green-400">
                  linear-gradient(45deg, #ff0000, #00ff00)
                </code>
              </div>
              <div className="text-gray-300">
                <strong>Với stops:</strong>{" "}
                <code className="text-green-400">
                  linear-gradient(to bottom, #ff0000 0%, #00ff00 50%, #0000ff
                  100%)
                </code>
              </div>
              <div className="text-gray-300">
                <strong>Trong suốt:</strong>{" "}
                <code className="text-green-400">
                  linear-gradient(to right, rgba(255,0,0,1), rgba(0,255,0,0.5))
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls Panel */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Điều chỉnh Gradient</CardTitle>
            <CardDescription className="text-gray-300">
              Thay đổi các thuộc tính để tạo gradient tùy chỉnh
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Direction Control */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Hướng Gradient
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  "0deg",
                  "45deg",
                  "90deg",
                  "135deg",
                  "180deg",
                  "225deg",
                  "270deg",
                  "315deg",
                ].map(deg => (
                  <button
                    key={deg}
                    className={`px-3 py-2 rounded-md text-sm transition-colors ${
                      direction === deg
                        ? "bg-blue-600 text-white"
                        : "bg-white/10 text-gray-300 hover:bg-white/20"
                    }`}
                    onClick={() => setDirection(deg)}
                  >
                    {deg}
                  </button>
                ))}
              </div>
              <Input
                className="mt-2 bg-white/10 border-white/20 text-white placeholder-gray-400"
                placeholder="Tùy chỉnh hướng (vd: 45deg, to right)"
                type="text"
                value={direction}
                onChange={e => setDirection(e.target.value)}
              />
            </div>

            {/* Color Stops */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-white">
                  Điểm màu ({stops.length}/5)
                </label>
                <button
                  className="px-3 py-1 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={stops.length >= 5}
                  onClick={addStop}
                >
                  + Thêm màu
                </button>
              </div>

              {/* Color Stops Explanation */}
              <div className="mb-3 p-3 bg-blue-900/20 rounded-md border border-blue-500/30">
                <p className="text-blue-200 text-xs mb-2">
                  💡 <strong>Color Stops:</strong> Vị trí % quyết định gradient
                  hiển thị ở đâu
                </p>
                <div className="text-blue-200 text-xs space-y-1">
                  <div>
                    • <strong>0%:</strong> Bắt đầu từ đầu phần tử
                  </div>
                  <div>
                    • <strong>50%:</strong> Ở giữa phần tử
                  </div>
                  <div>
                    • <strong>100%:</strong> Kết thúc ở cuối phần tử
                  </div>
                  <div>
                    • <strong>20%, 80%:</strong> Gradient chỉ hiển thị từ 20%
                    đến 80%
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                {stops.map((stop, index) => (
                  <div
                    key={`stop-${stop.color}-${stop.position}`}
                    className="flex items-center gap-2"
                  >
                    <Input
                      className="w-16 h-10 p-1 bg-transparent border-white/20"
                      type="color"
                      value={stop.color}
                      onChange={e => updateStop(index, "color", e.target.value)}
                    />
                    <Input
                      className="flex-1 bg-white/10 border-white/20 text-white"
                      max="100"
                      min="0"
                      placeholder="Vị trí %"
                      type="number"
                      value={stop.position}
                      onChange={e =>
                        updateStop(index, "position", parseInt(e.target.value))
                      }
                    />
                    <span className="text-white text-sm w-8">%</span>
                    {stops.length > 2 && (
                      <button
                        className="px-2 py-1 text-sm bg-red-600 text-white rounded-md hover:bg-red-700"
                        onClick={() => removeStop(index)}
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Quick Position Presets */}
              <div className="mt-3">
                <label className="block text-sm font-medium text-white mb-2">
                  Vị trí nhanh
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { name: "Full", positions: [0, 100] },
                    { name: "Center", positions: [20, 80] },
                    { name: "Split", positions: [0, 49, 51, 100] },
                  ].map(preset => (
                    <button
                      key={`preset-${preset.name}`}
                      className="px-2 py-1 text-xs bg-white/10 text-white rounded hover:bg-white/20 transition-colors"
                      disabled={preset.positions.length !== stops.length}
                      onClick={() => {
                        if (preset.positions.length === stops.length) {
                          const newStops = stops.map((stop, i) => ({
                            ...stop,
                            position: preset.positions[i],
                          }));
                          setStops(
                            newStops.sort((a, b) => a.position - b.position),
                          );
                        }
                      }}
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Preset Gradients */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Gradient mẫu
              </label>
              <div className="grid grid-cols-2 gap-2">
                {presetGradients.map(preset => (
                  <button
                    key={preset.name}
                    className="px-3 py-2 text-sm bg-white/10 text-white rounded-md hover:bg-white/20 transition-colors"
                    onClick={() => applyPreset(preset)}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Copy CSS Button */}
            <GradientButton
              className="w-full"
              size="lg"
              variant="success"
              onClick={copyToClipboard}
            >
              📋 Copy CSS
            </GradientButton>
          </CardContent>
        </Card>

        {/* Preview Panel */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Preview</CardTitle>
            <CardDescription className="text-gray-300">
              Xem trước gradient trong thời gian thực
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Main Preview */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-white">
                Gradient chính
              </label>
              <div
                className="w-full h-32 rounded-lg shadow-lg transition-all duration-300"
                style={{ background: generateGradientCSS() }}
              />
            </div>

            {/* Button Preview */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-white">
                Preview trên Button
              </label>
              <div className="flex gap-2 flex-wrap">
                <button
                  className="px-6 py-3 rounded-md text-white font-medium transition-all duration-300 hover:scale-105"
                  style={{ background: generateGradientCSS() }}
                >
                  Gradient Button
                </button>
                <button
                  className="px-6 py-3 rounded-full text-white font-medium transition-all duration-300 hover:scale-105"
                  style={{ background: generateGradientCSS() }}
                >
                  Rounded
                </button>
              </div>
            </div>

            {/* CSS Output */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-white">
                CSS Code
              </label>
              <div className="bg-black/30 p-3 rounded-md">
                <code className="text-green-400 text-sm break-all">
                  background: {generateGradientCSS()};
                </code>
              </div>
            </div>

            {/* Properties Display */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-white">
                Thuộc tính hiện tại
              </label>
              <div className="bg-black/30 p-3 rounded-md space-y-1">
                <div className="text-gray-300 text-sm">
                  <span className="text-blue-400">Direction:</span> {direction}
                </div>
                <div className="text-gray-300 text-sm">
                  <span className="text-blue-400">Stops:</span> {stops.length}
                </div>
                {stops.map((stop, _index) => (
                  <div
                    key={`display-${stop.color}-${stop.position}`}
                    className="text-gray-300 text-sm ml-2"
                  >
                    <span className="text-green-400">Stop {_index + 1}:</span>{" "}
                    {stop.color} at {stop.position}%
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Stop Representation */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-white">
                Biểu diễn trực quan
              </label>
              <div className="bg-black/30 p-3 rounded-md">
                <div className="relative w-full h-6 bg-gray-700 rounded">
                  {stops.map((stop, index) => (
                    <div
                      key={`visual-${stop.color}-${stop.position}`}
                      className="absolute top-0 w-0.5 h-full bg-white"
                      style={{ left: `${stop.position}%` }}
                    >
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-white">
                        {stop.position}%
                      </div>
                      <div
                        className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full border-2 border-white"
                        style={{ backgroundColor: stop.color }}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>0%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
