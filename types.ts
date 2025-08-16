
export interface Homework {
  id: string;
  description: string;
  link?: string;
  dueDate: Date;
  points?: string;
}

export interface ClassDay {
  dateStr: string;
  topic: string;
  details?: string;
  homework?: Homework[];
}

export interface Week {
  weekNumber: number;
  startDate: Date; // Monday of the week
  days: {
    monday?: ClassDay;
    thursday?: ClassDay;
  };
}
