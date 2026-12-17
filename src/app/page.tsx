import { ChatWidget } from '@/components/chat/ChatWidget';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { BarChart, Bot, Palette } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-card/80 backdrop-blur-sm border-b sticky top-0 z-40">
        <nav className="container mx-auto flex justify-between items-center p-4">
          <div className="font-bold text-xl text-primary font-headline flex items-center gap-2">
            <Bot />
            EmbedAI
          </div>
          <Button>Get Started</Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="text-center py-20 md:py-32">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 leading-tight">
              The Future of Customer Interaction
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Integrate a powerful, AI-driven chat widget into your website in
              minutes. Experience seamless communication and boost user
              engagement.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg">Request a Demo</Button>
              <Button size="lg" variant="outline">
                View Pricing
              </Button>
            </div>
          </div>
        </section>
        <section className="py-20 md:py-24 bg-card/50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-accent/10 text-accent p-3 rounded-full w-fit mb-4">
                    <Palette className="w-8 h-8" />
                  </div>
                  <CardTitle>Easy Integration</CardTitle>
                  <CardDescription>Just one line of code</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>
                    Embed our chat widget with a simple script tag. No complex
                    setup required.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-accent/10 text-accent p-3 rounded-full w-fit mb-4">
                    <Bot className="w-8 h-8" />
                  </div>
                  <CardTitle>Fully Customizable</CardTitle>
                  <CardDescription>Match your brand&apos;s look and feel</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>
                    Configure colors, fonts, and more to create a seamless
                    experience for your users.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-accent/10 text-accent p-3 rounded-full w-fit mb-4">
                    <BarChart className="w-8 h-8" />
                  </div>
                  <CardTitle>AI-Powered</CardTitle>
                  <CardDescription>Smart, contextual conversations</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>
                    Leverage generative AI to provide instant, relevant answers
                    to user queries.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-muted">
        <div className="container mx-auto text-center text-muted-foreground py-6 px-4">
          <p>&copy; 2024 EmbedAI. All rights reserved.</p>
        </div>
      </footer>
      <ChatWidget />
    </div>
  );
}
