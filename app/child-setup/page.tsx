"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addChild } from "@/lib/children";

const GRADES = ["1", "2", "3", "4", "5", "6"];
const INTERESTS = ["Mathematics", "Language", "Science", "Art", "Sports", "Music"];

export default function ChildSetupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [error, setError] = useState("");

  function toggleInterest(interest: string) {
    setInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !grade) {
      setError("Please fill in name and grade.");
      return;
    }
    addChild({ name: name.trim(), grade, interests });
    router.push("/assessment");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-secondary px-6 py-12">
      <div className="w-full max-w-sm flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-bold text-primary">Tell us about your child</h1>
          <p className="text-sm text-foreground/60">This helps us personalize their learning experience</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Child's name</Label>
            <Input id="name" placeholder="e.g. Muhammad" value={name} onChange={(e) => setName(e.target.value)} className="h-12 rounded-xl" required />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="grade">Grade</Label>
            <select id="grade" value={grade} onChange={(e) => setGrade(e.target.value)} className="h-12 rounded-xl border border-input bg-background px-3 text-sm" required>
              <option value="">Select grade</option>
              {GRADES.map((g) => (
                <option key={g} value={g}>Year {g}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <Label>Interests (optional)</Label>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map((interest) => {
                const active = interests.includes(interest);
                return (
                  <button type="button" key={interest} onClick={() => toggleInterest(interest)}
                    className={`px-3 py-2 rounded-full text-sm border transition-colors ${active ? "bg-primary text-primary-foreground border-primary" : "bg-background text-foreground/70 border-input"}`}>
                    {interest}
                  </button>
                );
              })}
            </div>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button type="submit" size="lg" className="w-full h-12 rounded-xl mt-2">
            Continue to Assessment
          </Button>
        </form>
      </div>
    </main>
  );
}