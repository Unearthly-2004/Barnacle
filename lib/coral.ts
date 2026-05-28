import { execFileSync } from 'child_process'

export async function coralQuery(sql: string): Promise<string> {
  const result = execFileSync(
    '/home/shrujan/.local/bin/coral',
    ['sql', sql],
    {
      timeout: 30000,
      encoding: 'utf-8',
      env: {
        ...process.env,
        HOME: '/home/shrujan',
        PATH: '/home/shrujan/.local/bin:/usr/local/bin:/usr/bin:/bin',
        CORAL_CONFIG_DIR: '/home/shrujan/.config/coral'
      }
    }
  )
  return result
}
