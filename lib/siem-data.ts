import type { Alert, Metrics } from './siem-types';

const severities: Array<'high' | 'medium' | 'low'> = ['high', 'medium', 'low'];

const mitreAttacks = [
  'T1566.001 - Phishing: Spearphishing Attachment',
  'T1078 - Valid Accounts',
  'T1486 - Data Encrypted for Impact',
  'T1055 - Process Injection',
  'T1059.001 - PowerShell',
  'T1190 - Exploit Public-Facing Application',
  'T1053.005 - Scheduled Task',
  'T1071.001 - Web Protocols',
  'T1048 - Exfiltration Over Alternative Protocol',
  'T1110 - Brute Force',
  'T1021.001 - Remote Desktop Protocol',
  'T1087 - Account Discovery',
];

const descriptions = [
  'Suspicious outbound connection detected',
  'Multiple failed authentication attempts',
  'Unusual data transfer volume',
  'Malicious payload signature match',
  'Lateral movement detected',
  'Privilege escalation attempt',
  'Command and control beacon activity',
  'Anomalous process execution',
  'Data exfiltration attempt blocked',
  'Brute force attack in progress',
  'Zero-day exploit attempt detected',
  'Ransomware behavior detected',
];

const countries = [
  { name: 'Russia', lat: 55.75, lon: 37.62 },
  { name: 'China', lat: 39.90, lon: 116.40 },
  { name: 'North Korea', lat: 39.03, lon: 125.75 },
  { name: 'Iran', lat: 35.68, lon: 51.41 },
  { name: 'Ukraine', lat: 50.45, lon: 30.52 },
  { name: 'Brazil', lat: -15.79, lon: -47.89 },
  { name: 'Nigeria', lat: 9.08, lon: 7.53 },
  { name: 'Vietnam', lat: 21.02, lon: 105.84 },
];

function randomIp(): string {
  return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
}

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateAlert(): Alert {
  const country = randomElement(countries);
  return {
    id: `ALT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date(),
    severity: randomElement(severities),
    sourceIp: randomIp(),
    destIp: randomIp(),
    sourceLat: country.lat + (Math.random() - 0.5) * 10,
    sourceLon: country.lon + (Math.random() - 0.5) * 10,
    mitreAttack: randomElement(mitreAttacks),
    description: randomElement(descriptions),
    country: country.name,
  };
}

export function generateMetrics(): Metrics {
  return {
    mttd: Math.floor(Math.random() * 30 + 15),
    detectionRate: Math.floor(Math.random() * 5 + 95),
    falsePositiveRate: Math.floor(Math.random() * 3 + 2),
    totalAlerts: Math.floor(Math.random() * 1000 + 15000),
  };
}
