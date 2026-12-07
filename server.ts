import express from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import crypto from 'crypto';
import net from 'net';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({limit: '1mb'}));

const VALID_SERVICES = new Set([
  'Transport routier',
  'Transport maritime',
  'Transport aérien',
  'Transit et dédouanement',
  'Logistique et entreposage',
  'Livraison et distribution',
]);

interface StoredSubmission {
  referenceId: string;
  type: 'quote' | 'contact';
  receivedAt: string;
  payload: Record<string, string>;
}

const recentSubmissions: StoredSubmission[] = [];

function sanitizeText(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-().+]/g, '');
  return digits.length >= 8 && digits.length <= 16 && /^[0-9]+$/.test(digits);
}

function isSafeExternalUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return false;
    }
    const hostname = parsed.hostname.toLowerCase();
    if (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '::1' ||
      hostname === '0.0.0.0' ||
      hostname.endsWith('.local') ||
      hostname === '169.254.169.254'
    ) {
      return false;
    }
    if (net.isIPv4(hostname)) {
      const parts = hostname.split('.').map(Number);
      if (
        parts[0] === 10 ||
        parts[0] === 127 ||
        (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
        (parts[0] === 192 && parts[1] === 168) ||
        (parts[0] === 169 && parts[1] === 254)
      ) {
        return false;
      }
    }
    return true;
  } catch {
    return false;
  }
}

async function forwardToConfiguredWebhook(
  eventType: 'quote_request' | 'contact_message',
  referenceId: string,
  payload: Record<string, string>
): Promise<boolean> {
  const webhookUrl = process.env.LOGISTICS_WEBHOOK_URL?.trim();
  if (!webhookUrl || !isSafeExternalUrl(webhookUrl)) {
    return false;
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        eventType,
        referenceId,
        receivedAt: new Date().toISOString(),
        payload,
      }),
      signal: AbortSignal.timeout(8000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'KOFFI LOGISTICS & TRANSPORT API',
    integrations: {
      webhookConfigured: Boolean(process.env.LOGISTICS_WEBHOOK_URL?.trim()),
      trackingApiConfigured: Boolean(process.env.TRACKING_API_URL?.trim()),
    },
  });
});

app.post('/api/quotes', async (req, res) => {
  const body = req.body ?? {};
  const fields = {
    fullName: sanitizeText(body.fullName, 120),
    companyName: sanitizeText(body.companyName, 120),
    email: sanitizeText(body.email, 160),
    phone: sanitizeText(body.phone, 40),
    serviceType: sanitizeText(body.serviceType, 80),
    originCity: sanitizeText(body.originCity, 120),
    destinationCity: sanitizeText(body.destinationCity, 120),
    cargoNature: sanitizeText(body.cargoNature, 160),
    estimatedWeightVolume: sanitizeText(body.estimatedWeightVolume, 100),
    preferredPickupDate: sanitizeText(body.preferredPickupDate, 30),
    additionalDescription: sanitizeText(body.additionalDescription, 1500),
  };

  const errors: Record<string, string> = {};
  if (fields.fullName.length < 2) errors.fullName = 'Veuillez saisir votre nom et prénom.';
  if (!isValidEmail(fields.email)) errors.email = 'Veuillez saisir une adresse e-mail valide.';
  if (!isValidPhone(fields.phone)) errors.phone = 'Veuillez saisir un numéro de téléphone valide (8 chiffres minimum).';
  if (!VALID_SERVICES.has(fields.serviceType)) errors.serviceType = 'Veuillez sélectionner un type de service.';
  if (fields.originCity.length < 2) errors.originCity = 'Veuillez indiquer la ville de départ.';
  if (fields.destinationCity.length < 2) errors.destinationCity = 'Veuillez indiquer la ville de destination.';
  if (fields.cargoNature.length < 2) errors.cargoNature = 'Veuillez préciser la nature de la marchandise.';
  if (fields.estimatedWeightVolume.length < 1) {
    errors.estimatedWeightVolume = 'Veuillez indiquer le poids ou volume estimé.';
  }
  if (!fields.preferredPickupDate) {
    errors.preferredPickupDate = 'Veuillez choisir une date souhaitée de prise en charge.';
  }

  if (Object.keys(errors).length > 0) {
    res.status(400).json({
      ok: false,
      referenceId: '',
      mode: 'pending_mailer_config',
      receivedAt: new Date().toISOString(),
      message: 'Certains champs obligatoires sont incomplets ou invalides.',
      errors,
    });
    return;
  }

  const referenceId = `DEV-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const receivedAt = new Date().toISOString();

  recentSubmissions.unshift({
    referenceId,
    type: 'quote',
    receivedAt,
    payload: fields,
  });
  if (recentSubmissions.length > 50) recentSubmissions.pop();

  const relayed = await forwardToConfiguredWebhook('quote_request', referenceId, fields);

  res.status(201).json({
    ok: true,
    referenceId,
    mode: relayed ? 'relayed' : 'pending_mailer_config',
    receivedAt,
    message: relayed
      ? 'Votre demande de devis a été validée et transmise à notre équipe commerciale.'
      : 'Votre demande de devis a été validée et enregistrée sur le serveur. Aucun service de messagerie externe (SMTP/CRM) n\'est encore connecté sur cet environnement.',
  });
});

app.post('/api/contact', async (req, res) => {
  const body = req.body ?? {};
  const fields = {
    fullName: sanitizeText(body.fullName, 120),
    email: sanitizeText(body.email, 160),
    phone: sanitizeText(body.phone, 40),
    subject: sanitizeText(body.subject, 160),
    message: sanitizeText(body.message, 2000),
  };

  const errors: Record<string, string> = {};
  if (fields.fullName.length < 2) errors.fullName = 'Veuillez saisir votre nom complet.';
  if (!isValidEmail(fields.email)) errors.email = 'Veuillez saisir une adresse e-mail valide.';
  if (fields.phone && !isValidPhone(fields.phone)) {
    errors.phone = 'Format de téléphone invalide.';
  }
  if (fields.subject.length < 2) errors.subject = 'Veuillez indiquer l\'objet de votre message.';
  if (fields.message.length < 10) {
    errors.message = 'Veuillez rédiger un message d\'au moins 10 caractères.';
  }

  if (Object.keys(errors).length > 0) {
    res.status(400).json({
      ok: false,
      referenceId: '',
      mode: 'pending_mailer_config',
      receivedAt: new Date().toISOString(),
      message: 'Veuillez vérifier les informations saisies.',
      errors,
    });
    return;
  }

  const referenceId = `MSG-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const receivedAt = new Date().toISOString();

  recentSubmissions.unshift({
    referenceId,
    type: 'contact',
    receivedAt,
    payload: fields,
  });
  if (recentSubmissions.length > 50) recentSubmissions.pop();

  const relayed = await forwardToConfiguredWebhook('contact_message', referenceId, fields);

  res.status(201).json({
    ok: true,
    referenceId,
    mode: relayed ? 'relayed' : 'pending_mailer_config',
    receivedAt,
    message: relayed
      ? 'Votre message a bien été transmis à l\'équipe KOFFI LOGISTICS & TRANSPORT.'
      : 'Votre message a été validé et enregistré sur le serveur. Aucun service d\'envoi d\'e-mail externe n\'est encore connecté sur cet environnement.',
  });
});

app.get('/api/tracking', async (req, res) => {
  const rawCode = sanitizeText(req.query.code, 40).toUpperCase();

  if (!rawCode || !/^[A-Z0-9-]{5,32}$/.test(rawCode)) {
    res.status(400).json({
      ok: false,
      connected: false,
      status: 'invalid_format',
      trackingNumber: rawCode,
      message:
        'Format de numéro de suivi invalide. Utilisez 5 à 32 caractères alphanumériques (ex. KLT-2026-00412).',
    });
    return;
  }

  const trackingApiUrl = process.env.TRACKING_API_URL?.trim();
  if (!trackingApiUrl || !isSafeExternalUrl(trackingApiUrl)) {
    // Aucune fausse donnée d'expédition n'est générée tant qu'aucune API réelle n'est connectée.
    res.json({
      ok: true,
      connected: false,
      status: 'api_not_configured',
      trackingNumber: rawCode,
      message:
        'Aucune API de suivi logistique externe n\'est actuellement connectée. L\'interface est prête à être reliée à votre système TMS/ERP via la variable TRACKING_API_URL.',
    });
    return;
  }

  try {
    const endpoint = new URL(trackingApiUrl);
    endpoint.searchParams.set('code', rawCode);
    const headers: Record<string, string> = {Accept: 'application/json'};
    if (process.env.TRACKING_API_TOKEN?.trim()) {
      headers.Authorization = `Bearer ${process.env.TRACKING_API_TOKEN.trim()}`;
    }

    const upstream = await fetch(endpoint.toString(), {
      headers,
      signal: AbortSignal.timeout(8000),
    });

    if (upstream.status === 404) {
      res.json({
        ok: true,
        connected: true,
        status: 'not_found',
        trackingNumber: rawCode,
        message: 'Aucune expédition trouvée pour ce numéro de suivi.',
      });
      return;
    }

    if (!upstream.ok) {
      res.status(502).json({
        ok: false,
        connected: true,
        status: 'provider_error',
        trackingNumber: rawCode,
        message: 'Le service de suivi externe n\'a pas pu répondre pour le moment.',
      });
      return;
    }

    const data = await upstream.json();
    res.json({
      ok: true,
      connected: true,
      status: 'found',
      trackingNumber: rawCode,
      message: 'Données d\'expédition récupérées depuis le système de suivi connecté.',
      shipment: data,
    });
  } catch {
    res.status(502).json({
      ok: false,
      connected: true,
      status: 'provider_error',
      trackingNumber: rawCode,
      message: 'Erreur de connexion au fournisseur de suivi logistique.',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KOFFI LOGISTICS & TRANSPORT server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
