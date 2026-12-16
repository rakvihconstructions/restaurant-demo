"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Car,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  TrainFront,
  UtensilsCrossed,
} from "lucide-react";
import { toast } from "sonner";
import { DEFAULT_SITE_CONTENT, useHydrated, useStore } from "@/lib/store";

export default function VisitPage() {
  const hydrated = useHydrated();
  const storedContent = useStore((s) => s.siteContent);
  const addEnquiry = useStore((s) => s.addEnquiry);
  const content = hydrated && storedContent ? storedContent : DEFAULT_SITE_CONTENT;

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState("General Enquiry");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    addEnquiry({
      name: name.trim(),
      contact: contact.trim(),
      topic,
      message: message.trim(),
    });
    setSent(true);
    setName("");
    setContact("");
    setTopic("General Enquiry");
    setMessage("");
    toast.success("Message received!", {
      description: `Our team at ${content.name} will get back to you shortly.`,
    });
  };

  return (
    <div className="mx-auto max-w-[1380px] px-4 pb-8 pt-3 sm:px-8 sm:pt-4">
      {/* Deep Wine Editorial Hero Banner */}
      <header className="relative overflow-hidden rounded-[28px] border border-white/12 bg-gradient-to-br from-[#240a16] via-[#320b1b] to-[#3e111d] text-[#fcf5f3] shadow-[0_24px_56px_-20px_rgba(0,0,0,0.8)]">
        <Image
          src="/img/interior-warm.jpg"
          alt={content.name}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#200a17]/92 via-[#2b0c1a]/82 to-[#200a17]/55" />
        <div className="pointer-events-none absolute -right-12 -top-12 size-64 rounded-full bg-[#e64346]/18 blur-3xl" />

        <div className="relative grid grid-cols-1 items-end gap-6 p-5 sm:p-8 lg:grid-cols-12 lg:px-12 lg:py-10">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#ff8e83]">
              <Sparkles className="size-3.5" /> Visit &amp; Contact Us
            </p>
            <h1 className="mt-3 text-[34px] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#fcf5f3] sm:text-[52px]">
              Come hungry, leave happy.
            </h1>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#e4cbd1]">
              Find us on 12th Main, Indiranagar. Drop in for lunch or dinner, call our host desk, or send us a quick note below.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${content.phone.replace(/\s+/g, "")}`}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] px-6 text-[13.5px] font-extrabold text-white shadow-[0_10px_24px_-8px_rgba(230,67,70,0.6)] transition hover:brightness-105"
              >
                <Phone className="size-4" /> Call {content.phone}
              </a>
              <Link
                href="/menu"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-[#200a17]/60 px-5 text-[13.5px] font-bold text-[#fcf5f3] backdrop-blur-md transition hover:border-[#ff8e83]/60 hover:text-[#ff8e83]"
              >
                <UtensilsCrossed className="size-4 text-[#ff8e83]" /> Explore Menu
              </Link>
            </div>
          </div>

          <div className="rounded-[22px] border border-[#e8d2cc] bg-[#f6ebe8] p-5 shadow-[0_14px_34px_-16px_rgba(0,0,0,0.65)] lg:col-span-5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#910a21]">Direct Contact</p>
            <ul className="mt-3 space-y-2.5 text-[14px] text-[#2c0d19]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#d94e4a]" />
                <span>{content.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-[#d94e4a]" />
                <span>{content.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="size-4 shrink-0 text-[#d94e4a]" />
                <span>{content.hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </header>

      {/* 3 Info Cards */}
      <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-[24px] border border-[#e8d2cc] bg-[#f6ebe8] p-6 shadow-[0_16px_36px_-22px_rgba(14,2,8,0.65)]">
          <span className="grid size-11 place-items-center rounded-2xl bg-[#f3ddd8] text-[#d94e4a]">
            <MapPin className="size-5" />
          </span>
          <h2 className="mt-4 text-[18px] font-extrabold text-[#1f0812]">Location</h2>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#6a4b54]">{content.address}</p>
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(content.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-[13px] font-bold text-[#910a21] hover:underline"
          >
            Get Directions <ExternalLink className="size-3.5" />
          </a>
        </div>

        <div className="rounded-[24px] border border-[#e8d2cc] bg-[#f6ebe8] p-6 shadow-[0_16px_36px_-22px_rgba(14,2,8,0.65)]">
          <span className="grid size-11 place-items-center rounded-2xl bg-[#f3ddd8] text-[#d94e4a]">
            <Clock className="size-5" />
          </span>
          <h2 className="mt-4 text-[18px] font-extrabold text-[#1f0812]">Opening Hours</h2>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#6a4b54]">{content.hours}</p>
          <p className="mt-3 text-[12.5px] font-semibold text-[#910a21]">Last kitchen order 30 min before close</p>
        </div>

        <div className="rounded-[24px] border border-[#e8d2cc] bg-[#f6ebe8] p-6 shadow-[0_16px_36px_-22px_rgba(14,2,8,0.65)]">
          <span className="grid size-11 place-items-center rounded-2xl bg-[#f3ddd8] text-[#d94e4a]">
            <Phone className="size-5" />
          </span>
          <h2 className="mt-4 text-[18px] font-extrabold text-[#1f0812]">Host Desk</h2>
          <p className="mt-1.5 font-mono text-[14px] font-bold text-[#1f0812]">{content.phone}</p>
          <p className="mt-1 text-[13px] text-[#6a4b54]">{content.email}</p>
        </div>
      </section>

      {/* Contact Form + Getting Here Card */}
      <section className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-[28px] border border-[#e8d2cc] bg-[#f6ebe8] p-6 shadow-[0_22px_50px_-24px_rgba(14,2,8,0.7)] sm:p-8 lg:col-span-7">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#910a21]">Write to Us</p>
          <h2 className="mt-1.5 text-[26px] font-extrabold tracking-[-0.03em] text-[#1f0812] sm:text-[32px]">
            Send us a message
          </h2>
          <p className="mt-1.5 text-[14px] text-[#6a4b54]">
            Questions about dietary requirements, group dining, catering, or feedback? We reply within a few hours.
          </p>

          {sent ? (
            <div className="mt-6 rounded-2xl border border-[#86efac] bg-[#ecfdf5] p-6 text-center">
              <p className="text-[20px] font-extrabold text-[#166534]">Thank you for reaching out!</p>
              <p className="mt-1 text-[13.5px] text-[#15803d]">
                Our manager has received your message and will respond shortly.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-4 rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] px-5 py-2 text-[13px] font-extrabold text-white transition hover:brightness-105"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[12px] font-bold text-[#4c2734]">Your Name *</span>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Meera Nair"
                    className="site-input"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[12px] font-bold text-[#4c2734]">Phone or Email *</span>
                  <input
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 98450 00000"
                    className="site-input"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-[12px] font-bold text-[#4c2734]">Topic</span>
                <select value={topic} onChange={(e) => setTopic(e.target.value)} className="site-input">
                  <option>General Enquiry</option>
                  <option>Group Dining &amp; Celebrations</option>
                  <option>Dietary &amp; Allergy Question</option>
                  <option>Guest Feedback</option>
                  <option>Careers</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[12px] font-bold text-[#4c2734]">Message *</span>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
                  className="site-input h-28 resize-none py-3"
                />
              </label>

              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ea4849] to-[#de3740] px-6 text-[14.5px] font-extrabold text-white shadow-[0_12px_26px_-8px_rgba(230,67,70,0.6)] transition hover:brightness-105"
              >
                <Send className="size-4" /> Send Message
              </button>
            </form>
          )}
        </div>

        {/* Getting Here & Practical Details */}
        <div className="flex flex-col overflow-hidden rounded-[28px] border border-[#e8d2cc] bg-[#f6ebe8] shadow-[0_22px_50px_-24px_rgba(14,2,8,0.7)] lg:col-span-5">
          <div className="relative aspect-[16/10] w-full bg-[#200a17]">
            <Image src="/img/garden.jpg" alt={content.name} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#200a17]/88 via-[#200a17]/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#ff8e83]">Getting Here</p>
              <p className="mt-0.5 text-[18px] font-extrabold text-white">{content.name}</p>
            </div>
          </div>

          <div className="flex flex-1 flex-col space-y-4 p-6">
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f3ddd8] text-[#d94e4a]">
                <Car className="size-4.5" />
              </span>
              <div>
                <p className="text-[14px] font-bold text-[#1f0812]">Complimentary Valet Parking</p>
                <p className="text-[13px] text-[#6a4b54]">Available right at the main gate from 12:00 PM until close.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f3ddd8] text-[#d94e4a]">
                <TrainFront className="size-4.5" />
              </span>
              <div>
                <p className="text-[14px] font-bold text-[#1f0812]">Nearest Metro</p>
                <p className="text-[13px] text-[#6a4b54]">Indiranagar Metro Station (Purple Line) — 6 min walk.</p>
              </div>
            </div>

            <div className="mt-auto pt-3">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(content.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#e64346]/30 bg-[#f3ddd8] text-[13.5px] font-extrabold text-[#910a21] transition hover:border-[#e64346] hover:bg-[#e64346] hover:text-white"
              >
                Open in Google Maps <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Good-to-Know Strip */}
      <section className="mt-6 rounded-[28px] border border-white/10 bg-gradient-to-r from-[#290b18] via-[#3c1124] to-[#2b0c1a] p-5 shadow-[0_24px_56px_-24px_rgba(0,0,0,0.8)] sm:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            ["Step-Free Access", "Wide entrance & ground-floor verandah seating for wheelchairs and strollers."],
            ["Allergy Friendly", "Let your server know about nut, shellfish, or dairy allergies — everything is cooked fresh."],
            ["Family Welcome", "High chairs, mild spice options, and sharing platters available at lunch and dinner."],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-2xl border border-[#e8d2cc] bg-[#f6ebe8] p-5">
              <p className="text-[15px] font-extrabold text-[#910a21]">{title}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-[#6a4b54]">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
