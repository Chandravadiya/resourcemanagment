import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

// GET all users
export async function GET() {
    try {
        const users = await prisma.users.findMany({
            orderBy: { created_at: 'desc' }
        });
        return NextResponse.json(users);
    } catch (error) {
        console.error('Error fetching users:', error);
        return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
    }
}

// POST create new user
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, email, role, password } = body;

        const user = await prisma.users.create({
            data: {
                name,
                email,
                role,
                password,
                created_at: new Date()
            }
        });

        return NextResponse.json(user, { status: 201 });
    } catch (error) {
        console.error('Error creating user:', error);
        return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
    }
}
