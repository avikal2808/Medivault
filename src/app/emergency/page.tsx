
'use client';

import { useState } from 'react';
import {
  Heart,
  HelpCircle,
  Phone,
  Search,
  ShieldAlert,
  Wind,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';

type AidInfo = {
  id: string;
  title: string;
  icon: React.ReactNode;
  signs?: string;
  content: {
    heading: string;
    points: string[];
  }[];
  keywords: string;
};

const emergencyInfo: AidInfo[] = [
  {
    id: 'heart-attack',
    title: 'Heart Attack Response',
    icon: <Heart className="w-8 h-8" />,
    signs:
      'Chest pain/pressure, pain radiating to arm/jaw/back, shortness of breath, sweating, nausea.',
    content: [
      {
        heading: 'Actions',
        points: [
          '**Call emergency services immediately (e.g., 108 in India, 911 in USA).**',
          'Keep the person calm and seated.',
          'Loosen tight clothing.',
          'If conscious and not allergic, give 1 adult aspirin (300 mg) to chew slowly.',
          'If the person becomes unresponsive, start CPR.',
        ],
      },
    ],
    keywords: 'heart attack chest pain aspirin cpr',
  },
  {
    id: 'cpr',
    title: 'CPR Instructions',
    icon: <HelpCircle className="w-8 h-8" />,
    content: [
      {
        heading: 'For Adults:',
        points: [
          'Place the heel of one hand on the center of the chest, other hand on top.',
          '**Push hard and fast** — 100–120 compressions per minute, depth 5–6 cm.',
          'If trained, give 2 rescue breaths after every 30 compressions.',
          'If untrained, continue hands-only CPR until help arrives.',
        ],
      },
      {
        heading: 'For Children/Infants:',
        points: [
          'Use 2 fingers for infants, 1 hand for children; compress ~4 cm depth.',
        ],
      },
    ],
    keywords: 'cpr cardiopulmonary resuscitation unresponsive breathing compression',
  },
  {
    id: 'choking',
    title: 'Choking Response',
    icon: <Wind className="w-8 h-8" />,
    content: [
      {
        heading: 'Adult/Child:',
        points: [
          'Perform **Heimlich maneuver** — stand behind, wrap arms around waist, make a fist above the navel, thrust inward & upward until object is expelled.',
        ],
      },
      {
        heading: 'Infants:',
        points: [
          'Give **5 back blows** followed by **5 chest thrusts**, repeat until object clears.',
        ],
      },
    ],
    keywords: 'choking heimlich maneuver back blows thrusts',
  },
  {
    id: 'bleeding',
    title: 'Severe Bleeding Control',
    icon: <ShieldAlert className="w-8 h-8" />,
    content: [
      {
        heading: 'Actions',
        points: [
          'Apply **firm, direct pressure** to the wound using a clean cloth or dressing.',
          'If bleeding continues, apply more layers; **do not remove soaked cloths.**',
          'If possible, raise injured part above heart level.',
          'Use a tourniquet only if professional help is delayed.',
        ],
      },
    ],
    keywords: 'bleeding cut wound pressure tourniquet',
  },
  {
    id: 'stroke',
    title: 'Stroke Recognition – FAST',
    icon: <HelpCircle className="w-8 h-8" />,
    content: [
      {
        heading: 'Follow FAST:',
        points: [
          '**Face:** Ask them to smile — does one side droop?',
          '**Arms:** Ask them to raise both arms — does one drift down?',
          '**Speech:** Ask them to repeat a simple phrase — is speech slurred?',
          '**Time: Call emergency services immediately if any sign is present.**',
        ],
      },
    ],
    keywords: 'stroke fast face arms speech time',
  },
  {
    id: 'burns',
    title: 'Burns',
    icon: <ShieldAlert className="w-8 h-8" />,
    content: [
      {
        heading: 'Minor (First-Degree):',
        points: [
          '**Cool under running water for 10–20 minutes**; do not apply ice.',
        ],
      },
      {
        heading: 'Severe (Second/Third-Degree):',
        points: [
          'Cover loosely with sterile cloth; **do not pop blisters**; seek medical help immediately.',
        ],
      },
    ],
    keywords: 'burns first degree second third blister',
  },
  {
    id: 'fractures',
    title: 'Fractures & Sprains',
    icon: <HelpCircle className="w-8 h-8" />,
    content: [
      {
        heading: 'Actions',
        points: [
          '**Keep injured limb still**; do not attempt to realign bones.',
          'Use splints or sling to immobilize.',
          'Apply ice packs wrapped in cloth to reduce swelling.',
          'Seek professional help as soon as possible.',
        ],
      },
    ],
    keywords: 'fracture sprain broken bone splint immobilize',
  },
];

const renderPoint = (point: string) => {
    const parts = point.split('**');
    return (
        <p>
            {parts.map((part, index) =>
                index % 2 === 1 ? <strong key={index}>{part}</strong> : part
            )}
        </p>
    );
};


export default function EmergencyPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredInfo = emergencyInfo.filter((item) =>
    item.keywords.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-background min-h-screen">
      <header className="sticky top-0 z-50 bg-card border-b shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
                <Link href="/" className="flex items-center gap-2 text-primary">
                    <ShieldAlert className="w-8 h-8" />
                    <h1 className="text-2xl font-bold">MediVault</h1>
                </Link>
                <Button asChild variant="destructive">
                    <a href="tel:108">
                        <Phone className="mr-2" /> Call 108
                    </a>
                </Button>
            </div>
            <div className="py-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search for an emergency (e.g., 'Choking')"
                        className="w-full pl-10 text-base"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {filteredInfo.length > 0 ? (
            filteredInfo.map((item) => (
              <Card key={item.id} className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-primary text-2xl">
                    <div className="text-destructive">{item.icon}</div>
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {item.signs && (
                    <div>
                      <h3 className="font-bold text-lg text-foreground">Signs:</h3>
                      <p className="text-muted-foreground">{item.signs}</p>
                    </div>
                  )}
                  {item.content.map((section, index) => (
                    <div key={index}>
                      <h3 className="font-bold text-lg text-foreground">{section.heading}</h3>
                      <ul className="space-y-2 list-inside mt-2">
                        {section.points.map((point, pIndex) => (
                          <li key={pIndex} className="text-muted-foreground flex gap-2 items-start">
                             <span className="text-destructive mt-1.5">&#8226;</span>
                             {renderPoint(point)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-16">
                 <p className="text-xl font-semibold text-foreground">No results found for "{searchTerm}"</p>
                <p className="text-muted-foreground mt-2">Please try a different search term or clear the search bar.</p>
            </div>
          )}
        </div>
      </main>

        <footer className="py-8 bg-background mt-8 border-t">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
                <p>
                    Disclaimer: This information is for first aid guidance only.
                    Always call emergency services for serious medical situations.
                </p>
                <p className="mt-2">&copy; {new Date().getFullYear()} MediVault. All rights reserved.</p>
            </div>
        </footer>
    </div>
  );
}
