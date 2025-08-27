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

interface RadialGradientStop {
  color: string;
  position: number;
}

interface RadialGradientPlaygroundProps {
  className?: string;
}

export const RadialGradientPlayground: React.FC<RadialGradientPlaygroundProps> = ({
  className,
}) => {
  const [shape, setShape] = useState<string>("circle");
  const [size, setSize] = useState<string>("farthest-corner");
  const [centerX, setCenterX] = useState<number>(50);
  const [centerY, setCenterY] = useState<number>(50);
  const [stops, setStops] = useState<RadialGradientStop[]>([
    { color: "#ff6b6b", position: 0 },
    { color: "#4ecdc4", position: 100 },
  ]);

  const addStop = () => {
    if (stops.length < 5) {
      const newStop: RadialGradientStop = {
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
    field: keyof RadialGradientStop,
    value: string | number,
  ) => {
    const newStops = [...stops];
    newStops[index] = { ...newStops[index], [field]: value };
    setStops(newStops.sort((a, b) => a.position - b.position));
  };

  const generateRadialGradientCSS = () => {
    const stopsString = stops
      .map(stop => `${stop.color} ${stop.position}%`)
      .join(", ");
    return `radial-gradient(${shape} ${size} at ${centerX}% ${centerY}%, ${stopsString})`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateRadialGradientCSS());
  };

  const presetRadialGradients = [
    {
      name: "Sunset",
      shape: "circle",
      size: "farthest-corner",
      centerX: 50,
      centerY: 50,
      stops: [
        { color: "#ff9a9e", position: 0 },
        { color: "#fecfef", position: 100 },
      ],
    },
    {
      name: "Ocean",
      shape: "ellipse",
      size: "farthest-side",
      centerX: 30,
      centerY: 70,
      stops: [
        { color: "#667eea", position: 0 },
        { color: "#764ba2", position: 100 },
      ],
    },
    {
      name: "Forest",
      shape: "circle",
      size: "closest-side",
      centerX: 80,
      centerY: 20,
      stops: [
        { color: "#4facfe", position: 0 },
        { color: "#00f2fe", position: 100 },
      ],
    },
    {
      name: "Fire",
      shape: "ellipse",
      size: "closest-corner",
      centerX: 20,
      centerY: 80,
      stops: [
        { color: "#fa709a", position: 0 },
        { color: "#fee140", position: 100 },
      ],
    },
    {
      name: "Aurora",
      shape: "circle",
      size: "farthest-side",
      centerX: 70,
      centerY: 30,
      stops: [
        { color: "#a8edea", position: 0 },
        { color: "#fed6e3", position: 100 },
      ],
    },
  ];

  const applyPreset = (preset: (typeof presetRadialGradients)[0]) => {
    setShape(preset.shape);
    setSize(preset.size);
    setCenterX(preset.centerX);
    setCenterY(preset.centerY);
    setStops([...preset.stops]);
  };

  return (
    <div 
      className={`space-y-6 ${className}`}
      style={{
        background: "radial-gradient(circle at 50% 50%, rgba(255, 107, 107, 0.1) 0%, rgba(78, 205, 196, 0.1) 100%)",
        padding: "2rem",
        borderRadius: "1rem",
        border: "1px solid rgba(255, 255, 255, 0.1)"
      }}
    >
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">
          🌊 Radial Gradient Playground
        </h2>
        <p className="text-gray-300 mb-4">
          Thử nghiệm với các thuộc tính của radial gradient
        </p>
        
        {/* Comprehensive Parameter Description */}
        <div className="max-w-6xl mx-auto bg-black/40 backdrop-blur-sm rounded-lg p-6 border border-white/20 mb-6">
          <h3 className="text-xl font-semibold text-white mb-4 text-center">
            📚 Thông số Radial Gradient
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-sm">
            <div className="space-y-3">
              <h4 className="text-lg font-medium text-blue-300">🔵 Shape (Hình dạng)</h4>
              <div className="space-y-2 text-gray-300">
                <div><strong>circle:</strong> Hình tròn hoàn hảo</div>
                <div><strong>ellipse:</strong> Hình bầu dục (mặc định)</div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="text-lg font-medium text-green-300">📏 Size (Kích thước)</h4>
              <div className="space-y-2 text-gray-300">
                <div><strong>closest-side:</strong> Chạm cạnh gần nhất</div>
                <div><strong>closest-corner:</strong> Chạm góc gần nhất</div>
                <div><strong>farthest-side:</strong> Chạm cạnh xa nhất</div>
                <div><strong>farthest-corner:</strong> Chạm góc xa nhất (mặc định)</div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="text-lg font-medium text-purple-300">📍 Center (Tâm)</h4>
              <div className="space-y-2 text-gray-300">
                <div><strong>50% 50%:</strong> Giữa phần tử</div>
                <div><strong>0% 0%:</strong> Góc trên-trái</div>
                <div><strong>100% 100%:</strong> Góc dưới-phải</div>
                <div><strong>20% 80%:</strong> Tùy chỉnh vị trí</div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="text-lg font-medium text-yellow-300">🎨 Color Stops</h4>
              <div className="space-y-2 text-gray-300">
                <div><strong>Color:</strong> Màu sắc (hex, rgb, rgba, hsl, hsla)</div>
                <div><strong>Position:</strong> Vị trí (0%, 25%, 50%, 75%, 100%)</div>
                <div><strong>Transparency:</strong> Sử dụng rgba() hoặc hsla()</div>
                <div><strong>Multiple stops:</strong> Tối đa 5 điểm màu</div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-md border border-blue-500/30">
            <h5 className="text-white font-medium mb-3">💡 Cú pháp cơ bản:</h5>
            <div className="space-y-2 text-sm">
              <div className="text-gray-300">
                <strong>Đơn giản:</strong> <code className="text-green-400">radial-gradient(#ff0000, #00ff00)</code>
              </div>
              <div className="text-gray-300">
                <strong>Với shape:</strong> <code className="text-green-400">radial-gradient(circle, #ff0000, #00ff00)</code>
              </div>
              <div className="text-gray-300">
                <strong>Với size:</strong> <code className="text-green-400">radial-gradient(circle closest-side, #ff0000, #00ff00)</code>
              </div>
              <div className="text-gray-300">
                <strong>Với center:</strong> <code className="text-green-400">radial-gradient(circle at 30% 70%, #ff0000, #00ff00)</code>
              </div>
              <div className="text-gray-300">
                <strong>Đầy đủ:</strong> <code className="text-green-400">radial-gradient(ellipse farthest-corner at 50% 50%, #ff0000 0%, #00ff00 100%)</code>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controls Panel */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white">🎛️ Điều chỉnh Radial Gradient</CardTitle>
            <CardDescription className="text-gray-300">
              Thay đổi các thuộc tính để tạo radial gradient tùy chỉnh
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Shape Control */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                🔵 Hình dạng Gradient
              </label>
              <div className="grid grid-cols-2 gap-2">
                {["circle", "ellipse"].map(shapeOption => (
                  <button
                    key={shapeOption}
                    className={`px-3 py-2 rounded-md text-sm transition-colors ${
                      shape === shapeOption
                        ? "bg-blue-600 text-white"
                        : "bg-white/10 text-gray-300 hover:bg-white/20"
                    }`}
                    onClick={() => setShape(shapeOption)}
                  >
                    {shapeOption}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Control */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                📏 Kích thước Gradient
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  "closest-side",
                  "closest-corner",
                  "farthest-side",
                  "farthest-corner",
                ].map(sizeOption => (
                  <button
                    key={sizeOption}
                    className={`px-3 py-2 rounded-md text-sm transition-colors ${
                      size === sizeOption
                        ? "bg-green-600 text-white"
                        : "bg-white/10 text-gray-300 hover:bg-white/20"
                    }`}
                    onClick={() => setSize(sizeOption)}
                  >
                    {sizeOption}
                  </button>
                ))}
              </div>
            </div>

            {/* Center Control */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                📍 Vị trí tâm
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-300 mb-1">X (%)</label>
                  <Input
                    className="bg-white/10 border-white/20 text-white"
                    max="100"
                    min="0"
                    placeholder="Vị trí X"
                    type="number"
                    value={centerX}
                    onChange={e => setCenterX(parseInt(e.target.value))}
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-300 mb-1">Y (%)</label>
                  <Input
                    className="bg-white/10 border-white/20 text-white"
                    max="100"
                    min="0"
                    placeholder="Vị trí Y"
                    type="number"
                    value={centerY}
                    onChange={e => setCenterY(parseInt(e.target.value))}
                  />
                </div>
              </div>
              
              {/* Quick Center Presets */}
              <div className="mt-3">
                <label className="block text-xs text-gray-300 mb-2">Vị trí nhanh</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { name: "Center", x: 50, y: 50 },
                    { name: "Top-Left", x: 0, y: 0 },
                    { name: "Bottom-Right", x: 100, y: 100 },
                  ].map(preset => (
                    <button
                      key={`center-${preset.name}`}
                      className="px-2 py-1 text-xs bg-white/10 text-white rounded hover:bg-white/20 transition-colors"
                      onClick={() => {
                        setCenterX(preset.x);
                        setCenterY(preset.y);
                      }}
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Color Stops */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-white">
                  🎨 Điểm màu ({stops.length}/5)
                </label>
                <button
                  className="px-3 py-1 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={stops.length >= 5}
                  onClick={addStop}
                >
                  + Thêm màu
                </button>
              </div>

              <div className="space-y-2">
                {stops.map((stop, index) => (
                  <div key={`stop-${stop.color}-${stop.position}`} className="flex items-center gap-2">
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
            </div>

            {/* Preset Gradients */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                🎭 Radial Gradient mẫu
              </label>
              <div className="grid grid-cols-2 gap-2">
                {presetRadialGradients.map(preset => (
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
            <button
              className="w-full px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white font-medium rounded-md hover:from-green-700 hover:to-blue-700 transition-all duration-300"
              onClick={copyToClipboard}
            >
              📋 Copy CSS
            </button>
          </CardContent>
        </Card>

        {/* Preview Panel */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white">👁️ Preview</CardTitle>
            <CardDescription className="text-gray-300">
              Xem trước radial gradient trong thời gian thực
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Main Preview */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-white">
                🖼️ Radial Gradient chính
              </label>
              <div
                className="w-full h-32 rounded-lg shadow-lg transition-all duration-300"
                style={{ background: generateRadialGradientCSS() }}
              />
            </div>

            {/* Button Preview */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-white">
                🔘 Preview trên Button
              </label>
              <div className="flex gap-2 flex-wrap">
                <button
                  className="px-6 py-3 rounded-md text-white font-medium transition-all duration-300 hover:scale-105"
                  style={{ background: generateRadialGradientCSS() }}
                >
                  Radial Button
                </button>
                <button
                  className="px-6 py-3 rounded-full text-white font-medium transition-all duration-300 hover:scale-105"
                  style={{ background: generateRadialGradientCSS() }}
                >
                  Rounded
                </button>
              </div>
            </div>

            {/* CSS Output */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-white">
                💻 CSS Code
              </label>
              <div className="bg-black/30 p-3 rounded-md">
                <code className="text-green-400 text-sm break-all">
                  background: {generateRadialGradientCSS()};
                </code>
              </div>
            </div>

            {/* Properties Display */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-white">
                📊 Thuộc tính hiện tại
              </label>
              <div className="bg-black/30 p-3 rounded-md space-y-1">
                <div className="text-gray-300 text-sm">
                  <span className="text-blue-400">Shape:</span> {shape}
                </div>
                <div className="text-gray-300 text-sm">
                  <span className="text-green-400">Size:</span> {size}
                </div>
                <div className="text-gray-300 text-sm">
                  <span className="text-purple-400">Center:</span> {centerX}% {centerY}%
                </div>
                <div className="text-gray-300 text-sm">
                  <span className="text-blue-400">Stops:</span> {stops.length}
                </div>
                {stops.map((stop, _index) => (
                  <div key={`display-${stop.color}-${stop.position}`} className="text-gray-300 text-sm ml-2">
                    <span className="text-green-400">Stop {_index + 1}:</span>{" "}
                    {stop.color} at {stop.position}%
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Representation */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-white">
                📏 Biểu diễn trực quan
              </label>
              <div className="bg-black/30 p-3 rounded-md">
                <div className="relative w-full h-24 bg-gray-700 rounded border border-white/20">
                  {/* Center Point */}
                  <div
                    className="absolute w-3 h-3 bg-red-500 rounded-full border-2 border-white transform -translate-x-1/2 -translate-y-1/2"
                    style={{ 
                      left: `${centerX}%`, 
                      top: `${centerY}%` 
                    }}
                  />
                  
                  {/* Gradient Stops */}
                  {stops.map((stop, _index) => (
                    <div
                      key={`visual-${stop.color}-${stop.position}`}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2"
                      style={{
                        left: `${centerX + (stop.position - 50) * 0.5}%`,
                        top: `${centerY + (stop.position - 50) * 0.5}%`,
                      }}
                    >
                      <div className="w-2 h-2 rounded-full border border-white" style={{ backgroundColor: stop.color }} />
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-white whitespace-nowrap">
                        {stop.position}%
                      </div>
                    </div>
                  ))}
                  
                  {/* Shape Indicator */}
                  <div className="absolute top-2 right-2 text-xs text-white bg-black/50 px-2 py-1 rounded">
                    {shape}
                  </div>
                  <div className="absolute top-2 left-2 text-xs text-white bg-black/50 px-2 py-1 rounded">
                    {size}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

