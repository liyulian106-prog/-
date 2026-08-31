import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Codex 使用科普｜把想法变成可运行的结果",
  description: "Codex 新手使用指南：认识能力边界、掌握提问方法，从第一个任务开始。",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
