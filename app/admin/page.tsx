"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

export default function Admin() {
  const router = useRouter()

  useEffect(() => {
    check()
  }, [])

  async function check() {
    const { data } = await supabase.auth.getUser()

    if (!data.user) {
      router.push("/login")
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Admin Dashboard 🔥</h1>
      <p>คุณล็อกอินแล้ว</p>
    </div>
  )
}