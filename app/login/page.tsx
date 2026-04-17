"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"

export default function Login() {
  const [email, setEmail] = useState("")

  const login = async () => {
    const { error } = await supabase.auth.signInWithOtp({
      email,
    })

    if (!error) alert("เช็คอีเมลเพื่อเข้าใช้งาน")
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Login Admin</h1>

      <input
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: 10 }}
      />

      <button onClick={login} style={{ marginLeft: 10 }}>
        Login
      </button>
    </div>
  )
}