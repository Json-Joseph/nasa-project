export async function sendSpaceChat(
  messages: { role: 'user' | 'assistant' | 'system'; content: string }[],
  mode: 'simple' | 'standard',
): Promise<string> {
  const apiUrl = import.meta.env.VITE_OPENAI_API_URL
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY

  const system =
    mode === 'simple'
      ? 'You are a friendly space teacher for kids ages 8–14. Use short sentences, fun analogies, and no jargon without explaining it. Stay factual and encouraging.'
      : 'You are a knowledgeable space educator for teenagers. Be accurate, clear, and engaging. Cite concepts precisely when helpful.'

  if (apiUrl && apiKey) {
    const body = {
      model: 'gpt-4o-mini',
      messages: [{ role: 'system', content: system }, ...messages],
      temperature: 0.6,
    }
    const res = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
    })
    if (!res.ok) {
      const t = await res.text()
      throw new Error(t || 'Chat request failed')
    }
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] }
    const text = data.choices?.[0]?.message?.content?.trim()
    if (text) return text
  }

  // Demo fallback when no API configured
  const last = messages.filter((m) => m.role === 'user').pop()?.content ?? ''
  return mockReply(last, mode)
}

function mockReply(userText: string, mode: 'simple' | 'standard'): string {
  const q = userText.toLowerCase()
  if (q.includes('black hole')) {
    return mode === 'simple'
      ? 'A black hole is a place where gravity is SO strong that not even light can escape. Think of it like a slide that nothing can climb back up — but they are far away, so you are safe on Earth!'
      : 'A black hole is a region of spacetime where the escape velocity exceeds the speed of light, typically formed from stellar collapse or supermassive accumulation in galactic centers.'
  }
  if (q.includes('mars')) {
    return mode === 'simple'
      ? 'Mars is a cold desert planet we sometimes call the Red Planet because of rusty dust. Scientists look for signs of ancient water there!'
      : 'Mars exhibits evidence of past liquid water, thin CO₂ atmosphere (~0.6% of Earth pressure), and is a primary target for astrobiology and future exploration.'
  }
  if (q.includes('iss') || q.includes('space station')) {
    return mode === 'simple'
      ? 'The ISS is a football-field-sized science home that orbits Earth about every 90 minutes. Astronauts do experiments that help us learn about living in space!'
      : 'The International Space Station operates in low Earth orbit (~400 km) as a microgravity laboratory for biology, materials science, and human physiology.'
  }
  return mode === 'simple'
    ? 'Great question! Space is huge and full of stars, planets, and mysteries. Try asking about planets, rockets, or astronauts — I love those topics!'
    : 'Thanks for your question. Configure VITE_OPENAI_API_URL and VITE_OPENAI_API_KEY for full AI answers, or ask about planets, Mars, black holes, or the ISS for built-in demo replies.'
}
