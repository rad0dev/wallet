const requiredEnvVars = [
  'PORT',
  'FRONTEND_URL',
  'JWT_SECRET',
  'DATABASE_URL',
] as const

type EnvVars = (typeof requiredEnvVars)[number]

function validateEnv(): Record<EnvVars, string> {
  const missing = requiredEnvVars.filter((key) => !process.env[key])

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}`
    )
  }

  return Object.fromEntries(
    requiredEnvVars.map((key) => [key, process.env[key] as string])
  ) as Record<EnvVars, string>
}

export const env = validateEnv()
