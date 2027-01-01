import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    resolve: {
      alias: {
        'react-reveal': path.resolve(__dirname, 'src/components/react-reveal-shim.jsx'),
        'react-helmet': path.resolve(__dirname, 'src/components/react-helmet-shim.jsx'),
        'react-bootstrap': path.resolve(__dirname, 'src/components/react-bootstrap-shim.jsx'),
      },
    },
    plugins: [
      react(),
      {
        name: 'groq-local-api',
        configureServer(server) {
          server.middlewares.use('/api/chat', async (req, res, next) => {
            if (req.method !== 'POST') return next()

            let body = ''
            req.on('data', chunk => {
              body += chunk
            })

            req.on('end', async () => {
              try {
                const { messages } = JSON.parse(body || '{}')
                const key = env.GROQ_API_KEY || process.env.GROQ_API_KEY

                if (!key) {
                  res.statusCode = 500
                  res.setHeader('Content-Type', 'application/json')
                  return res.end(
                    JSON.stringify({
                      error: 'GROQ_API_KEY not found in .env.local',
                    })
                  )
                }

                const systemPrompt = `You are "Strobi", Shahriar Alom Masud's assistant on his engineering portfolio website.
Shahriar Alom Masud is an Embedded Software and IoT Engineer based in Dhaka, Bangladesh.
Key facts about Masud:
- Education: B.Sc. (Engg.) in IoT and Robotics Engineering at University of Frontier Technology, Bangladesh (UFTB, Aug 2023 – Jun 2027 Expected).
- Current Role: Research Assistant (AI and IoT Systems) at UFTB (Nov 2026 – Present) on a UGC-funded medicinal plant disease detection and environmental monitoring project.
- Open Source: Maintainer of SmartProv (v3.0.2) on the official Arduino Library Manager (https://docs.arduino.cc/libraries/smartprov/ | https://github.com/Masud744/SmartProv).
- Key Projects: ESP32 DC UPS (KiCad 10 PCB), Smart Solar-Grid Energy Manager (4-channel, 8-relay dual-core ESP32, XGBoost, TreeSHAP), ProctorAI (59.6 FPS CV proctoring, 0.787 AUROC), ESP32 GitHub OTA (10+ nodes), NID SecureGuard (ESP32-S3 dual-biometric platform).
- Contact: Email (shahriar0002@std.uftb.ac.bd), LinkedIn (linkedin.com/in/shahriar-alom-masud), GitHub (github.com/Masud744).
- Resume: Available for download on the site (/resume).

Guidelines:
- Keep answers concise and direct (2-4 sentences max). Never invent facts or metrics not listed above.
- Match the user's language (English, Bengali, or Banglish).`

                const groqRes = await fetch(
                  'https://api.groq.com/openai/v1/chat/completions',
                  {
                    method: 'POST',
                    headers: {
                      Authorization: `Bearer ${key}`,
                      'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                      model: 'qwen/qwen3.8-27b',
                      messages: [
                        { role: 'system', content: systemPrompt },
                        ...(messages || []),
                      ],
                      temperature: 0.6,
                      max_tokens: 300,
                    }),
                  }
                )

                const data = await groqRes.json()
                res.setHeader('Content-Type', 'application/json')
                if (!groqRes.ok) {
                  res.statusCode = 500
                  return res.end(
                    JSON.stringify({ error: data.error?.message || 'Groq error' })
                  )
                }

                const reply =
                  data.choices?.[0]?.message?.content || 'No response.'
                res.statusCode = 200
                res.end(JSON.stringify({ reply }))
              } catch (err) {
                res.statusCode = 500
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ error: err.message }))
              }
            })
          })
        },
      },
    ],
  }
})
