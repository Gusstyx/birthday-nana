
export interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

export interface Photo {
  url: string;
  caption: string;
}

export interface Message {
  text: string;
}
