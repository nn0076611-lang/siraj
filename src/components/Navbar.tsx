"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow">
      <h1 className="text-xl font-bold text-blue-600">LearnStacker</h1>

      <div className="flex gap-6">
        <Link href="/">Courses</Link>
        <Link href="/about">Platform</Link>
        <Link href="/contact">Enroll</Link>
      </div>
    </nav>
  );
}