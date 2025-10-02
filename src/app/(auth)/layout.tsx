import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import Snowfall from '@/components/ui/snowfall';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-background p-4 overflow-hidden">
      <Snowfall />
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[400px] z-10">
        <div className="flex flex-col space-y-2 text-center">
          <Link href="/" className="flex items-center justify-center gap-2 mb-4">
            <ShieldAlert className="w-10 h-10 text-primary" />
            <h1 className="text-3xl font-bold text-primary">MediVault</h1>
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
