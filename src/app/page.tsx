import { GradientPlayground } from "@/components/GradientPlayground";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="container mx-auto">
        {/* Gradient Playground Section */}
        <div className="mb-12">
          <GradientPlayground />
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
