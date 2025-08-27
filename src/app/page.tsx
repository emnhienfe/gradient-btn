import { GradientButton } from "@/components/GradientButton";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            Gradient Button Showcase
          </h1>
          <p className="text-xl text-gray-300">
            Next.js 15 + Tailwind CSS + shadcn/ui + CSS Modules
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Primary Gradient</CardTitle>
              <CardDescription className="text-gray-300">
                Beautiful blue to purple gradient
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <GradientButton size="lg" variant="primary">
                Primary Button
              </GradientButton>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Secondary Gradient</CardTitle>
              <CardDescription className="text-gray-300">
                Pink to red gradient
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <GradientButton size="lg" variant="secondary">
                Secondary Button
              </GradientButton>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Success Gradient</CardTitle>
              <CardDescription className="text-gray-300">
                Blue to cyan gradient
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <GradientButton size="lg" variant="success">
                Success Button
              </GradientButton>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Warning Gradient</CardTitle>
              <CardDescription className="text-gray-300">
                Pink to yellow gradient
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <GradientButton size="lg" variant="warning">
                Warning Button
              </GradientButton>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Danger Gradient</CardTitle>
              <CardDescription className="text-gray-300">
                Pink to light pink gradient
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <GradientButton size="lg" variant="danger">
                Danger Button
              </GradientButton>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Size Variants</CardTitle>
              <CardDescription className="text-gray-300">
                Different button sizes
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 items-center">
              <GradientButton size="sm" variant="primary">
                Small
              </GradientButton>
              <GradientButton size="md" variant="primary">
                Medium
              </GradientButton>
              <GradientButton size="lg" variant="primary">
                Large
              </GradientButton>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <p className="text-gray-400 text-sm">
            Built with Next.js 15, Tailwind CSS, shadcn/ui, and CSS Modules
          </p>
        </div>
      </div>
    </main>
  );
}
