import Link from 'next/link'
import React from 'react';

export default function Header() {
  return (
    <div>
      <header className="bg-blue-600 text-white py-4 shadow-md">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Admission Form</h1>
        <nav>
          <ul className="flex gap-4">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li><Link href="/students" className="hover:underline">Admitted Students</Link></li>
          </ul>
        </nav>
      </div>
    </header>
    </div>
  )
}
