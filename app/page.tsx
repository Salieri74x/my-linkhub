"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"

export default function Home() {
  const [links, setLinks] = useState<any[]>([])

  useEffect(() => {
    load()
  }, [])

  async function load() {
    const { data } = await supabase.from("links").select("*")
    setLinks(data || [])
  }

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 24, marginBottom: 20 }}>
        🔗 ลิงก์ทั้งหมด
      </h1>

      {links.map((l) => (
        <a
          key={l.id}
          href={l.url}
          target="_blank"
          style={{
            display: "block",
            padding: 12,
            marginBottom: 10,
            background: "#2563eb",
            color: "white",
            borderRadius: 10,
            textDecoration: "none",
          }}
        >
          {l.title}
        </a>
      ))}
    </div>
  )
}