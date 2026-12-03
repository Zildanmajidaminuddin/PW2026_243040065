'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({
    nama: '',
    email: '',
    mobil: '',
    pesan: '',
  });

  const [status, setStatus] = useState('');

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    setStatus(
      `Terima kasih ${form.nama}! Pesan kamu berhasil dicatat.`
    );

    setForm({
      nama: '',
      email: '',
      mobil: '',
      pesan: '',
    });
  }

  return (
    <div className="min-h-screen bg-neutral-950 px-6 pb-20 pt-36 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.4em] text-orange-500">
          Get In Touch
        </p>

        <h1 className="mt-5 text-4xl font-black md:text-6xl">
          CONTACT
          <span className="block text-orange-500">
            APEX MOTOR.
          </span>
        </h1>

        <p className="mt-5 max-w-xl leading-relaxed text-gray-400">
          Interested in our exclusive car collection?
          Contact our team to get more information.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="space-y-6">
            <div className="border border-white/10 bg-white/5 p-6">
              <h2 className="text-lg font-bold text-orange-500">
                SHOWROOM ADDRESS
              </h2>
              <p className="mt-3 text-gray-300">
                Bandung, Jawa Barat, Indonesia
              </p>
            </div>

            <div className="border border-white/10 bg-white/5 p-6">
              <h2 className="text-lg font-bold text-orange-500">
                CONTACT INFORMATION
              </h2>
              <p className="mt-3 text-gray-300">
                Phone: +62 812 3456 7890
              </p>
              <p className="mt-2 text-gray-300">
                Email: info@apexmotor.example
              </p>
            </div>

            <div className="border border-white/10 bg-white/5 p-6">
              <h2 className="text-lg font-bold text-orange-500">
                OPERATING HOURS
              </h2>
              <p className="mt-3 text-gray-300">
                Monday - Saturday: 09.00 - 18.00 WIB
              </p>
              <p className="mt-2 text-gray-300">
                Sunday: By Appointment
              </p>
            </div>
          </div>

          <div className="border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-bold">
              SEND US A
              <span className="text-orange-500"> MESSAGE.</span>
            </h2>

            <p className="mt-3 text-sm text-gray-400">
              Fill out the form below to contact our team.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Full Name
                </label>
                <input
                  type="text"
                  name="nama"
                  value={form.nama}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-md border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-md border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Interested Car
                </label>
                <select
                  name="mobil"
                  value={form.mobil}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-orange-500"
                >
                  <option value="">Select a car</option>
                  <option>Lamborghini Aventador</option>
                  <option>Ferrari SF90 Stradale</option>
                  <option>McLaren 720S</option>
                  <option>Bugatti Chiron</option>
                  <option>Koenigsegg Jesko</option>
                  <option>Porsche 911 GT3</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Your Message
                </label>
                <textarea
                  name="pesan"
                  value={form.pesan}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows={5}
                  required
                  className="w-full resize-none rounded-md border border-white/10 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-orange-500"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-orange-500 px-6 py-3 font-bold text-black transition hover:bg-orange-400"
              >
                SEND MESSAGE
              </button>

              {status && (
                <p
                  role="status"
                  className="rounded-md border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-400"
                >
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
