import type { Module } from '../types';
import { sections } from './lessons';
import { quiz, flashcards, interview } from './practice';

const systemIntegration: Module = {
  id: 'system-integration',
  title: 'System integration',
  short: 'Core banking interfaces, REST/SOAP, ESB, MQ, ISO 8583/20022, mTLS, SIT/UAT, troubleshooting',
  emoji: '🔗',
  tone: 'purple',
  sections,
  quiz,
  flashcards,
  interview,
};

export default systemIntegration;
