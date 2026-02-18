'use client';

import { useGame } from '@/context/GameContext';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import * as Tone from 'tone';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import React from 'react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }).max(50),
});

interface PlayerNameModalProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function PlayerNameModal({ isOpen, setIsOpen }: PlayerNameModalProps) {
  const { setPlayerName } = useGame();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      await Tone.start();
      console.log('Audio context started');
      setPlayerName(values.name);
      router.push('/game');
    } catch (e) {
      console.error('Failed to start audio context or navigate:', e);
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: "Could not start the game. Please try again.",
      });
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px] bg-background/80 backdrop-blur-md border-primary/50">
        <DialogHeader>
          <DialogTitle className="glow">Enter the Arena</DialogTitle>
          <DialogDescription>
            Enter your name to begin your challenge against my creaation.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Player Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Neo" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" className="w-full glow-button">
                Start Game
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
