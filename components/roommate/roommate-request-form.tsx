"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function RoommateRequestForm() {
  const [bio, setBio] = useState("");

  return (
    <form className="mt-6 grid gap-4 md:grid-cols-2">
      <label>
        <span className="mb-1 block text-sm font-medium text-gray-700">Hostel</span>
        <select className="field">
          <option>Sunrise Court</option>
          <option>Greenview Residence</option>
          <option>Maple Hall</option>
        </select>
      </label>
      <label>
        <span className="mb-1 block text-sm font-medium text-gray-700">Gender</span>
        <select className="field">
          <option>Female</option>
          <option>Male</option>
          <option>No preference</option>
        </select>
      </label>
      <label>
        <span className="mb-1 block text-sm font-medium text-gray-700">Age</span>
        <input className="field" type="number" min={16} placeholder="20" />
      </label>
      <label>
        <span className="mb-1 block text-sm font-medium text-gray-700">Course</span>
        <input className="field" placeholder="Mass Communication" />
      </label>
      <label>
        <span className="mb-1 block text-sm font-medium text-gray-700">Sleep schedule</span>
        <select className="field">
          <option>Early bird</option>
          <option>Night owl</option>
          <option>Flexible</option>
        </select>
      </label>
      <label>
        <span className="mb-1 block text-sm font-medium text-gray-700">Noise preference</span>
        <select className="field">
          <option>Quiet</option>
          <option>Social</option>
          <option>No preference</option>
        </select>
      </label>
      <label>
        <span className="mb-1 block text-sm font-medium text-gray-700">Cleanliness</span>
        <select className="field">
          <option>Very tidy</option>
          <option>Average</option>
          <option>Relaxed</option>
        </select>
      </label>
      <label>
        <span className="mb-1 block text-sm font-medium text-gray-700">University</span>
        <input className="field" placeholder="University of Lagos" />
      </label>
      <label className="md:col-span-2">
        <span className="mb-1 flex justify-between gap-3 text-sm font-medium text-gray-700">
          <span>Short bio</span>
          <span>{bio.length}/200</span>
        </span>
        <textarea
          className="field-area"
          maxLength={200}
          value={bio}
          onChange={(event) => setBio(event.target.value)}
          placeholder="Max 200 characters"
        />
      </label>
      <Button type="button" className="md:col-span-2">
        Publish request
      </Button>
    </form>
  );
}
