'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { getMealPlans, regenerateMealPlan, type MealPlan } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import { Eye, RefreshCw } from 'lucide-react';

export default function PlansPage() {
  const [plans, setPlans] = useState<MealPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<MealPlan | null>(null);
  const [regenerating, setRegenerating] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const data = await getMealPlans();
        setPlans(data);
      } catch (error) {
        console.error('Error fetching meal plans:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  const handleRegenerate = async (planId: string) => {
    setRegenerating(planId);
    try {
      await regenerateMealPlan(planId);
      // Refresh plans
      const data = await getMealPlans();
      setPlans(data);
    } catch (error) {
      console.error('Error regenerating plan:', error);
      alert('Failed to regenerate meal plan');
    } finally {
      setRegenerating(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Meal Plans</h1>
        <p className="text-muted-foreground">
          View and manage generated meal plans
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generated Plans</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-2">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-16" />
              ))}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Plan ID</TableHead>
                  <TableHead>User ID</TableHead>
                  <TableHead>Generated Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {plans.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground">
                      No meal plans found
                    </TableCell>
                  </TableRow>
                ) : (
                  plans.map((plan) => (
                    <TableRow key={plan.id}>
                      <TableCell className="font-mono text-sm">{plan.id}</TableCell>
                      <TableCell className="font-mono text-sm">{plan.userId}</TableCell>
                      <TableCell>{formatDate(plan.generatedDate)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setSelectedPlan(plan)}
                              >
                                <Eye className="mr-2 h-4 w-4" />
                                View
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-h-[80vh] max-w-3xl overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>Meal Plan Details</DialogTitle>
                                <DialogDescription>
                                  Plan ID: {plan.id}
                                </DialogDescription>
                              </DialogHeader>
                              <div className="mt-4">
                                <pre className="overflow-auto rounded-lg bg-gray-50 p-4 text-xs">
                                  {JSON.stringify(plan.plan, null, 2)}
                                </pre>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleRegenerate(plan.id)}
                            disabled={regenerating === plan.id}
                          >
                            <RefreshCw
                              className={`mr-2 h-4 w-4 ${
                                regenerating === plan.id ? 'animate-spin' : ''
                              }`}
                            />
                            Regenerate
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

