
import { Industry, Service, Project } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Smart City Infrastructuur',
    description: 'Op Internet of Things (IoT) gebaseerd verkeersbeheer, slimme energienetten en afvalbeheersystemen.',
    icon: 'fa-city',
    industry: Industry.SmartCity,
    image: 'https://picsum.photos/seed/smartcity/800/600'
  },
  {
    id: '2',
    title: 'Autonome Maritieme Voertuigen',
    description: 'Systemen voor het volgen van schepen, havenautomatisering en AI-gestuurde navigatie-assistenten.',
    icon: 'fa-ship',
    industry: Industry.Maritime,
    image: 'https://picsum.photos/seed/maritime/800/600'
  },
  {
    id: '3',
    title: 'Luchtvaart Data Analytics',
    description: 'Optimalisatie van vliegveiligheid, voorspellende onderhoudsoplossingen en slimme hangarmanagementsystemen.',
    icon: 'fa-plane',
    industry: Industry.Aviation,
    image: 'https://picsum.photos/seed/aviation/800/600'
  },
  {
    id: '4',
    title: 'Industrie 4.0 Automatisering',
    description: 'Robotarmen, PLC/SCADA-integratie en digital twin-technologieën voor verhoogde efficiëntie.',
    icon: 'fa-industry',
    industry: Industry.Factory,
    image: 'https://picsum.photos/seed/factory/800/600'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'SmartTraffic Amsterdam',
    description: 'Een AI-systeem dat real-time verkeersstroomoptimalisatie biedt bij meer dan 500 kruispunten.',
    industry: Industry.SmartCity,
    year: '2023',
    image: 'https://picsum.photos/seed/traffic/600/400'
  },
  {
    id: 'p2',
    title: 'BlueDock Autonome Haven',
    description: 'Volledig autonoom kraan- en verzendbeheerplatform voor grootschalige containerterminals.',
    industry: Industry.Maritime,
    year: '2024',
    image: 'https://picsum.photos/seed/port/600/400'
  },
  {
    id: 'p3',
    title: 'AeroSafe Onderhoudsproject',
    description: 'Voorspellend onderhoudsalgoritme dat de levensduur van onderdelen met 20% verlengt voor luchtvaartmaatschappijen.',
    industry: Industry.Aviation,
    year: '2022',
    image: 'https://picsum.photos/seed/aircraft/600/400'
  },
  {
    id: 'p4',
    title: 'GigaFactory Automatisering',
    description: 'Volledige robotisering van de productielijn van een fabriek voor auto-onderdelen.',
    industry: Industry.Factory,
    year: '2023',
    image: 'https://picsum.photos/seed/robotics/600/400'
  }
];
