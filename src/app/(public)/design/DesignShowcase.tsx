"use client";

import { Section, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/toast";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FadeIn, StaggerItem, StaggerList } from "@/components/ui/motion";

const GOLD_SWATCHES = [
  { name: "gold-50 (cream)", hex: "#F6F2E9", cls: "bg-gold-50 text-ink-900" },
  { name: "gold-100", hex: "#E4F4F7", cls: "bg-gold-100 text-ink-900" },
  { name: "gold-200", hex: "#BFE3EA", cls: "bg-gold-200 text-ink-900" },
  { name: "gold-300", hex: "#8ED4E0", cls: "bg-gold-300 text-ink-900" },
  { name: "gold-400", hex: "#72CEDC", cls: "bg-gold-400 text-ink-900" },
  { name: "gold-500 (aqua)", hex: "#5CC6D6", cls: "bg-gold-500 text-ink-900" },
  { name: "gold-600", hex: "#35A9BC", cls: "bg-gold-600 text-white" },
  { name: "gold-700 (logo teal)", hex: "#0A5666", cls: "bg-gold-700 text-white" },
  { name: "gold-800", hex: "#084452", cls: "bg-gold-800 text-white" },
  { name: "gold-900", hex: "#052E38", cls: "bg-gold-900 text-white" },
];

const NEUTRAL_SWATCHES = [
  { name: "ink-900", hex: "#063B47", cls: "bg-ink-900 text-white" },
  { name: "ink-700", hex: "#154856", cls: "bg-ink-700 text-white" },
  { name: "ink-500", hex: "#4A6B75", cls: "bg-ink-500 text-white" },
  { name: "ink-200", hex: "#D0E1E6", cls: "bg-ink-200 text-ink-900" },
  { name: "ink-50", hex: "#F4F8F9", cls: "bg-ink-50 text-ink-900 border border-ink-200" },
  { name: "white", hex: "#FFFFFF", cls: "bg-white text-ink-900 border border-ink-200" },
  { name: "success", hex: "#15803D", cls: "bg-success text-white" },
  { name: "warning", hex: "#B45309", cls: "bg-warning text-white" },
  { name: "danger", hex: "#B91C1C", cls: "bg-danger text-white" },
];

export function DesignShowcase() {
  const { toast } = useToast();

  return (
    <>
      <Section variant="white">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Design System" }]}
        />
        <SectionHeading
          eyebrow="Temporary Preview"
          title="Plusova Design System"
          subtitle="All colours, type scale, buttons, form controls, and layout primitives."
        />

        {/* Colours */}
        <div className="mt-12 space-y-6">
          <h3 className="text-h3">Gold Scale</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {GOLD_SWATCHES.map((s) => (
              <div key={s.name} className={`rounded-card p-4 ${s.cls}`}>
                <p className="text-small font-bold">{s.name}</p>
                <p className="text-xs opacity-90">{s.hex}</p>
              </div>
            ))}
          </div>

          <h3 className="text-h3 pt-4">Ink & Semantic Scale</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {NEUTRAL_SWATCHES.map((s) => (
              <div key={s.name} className={`rounded-card p-4 ${s.cls}`}>
                <p className="text-small font-bold">{s.name}</p>
                <p className="text-xs opacity-90">{s.hex}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Typography */}
      <Section variant="muted">
        <SectionHeading
          eyebrow="Typography"
          title="Mulish and Roboto type scale"
          subtitle="Responsive scale across 360 px mobile, 768 px tablet, and 1200 px desktop."
        />
        <div className="mt-8 space-y-4 rounded-card border border-ink-200 bg-white p-6 shadow-soft">
          <p className="text-display">Display 40/48 → 64/72</p>
          <h1 className="text-h1">Heading 1 — 32/40 → 48/56</h1>
          <h2 className="text-h2">Heading 2 — 26/34 → 36/44</h2>
          <h3 className="text-h3">Heading 3 — 20/28 → 24/32</h3>
          <p className="text-body text-ink-700">
            Body 16/26 — Short, confident, friendly sentences in plain English.
          </p>
          <p className="text-small text-ink-500">
            Small 14/22 — Supporting metadata, labels, and captions.
          </p>
          <p className="text-[24px] font-bold leading-8 text-gold-500">
            Gold text on white is used only at 24 px bold or larger.
          </p>
        </div>
      </Section>

      {/* Buttons & Badges */}
      <Section variant="white">
        <SectionHeading eyebrow="Actions" title="Buttons, Badges & Interactive States" />
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button variant="primary" size="md">Primary md (48px)</Button>
          <Button variant="primary" size="lg">Primary lg (56px)</Button>
          <Button variant="secondary" size="md">Secondary</Button>
          <Button variant="ghost" size="md">Ghost</Button>
          <Button variant="dark" size="md">Dark</Button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Badge variant="gold">Gold</Badge>
          <Badge variant="goldMuted">Gold Muted</Badge>
          <Badge variant="dark">Dark</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={() =>
              toast({
                title: "Enquiry received",
                description: "Toast notification preview with accessible dismiss.",
                variant: "success",
              })
            }
          >
            Trigger Toast
          </Button>

          <Dialog>
            <DialogTrigger asChild>
              <Button type="button" variant="dark">Open Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Dialog Component</DialogTitle>
                <DialogDescription>
                  Accessible modal dialog with focus management and 44 px close button.
                </DialogDescription>
              </DialogHeader>
              <p className="text-small text-ink-700">
                Used for 9:16 video players and admin confirmation prompts.
              </p>
            </DialogContent>
          </Dialog>
        </div>
      </Section>

      {/* Form Controls & Cards */}
      <Section variant="muted">
        <SectionHeading eyebrow="Forms & Layout" title="Inputs, Tabs, Accordion & Cards" />

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Form Controls</CardTitle>
              <CardDescription>48 px minimum height with gold focus rings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="design-name">Your name</Label>
                <Input id="design-name" placeholder="Abebe Kebede" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="design-service">Service</Label>
                <Select>
                  <SelectTrigger id="design-service" className="mt-1.5">
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="video">Content & video production</SelectItem>
                    <SelectItem value="ads">Paid ads</SelectItem>
                    <SelectItem value="social">Social media management</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="design-msg">Message</Label>
                <Textarea id="design-msg" placeholder="Tell us about your business..." className="mt-1.5" />
              </div>
              <div className="flex items-center gap-3">
                <Checkbox id="design-agree" />
                <Label htmlFor="design-agree">I agree to the privacy policy</Label>
              </div>
              <div className="flex items-center gap-3">
                <Switch id="design-switch" />
                <Label htmlFor="design-switch">Enable notifications</Label>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Tabs defaultValue="tab1">
              <TabsList>
                <TabsTrigger value="tab1">Accordion</TabsTrigger>
                <TabsTrigger value="tab2">Skeletons</TabsTrigger>
                <TabsTrigger value="tab3">Motion</TabsTrigger>
              </TabsList>
              <TabsContent value="tab1">
                <Card className="p-6">
                  <Accordion type="single" collapsible>
                    <AccordionItem value="item-1">
                      <AccordionTrigger>How fast do you launch?</AccordionTrigger>
                      <AccordionContent>
                        Most campaigns go live within 7 to 14 days after kickoff.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                      <AccordionTrigger>Do you film 9:16 vertical videos?</AccordionTrigger>
                      <AccordionContent>
                        Yes, we shoot and edit vertical Reels and TikToks tailored to your audience.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </Card>
              </TabsContent>
              <TabsContent value="tab2">
                <Card className="space-y-3 p-6">
                  <Skeleton className="h-6 w-1/2" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-24 w-full" />
                </Card>
              </TabsContent>
              <TabsContent value="tab3">
                <FadeIn>
                  <StaggerList className="grid grid-cols-2 gap-3">
                    <StaggerItem>
                      <Card className="p-4">Stagger Item 1</Card>
                    </StaggerItem>
                    <StaggerItem>
                      <Card className="p-4">Stagger Item 2</Card>
                    </StaggerItem>
                  </StaggerList>
                </FadeIn>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </Section>
    </>
  );
}
