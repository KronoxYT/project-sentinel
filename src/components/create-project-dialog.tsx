'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import type { getDictionary } from '@/lib/get-dictionary';

export function CreateProjectDialog({ dictionary }: { dictionary: Awaited<ReturnType<typeof getDictionary>> }) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const t = dictionary.createProjectDialog;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const projectName = formData.get('project-name');

    toast({
      title: t.toastTitle,
      description: t.toastDescription.replace('{projectName}', projectName as string),
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="h-7 gap-1">
          <PlusCircle className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            {t.buttonShort}
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{t.title}</DialogTitle>
            <DialogDescription>
              {t.description}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="project-name" className="text-right">
                {t.projectNameLabel}
              </Label>
              <Input
                id="project-name"
                name="project-name"
                defaultValue={t.projectNameDefault}
                className="col-span-3"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="template" className="text-right">
                {t.templateLabel}
              </Label>
              <Select defaultValue="react">
                <SelectTrigger id="template" className="col-span-3">
                  <SelectValue placeholder={t.templatePlaceholder} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="react">{t.templates.react}</SelectItem>
                  <SelectItem value="node">{t.templates.node}</SelectItem>
                  <SelectItem value="python">{t.templates.python}</SelectItem>
                  <SelectItem value="other">{t.templates.other}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">{t.button}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
