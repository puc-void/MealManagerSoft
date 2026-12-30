import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Utensils } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
    },
  },
});

function SetupHome() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center gap-2 text-primary mb-1">
            <Utensils className="h-5 w-5" />
            <span className="text-sm font-semibold tracking-wide uppercase">SmartMeal</span>
          </div>
          <CardTitle className="text-xl">Phase 1 Environment Ready</CardTitle>
          <CardDescription>
            React, Vite, TypeScript, Tailwind CSS, and shadcn/ui are configured for the Two-Meal (Lunch &amp; Dinner) Mess Management platform.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between text-xs text-muted-foreground">
          <span>API: {import.meta.env.VITE_API_URL}</span>
          <Button size="sm" variant="outline">
            Ready
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<SetupHome />} />
        </Routes>
        <Toaster position="top-right" richColors={false} />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;

