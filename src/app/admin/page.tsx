"use client";

import React, { useState } from 'react';
import { generateAdminContent } from '@/ai/flows/admin-blog-faq-content-generator';
import { summarizeTestimonial } from '@/ai/flows/admin-testimonial-summarizer';
import { adminCourseDescriptionGenerator } from '@/ai/flows/admin-course-description-generator';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Shield, Sparkles, Loader2, Save, GraduationCap, Quote, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AdminDashboard() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleGenerateContent = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const keywordsRaw = formData.get('keywords') as string;
    const keywords = keywordsRaw ? keywordsRaw.split(',').map(k => k.trim()).filter(k => k) : [];
    
    try {
      const data = await generateAdminContent({
        contentType: formData.get('type') as any,
        topic: formData.get('topic') as string,
        keywords: keywords.length > 0 ? keywords : undefined,
      });
      setResult(data.generatedContent);
      toast({ title: "Success", description: "Content generated successfully" });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to generate content" });
    } finally {
      setLoading(false);
    }
  };

  const handleSummarize = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      const data = await summarizeTestimonial({
        rawTestimonial: formData.get('raw') as string,
      });
      setResult(data.summarizedStory);
      toast({ title: "Refined", description: "Testimonial summarized successfully" });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to summarize" });
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateCourse = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const features = (formData.get('features') as string).split('\n').filter(f => f.trim());
    
    try {
      const data = await adminCourseDescriptionGenerator({
        title: formData.get('title') as string,
        keyFeatures: features,
      });
      setResult(data.description);
      toast({ title: "Built", description: "Course description generated" });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to generate course description" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-8 font-body">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-10 h-10 text-accent" />
            <div>
              <h1 className="text-3xl font-black">ADMIN CONSOLE</h1>
              <p className="text-sm text-muted-foreground uppercase tracking-widest">The Forces Academy Management</p>
            </div>
          </div>
          <Button variant="outline" className="border-accent text-accent" onClick={() => window.location.href = '/'}>BACK TO SITE</Button>
        </header>

        <Tabs defaultValue="content" className="w-full">
          <TabsList className="bg-secondary/50 p-1">
            <TabsTrigger value="content" className="gap-2"><FileText className="w-4 h-4" /> Content Assistant</TabsTrigger>
            <TabsTrigger value="testimonials" className="gap-2"><Quote className="w-4 h-4" /> Testimonials Refiner</TabsTrigger>
            <TabsTrigger value="courses" className="gap-2"><GraduationCap className="w-4 h-4" /> Course Builder</TabsTrigger>
          </TabsList>

          <div className="grid md:grid-cols-2 gap-8 mt-6">
            <div className="space-y-6">
              <TabsContent value="content">
                <Card className="bg-secondary/30 border-white/10">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-accent" /> AI Content Generator
                    </CardTitle>
                    <CardDescription>Generate ISSB tips, blog posts, or FAQ answers instantly.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleGenerateContent} className="space-y-4">
                      <div className="space-y-2">
                        <Label>Content Type</Label>
                        <select name="type" className="w-full bg-background border border-white/10 rounded-md p-2 text-sm">
                          <option value="issbTip">ISSB Tip</option>
                          <option value="blogPost">Blog Post</option>
                          <option value="faqAnswer">FAQ Answer</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label>Topic / Question</Label>
                        <Input name="topic" placeholder="How to master GTO tasks?" required />
                      </div>
                      <div className="space-y-2">
                        <Label>Keywords (Comma separated)</Label>
                        <Input name="keywords" placeholder="leadership, group dynamics, outdoor" />
                      </div>
                      <Button type="submit" disabled={loading} className="w-full bg-accent text-black font-bold">
                        {loading ? <Loader2 className="animate-spin mr-2" /> : "GENERATE CONTENT"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="testimonials">
                <Card className="bg-secondary/30 border-white/10">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Quote className="w-5 h-5 text-accent" /> Refine Success Stories
                    </CardTitle>
                    <CardDescription>Paste raw student feedback to create professional website testimonials.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSummarize} className="space-y-4">
                      <div className="space-y-2">
                        <Label>Raw Testimonial</Label>
                        <Textarea name="raw" placeholder="Paste feedback here..." className="min-h-[200px]" required />
                      </div>
                      <Button type="submit" disabled={loading} className="w-full bg-accent text-black font-bold">
                        {loading ? <Loader2 className="animate-spin mr-2" /> : "SUMMARIZE & REFINE"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="courses">
                <Card className="bg-secondary/30 border-white/10">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-accent" /> Course Builder
                    </CardTitle>
                    <CardDescription>Generate compelling descriptions for new academy programs.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleGenerateCourse} className="space-y-4">
                      <div className="space-y-2">
                        <Label>Course Title</Label>
                        <Input name="title" placeholder="Advanced ISSB Psychological Module" required />
                      </div>
                      <div className="space-y-2">
                        <Label>Key Features (One per line)</Label>
                        <Textarea name="features" placeholder="Expert interview prep&#10;Personality Grooming&#10;Retired Officer Panels" className="min-h-[150px]" required />
                      </div>
                      <Button type="submit" disabled={loading} className="w-full bg-accent text-black font-bold">
                        {loading ? <Loader2 className="animate-spin mr-2" /> : "GENERATE DESCRIPTION"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </div>

            <div className="h-full">
              <Card className="bg-secondary/10 border-white/5 border-dashed h-full flex flex-col">
                <CardHeader>
                  <CardTitle>Output Result</CardTitle>
                  <CardDescription>The AI generated content will appear below.</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 min-h-[400px] bg-black/40 rounded-lg m-6 mt-0 p-6 font-mono text-sm overflow-auto whitespace-pre-wrap">
                  {result || "Waiting for your input..."}
                  {result && (
                    <div className="mt-8 flex gap-4 pt-6 border-t border-white/10">
                      <Button className="gap-2" size="sm" onClick={() => {
                        navigator.clipboard.writeText(result);
                        toast({ title: "Copied", description: "Result copied to clipboard" });
                      }}>
                        <Save className="w-4 h-4" /> COPY TEXT
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
