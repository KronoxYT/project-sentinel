import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { LifeBuoy, Book, Mail } from 'lucide-react';

export default function SupportPage() {
  const faqs = [
    {
      question: 'How do I create a new project?',
      answer:
        'You can create a new project from the main dashboard or the projects page by clicking the "Create Project" button. This will open a dialog where you can name your project and select a template.',
    },
    {
      question: 'How do I analyze activity logs?',
      answer:
        'Navigate to the "Activity Logs" page. You will see a list of all recent activities. Click the "Analyze Logs" button to have the AI assistant scan for anomalies and provide a report.',
    },
    {
      question: 'Can I restore a project from a backup?',
      answer:
        'Yes. Go to the "Backups" page, find the backup version you want to restore, click the actions menu (three dots), and select "Restore from this version". Be aware that this will overwrite the current state of your project.',
    },
    {
      question: 'What commands are available in the command interface?',
      answer:
        'You can type `help` in the command interface on the "Commands" page to get a list of all available commands. This typically includes operations for listing projects, checking system status, and more.',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <LifeBuoy className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Support</h1>
          <p className="text-muted-foreground">
            Get help and find answers to your questions.
          </p>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* FAQ Section */}
        <Card>
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
            <CardDescription>
              Find quick answers to common questions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        <div className="space-y-8">
          {/* Contact Support Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Contact Support
              </CardTitle>
              <CardDescription>
                Can't find your answer? Reach out to us directly.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="e.g., Issue with project backup" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Please describe your issue in detail..."
                    className="min-h-[120px]"
                  />
                </div>
                <Button className="w-full">Send Message</Button>
              </form>
            </CardContent>
          </Card>

          {/* Documentation Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Book className="h-5 w-5" />
                Documentation
              </CardTitle>
              <CardDescription>
                Browse our detailed documentation for in-depth information.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                Go to Documentation
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
