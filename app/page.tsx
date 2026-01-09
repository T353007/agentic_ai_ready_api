import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BookOpen, Code, Shield } from "lucide-react";
import { getAllModules } from "@/lib/content/loaders";
import { getTotalLessons, getTotalEstimatedHours } from "@/lib/content/utils";
import { formatTime } from "@/lib/utils";
import { ModuleCard } from "@/components/course/ModuleCard";

export default function HomePage() {
  const modules = getAllModules();
  const totalLessons = getTotalLessons();
  const totalHours = getTotalEstimatedHours();

  const features = [
    {
      icon: BookOpen,
      title: "PM ↔ Dev Conversations",
      description: "Learn through realistic dialogues between a product manager and engineer at Meridian Fintech",
    },
    {
      icon: Code,
      title: "Practical Examples",
      description: "Real-world code for idempotency, error handling, retries, and agent recovery patterns",
    },
    {
      icon: Shield,
      title: "Production-Ready",
      description: "Checklists, guardrails, and operator notes for shipping APIs that agents can safely call",
    },
  ];

  return (
    <div className="container py-12">
      {/* Hero Section */}
      <section className="text-center py-12 md:py-20 space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Building Agent-Ready APIs
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          AI agents are calling your APIs. Are they ready?
          <br />
          Learn to build deterministic, idempotent, and observable APIs that autonomous agents can safely use.
        </p>
        <div className="flex items-center justify-center gap-4 pt-4">
          <Link href="/learning-path">
            <Button size="lg" className="text-lg px-8">
              Start Learning
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 py-12">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold">{modules.length}</CardTitle>
            <CardDescription>Modules</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold">{totalLessons}</CardTitle>
            <CardDescription>Lessons</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold">{formatTime(totalHours * 60)}</CardTitle>
            <CardDescription>Estimated Learning Time</CardDescription>
          </CardHeader>
        </Card>
      </section>

      {/* Features */}
      <section className="py-12">
        <h2 className="text-3xl font-bold text-center mb-12">What You&apos;ll Learn</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <Card key={idx}>
              <CardHeader>
                <feature.icon className="h-12 w-12 text-primary mb-4" />
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="py-12">
        <Card className="bg-muted/50">
          <CardContent className="py-8">
            <blockquote className="text-lg italic text-center space-y-2">
              <p>&ldquo;Our AI assistant tried to fund a loan, order coffee, and cancel a Kubernetes node with the same API call.&rdquo;</p>
              <p className="text-base">&ldquo;So it works?&rdquo;</p>
              <p>&ldquo;Depends on whether you ask the SRE team or the barista.&rdquo;</p>
              <footer className="text-sm text-muted-foreground mt-4">— PM & Dev at Meridian Fintech</footer>
            </blockquote>
          </CardContent>
        </Card>
      </section>

      {/* Modules Preview */}
      {modules.length > 0 && (
        <section className="py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Course Modules</h2>
            <Link href="/learning-path">
              <Button variant="outline">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module) => (
              <ModuleCard key={module.id} module={module} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
