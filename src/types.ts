export interface EventDetails {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  mapUrl: string;
  icon: string;
  notes?: string;
}

export interface RSVPData {
  name: string;
  attending: boolean;
  guestsCount: number;
  wishes?: string;
  phone?: string;
}

export interface GuestWish {
  id: string;
  name: string;
  message: string;
  timestamp: number;
}
