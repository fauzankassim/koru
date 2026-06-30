const CHILDREN_KEY = "koru_children";
const ACTIVE_CHILD_KEY = "koru_active_child_id";

export interface ChildProfile {
  id: string;
  name: string;
  grade: string;
  interests: string[];
  createdAt: string;
}

function generateId(): string {
  return `child_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function getChildren(): ChildProfile[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(CHILDREN_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function addChild(data: Omit<ChildProfile, "id" | "createdAt">): ChildProfile {
  const children = getChildren();
  const profile: ChildProfile = {
    ...data,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  children.push(profile);
  localStorage.setItem(CHILDREN_KEY, JSON.stringify(children));
  setActiveChildId(profile.id); // newly created child becomes active
  return profile;
}

export function getActiveChildId(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACTIVE_CHILD_KEY);
}

export function setActiveChildId(id: string) {
  localStorage.setItem(ACTIVE_CHILD_KEY, id);
}

export function getActiveChild(): ChildProfile | null {
  const id = getActiveChildId();
  if (!id) return null;
  return getChildren().find((c) => c.id === id) ?? null;
}