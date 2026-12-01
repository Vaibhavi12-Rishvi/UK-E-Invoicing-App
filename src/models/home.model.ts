import type { LucideIcon } from "lucide-react";

export interface Capabilities {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface TimelineItem {
    title: string;
    description: string;
    date: string;
    icon: LucideIcon;
}

export interface WhyUs {
    title: string;
    description: string;
    icon: LucideIcon;
}

export interface OurServices {
    title: string;
    description: string;
    icon: LucideIcon;
}

export interface Fqs {
    question: string;
    answer: string;
    points?: string[];
    icon: LucideIcon;
}

export interface DigitalInvoice {
    title: string;
    description: string;
    icon: LucideIcon
}
