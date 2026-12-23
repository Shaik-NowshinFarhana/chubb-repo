export type TicketPriority = 'High' | 'Medium' | 'Low';
export type TicketStatus = 'Open' | 'Resolved';

export interface Ticket {
  id: string;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
}

export type UserRole = 'admin' | 'user';

export interface AuthUser {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  accessToken: string;
}

export interface DummyJsonLoginResponse {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  accessToken: string;
  refreshToken: string;
}