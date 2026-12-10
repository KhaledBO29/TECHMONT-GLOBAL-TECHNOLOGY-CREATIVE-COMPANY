import { sendContact } from '../src/server/contact';
interface Request {
  method?: string;
  body: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket: { remoteAddress?: string };
}
interface Response {
  setHeader(name: string, value: string): void;
  status(code: number): Response;
  json(body: unknown): void;
}

export default async function handler(request: Request, response: Response): Promise<void> {
  response.setHeader('Cache-Control', 'no-store');
  if (request.method !== 'POST') {
    response.status(405).json({ message: 'Method not allowed' });
    return;
  }
  const result = await sendContact(
    request.body,
    String(request.headers['x-forwarded-for'] ?? request.socket.remoteAddress ?? 'unknown').split(
      ',',
    )[0],
  );
  response.status(result.status).json({ message: result.message });
}
