import path from 'path'
import { defineConfig } from 'prisma/config'

export default defineConfig({
  earlyAccess: true,
  schema: path.join('prisma', 'schema.prisma'),
  migrate: {
    async adapter() {
      const { PrismaMysql } = await import('@prisma/adapter-mysql')
      return new PrismaMysql({
        host: 'localhost',
        port: 3306,
        user: 'root',
        password: '',
        database: 'clinique_rdv',
      })
    },
  },
})