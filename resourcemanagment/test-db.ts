import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('Connecting to database...')
    try {
        const userCount = await prisma.users.count()
        console.log(`Successfully connected! Found ${userCount} users.`)

        const resourceCount = await prisma.resources.count()
        console.log(`Found ${resourceCount} resources.`)

    } catch (e) {
        console.error('Error connecting to database:', e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
