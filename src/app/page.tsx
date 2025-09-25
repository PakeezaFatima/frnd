// src/app/page.tsx
import React from "react";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
      {/* Name + Picture */}
      <div className="flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-6">Your Name Here</h1>
        <Image
          src="/myphoto.jpg" // 👉 public folder me photo ka naam daalna h
          alt="My Picture"
          width={200}
          height={200}
          className="rounded-full shadow-lg"
        />
      </div>

      {/* About JavaScript */}
      <div className="mt-10 max-w-2xl">
        <h2 className="text-2xl font-semibold mb-4">JavaScript</h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          JavaScript is a powerful programming language used to make web pages
          interactive and dynamic. It allows developers to create engaging
          websites, handle user interactions, and build modern applications. It
          runs in all modern browsers and is an essential part of web
          development.
        </p>
      </div>
    </main>
  );
}
