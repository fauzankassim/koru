const PARENT_KEY = "koru_parent";

export interface ParentData {
  email: string;
  authenticated: boolean;
  timestamp: string;
  pin: string;
}

export function saveParent(email: string, pin: string) {
  const data: ParentData = {
    email,
    authenticated: true,
    timestamp: new Date().toISOString(),
    pin,
  };
  localStorage.setItem(PARENT_KEY, JSON.stringify(data));
  return data;
}
export function loginParent(email: string): ParentData {
  const existing = getParent();
  const data: ParentData = {
    email,
    authenticated: true,
    timestamp: new Date().toISOString(),
    pin: existing?.pin ?? "",
  };
  localStorage.setItem(PARENT_KEY, JSON.stringify(data));
  return data;
}
export function getParent(): ParentData | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(PARENT_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function logoutParent() {
  localStorage.removeItem(PARENT_KEY);
}

export function isAuthenticated(): boolean {
  return getParent()?.authenticated ?? false;
}

export function verifyPin(pin: string): boolean {
  const parent = getParent();
  return parent?.pin === pin;
}