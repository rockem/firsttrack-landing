import type { APIRoute } from 'astro';
import fs from 'fs/promises';
import path from 'path';

const WAITLIST_FILE = path.join(process.cwd(), 'waitlist.json');

interface WaitlistEntry {
  email: string;
  timestamp: string;
}

// Ensure waitlist file exists
async function ensureWaitlistFile() {
  try {
    await fs.access(WAITLIST_FILE);
  } catch {
    await fs.writeFile(WAITLIST_FILE, JSON.stringify([], null, 2));
  }
}

// Validate email format
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Get waitlist count
async function getWaitlistCount(): Promise<number> {
  try {
    await ensureWaitlistFile();
    const fileContent = await fs.readFile(WAITLIST_FILE, 'utf-8');
    const waitlist: WaitlistEntry[] = JSON.parse(fileContent);
    return waitlist.length;
  } catch {
    return 0;
  }
}

export const GET: APIRoute = async () => {
  try {
    const count = await getWaitlistCount();
    return new Response(
      JSON.stringify({ count }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error getting waitlist count:', error);
    return new Response(
      JSON.stringify({ count: 0 }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { email } = body;

    // Validate email
    if (!email || typeof email !== 'string') {
      return new Response(
        JSON.stringify({ message: 'Email is required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!isValidEmail(normalizedEmail)) {
      return new Response(
        JSON.stringify({ message: 'Please enter a valid email address' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Ensure file exists
    await ensureWaitlistFile();

    // Read existing waitlist
    const fileContent = await fs.readFile(WAITLIST_FILE, 'utf-8');
    const waitlist: WaitlistEntry[] = JSON.parse(fileContent);

    // Check if email already exists
    const emailExists = waitlist.some(entry => entry.email === normalizedEmail);
    if (emailExists) {
      return new Response(
        JSON.stringify({ message: 'This email is already on the waitlist!' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Add new entry
    const newEntry: WaitlistEntry = {
      email: normalizedEmail,
      timestamp: new Date().toISOString(),
    };
    waitlist.push(newEntry);

    // Save to file
    await fs.writeFile(WAITLIST_FILE, JSON.stringify(waitlist, null, 2));

    return new Response(
      JSON.stringify({
        message: 'Successfully joined the waitlist!',
        email: normalizedEmail,
        count: waitlist.length
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error processing subscription:', error);
    return new Response(
      JSON.stringify({ message: 'An error occurred. Please try again later.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};