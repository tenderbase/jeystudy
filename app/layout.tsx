import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JeyStudy | Your AI Study Companion",
  description: "Meet Jey, your AI-powered learning companion. Get study assistance, understand difficult topics, practise with quizzes and learn with AI tutors.",
  metadataBase: new URL("https://jeystudy.app"),
  openGraph: {
    title: "JeyStudy — Jey is here for YOU!",
    description: "Your future starts with JeyStudy. Learn smarter with your AI study companion.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
