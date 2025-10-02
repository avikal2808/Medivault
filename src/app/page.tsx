import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, ShieldAlert, Pill, ShieldCheck, Calculator, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-bold text-primary">MediVault</h1>
        </div>
        <nav className="flex items-center gap-4">
           <Button variant="ghost" asChild>
            <Link href="/calorie-calculator">Calorie Calculator</Link>
          </Button>
           <Button variant="ghost" asChild>
            <Link href="/emergency">Emergency</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/register">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-grow">
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground">
              Your Health, Secured and Simplified
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
              MediVault is your personal digital vault for medical records,
              emergency information, and more. Access your vital health data
              anytime, anywhere, with peace of mind.
            </p>
            <div className="mt-8 flex justify-center">
               <Link href="/register" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1AA6B7] to-[#17C3B2] px-7 py-3.5 text-lg font-bold text-white shadow-lg transition-transform duration-200 ease-in-out hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-primary/50">
                Start Securing Your Health
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        <section id="features" className="py-20 bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold text-foreground">
                All-in-One Health Management
              </h3>
              <p className="mt-2 text-lg text-muted-foreground">
                Everything you need to manage your health securely.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureCard
                icon={<ShieldCheck className="w-10 h-10 text-primary" />}
                title="Secure User Authentication"
                description="Your data is protected with industry-leading security standards and secure login."
                animationDelay="100ms"
              />
              <FeatureCard
                icon={<FileText className="w-10 h-10 text-primary" />}
                title="Medical Record Management"
                description="Easily upload, store, and access your medical documents and history in one place."
                 animationDelay="200ms"
              />
              <FeatureCard
                icon={<ShieldAlert className="w-10 h-10 text-primary" />}
                title="Emergency Card"
                description="Create a digital emergency card with contacts and critical medical info for first responders."
                 animationDelay="300ms"
              />
              <FeatureCard
                icon={<Pill className="w-10 h-10 text-primary" />}
                title="Medicine Information"
                description="Quickly look up information about your medications, including dosage and side effects."
                 animationDelay="400ms"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MediVault. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  animationDelay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  animationDelay?: string;
}) {
  return (
    <Card 
        className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card animate-fade-in-up"
        style={{ animationDelay }}
    >
      <CardHeader className="items-center">
        {icon}
        <CardTitle className="mt-4">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
