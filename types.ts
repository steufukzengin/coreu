
export enum Industry {
  SmartCity = 'Smart City',
  Maritime = 'Maritiem',
  Aviation = 'Luchtvaart',
  Factory = 'Fabrieksautomatisering'
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  industry: Industry;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  industry: Industry;
  year: string;
  image: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
