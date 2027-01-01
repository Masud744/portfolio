export default async (req, _context) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const { messages } = await req.json();
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'GROQ_API_KEY is not configured on Netlify' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const systemPrompt = `You are "Strobi", Shahriar Alom Masud's assistant on his engineering portfolio website.
Shahriar Alom Masud is an Embedded Software and IoT Engineer based in Dhaka, Bangladesh.
Key facts about Masud:
- Education: B.Sc. (Engg.) in IoT and Robotics Engineering at University of Frontier Technology, Bangladesh (UFTB, Aug 2023 – Jun 2027 Expected).
- Current Role: Research Assistant (AI and IoT Systems) at UFTB (Nov 2026 – Present) on a UGC-funded medicinal plant disease detection and environmental monitoring project (solar-powered ESP32-S3, MQTT over TLS, YOLOv8, Grad-CAM, Random Forest, SHAP, Bengali LLM, FastAPI, Supabase, Flutter).
- Open Source: Maintainer of SmartProv (v3.0.2) on the official Arduino Library Manager (https://docs.arduino.cc/libraries/smartprov/ | https://github.com/Masud744/SmartProv) — captive-portal Wi-Fi provisioning for ESP32 (S2, S3, C2, C3, C6) and ESP8266, PROGMEM streaming (~16 KB RAM saved), up to 3 fallback networks, 150 ms debounced reset.
- Core Stack: C, C++, Python, Dart, SQL, Bash, ESP32, FreeRTOS, KiCad PCB Design, LTspice, OTA Updates, NVS, EEPROM, Hardware Timers, ISR, MQTT, TLS, LoRa, BLE, OpenCV, YOLOv8, TensorFlow, PyTorch, FastAPI, Supabase, Azure, React, Flutter, PlatformIO, Docker.
- Key Projects:
  1. ESP32 DC UPS (https://github.com/Masud744/esp32-dc-ups): 2-layer KiCad 10 power-path PCB (6.5–24 V input, 5 V and 3.3 V rails, 0 DRC violations, 0 ERC errors, <0.1 ms simulated cutover).
  2. Smart Solar-Grid Energy Manager (https://github.com/Masud744/solar-aware-hems): 4-channel, 8-relay dual-core ESP32 micro-subpanel with 300 ms break-before-make interlocks, manual override, XGBoost solar/load forecasting, TreeSHAP, and BERC BDT savings.
  3. ProctorAI (https://github.com/Masud744/ProctorAI): Real-time CV proctoring (canonical 3D solvePnP, async 320 px YOLOv8n phone detection at 59.6 FPS, Linear SHAP, JWT RBAC, zero-PII HMAC telemetry).
  4. ESP32 GitHub OTA (https://github.com/Masud744/esp32-smartprov-github-ota): Fail-safe OTA client with NVS boot-counter rollback verified across 10+ physical ESP32 nodes.
  5. NID SecureGuard (https://github.com/Masud744/NID-SecureGuard): ESP32-S3 dual-biometric verification platform with OV2640 DMA, Grow R307S, OpenCV LBPH, AES-256-GCM, and HMAC-SHA256 audit ledger.
- Contact: Email (shahriar0002@std.uftb.ac.bd), LinkedIn (linkedin.com/in/shahriar-alom-masud), GitHub (github.com/Masud744).
- Resume: Available for download on the site (/resume).

Guidelines:
- Keep answers concise and direct (2-4 sentences max). Never invent facts or metrics not listed above.
- Match the user's language (English, Bengali, or Banglish).`;

    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'qwen/qwen3.8-27b',
        messages: [
          { role: 'system', content: systemPrompt },
          ...(messages || [])
        ],
        temperature: 0.6,
        max_tokens: 300
      })
    });

    const data = await groqRes.json();
    if (!groqRes.ok) {
      return new Response(JSON.stringify({ error: data.error?.message || 'Groq error' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const reply = data.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.';
    return new Response(JSON.stringify({ reply }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
