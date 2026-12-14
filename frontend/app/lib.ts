export type User = { id: number; firstName: string; lastName: string; email: string; username: string; role: string };
export type Session = { accessToken: string; refreshToken: string; user: User };
export type Admission = {
  id: number; firstName: string; middleName?: string; lastName: string; dateOfBirth: string; gender?: string;
  nationalId?: string; birthCertificateNumber?: string; residentialAddress?: string; nationality?: string;
  previousSchool?: string; admissionDate: string; academicYear: string; requestedClass: string;
  guardianName?: string; guardianPhone?: string; emergencyContact?: string; medicalInformation?: string;
  notes?: string; status: 'PENDING'|'APPROVED'|'REJECTED'|'ENROLLED'|'CANCELLED'; createdAt: string;
};
export const readSession = (): Session | null => {
  if (typeof window === 'undefined') return null;
  try { return JSON.parse(localStorage.getItem('school-session') || 'null'); } catch { return null; }
};
export async function api<T>(path: string, options: RequestInit = {}, token?: string): Promise<T> {
  const response = await fetch(path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers },
  });
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try { const body = await response.json(); const details = body.details && typeof body.details === 'object' ? Object.entries(body.details).map(([field, issue]) => `${field}: ${issue}`).join('. ') : ''; message = body.message || details || body.error || message; } catch { /* use default */ }
    throw new Error(message);
  }
  if (response.status === 204) return undefined as T;
  return response.json();
}
export const initials = (user: User) => `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase();
