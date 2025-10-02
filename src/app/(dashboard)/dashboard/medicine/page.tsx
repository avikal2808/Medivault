'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Loader2, Pill } from 'lucide-react';
import { searchMedicine, type MedicineInfo } from '@/ai/flows/medicine-search-flow';


export default function MedicineInfoPage() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<MedicineInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setIsLoading(true);
    setSearched(true);
    setError(null);
    setResult(null);

    try {
      const data = await searchMedicine({ query });
      setResult(data);
    } catch (err) {
      console.error(err);
      setError('An error occurred while searching. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Medicine Information</CardTitle>
        <CardDescription>
          Search for information about medications.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSearch} className="flex gap-2 mb-8">
          <Input
            type="search"
            placeholder="e.g., Ibuprofen"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-grow"
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Search className="mr-2 h-4 w-4" />
            )}
            Search
          </Button>
        </form>

        {isLoading && (
          <div className="flex justify-center items-center py-10">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}
        
        {error && (
            <div className="text-center py-10 text-destructive">
                <p className="font-semibold">{error}</p>
            </div>
        )}

        {!isLoading && searched && !result && !error && (
          <div className="text-center py-10">
            <p className="font-semibold">No results found for "{query}"</p>
            <p className="text-muted-foreground">Please check the spelling or try another medication.</p>
          </div>
        )}

        {!isLoading && result && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
              <Pill className="h-6 w-6" /> {result.name}
            </h2>
            <div>
              <h3 className="font-semibold text-lg">Description</h3>
              <p className="text-muted-foreground">{result.description}</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Dosage Information</h3>
              <p className="text-muted-foreground">{result.dosage}</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Common Side Effects</h3>
              <ul className="list-disc list-inside text-muted-foreground">
                {result.sideEffects.map((effect, index) => (
                  <li key={index}>{effect}</li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-muted-foreground italic pt-4 border-t">
              Disclaimer: This information is for educational purposes only. Always consult with a healthcare professional for medical advice.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
