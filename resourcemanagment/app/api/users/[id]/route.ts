import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

// GET single user
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const user = await prisma.users.findUnique({
            where: { user_id: parseInt(id) }
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json(user);
    } catch (error) {
        console.error('Error fetching user:', error);
        return NextResponse.json({ error: 'Failed to fetch user' }, { status: 500 });
    }
}

// PUT update user
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { name, email, role, password } = body;

        const user = await prisma.users.update({
            where: { user_id: parseInt(id) },
            data: {
                name,
                email,
                role,
                ...(password && { password })
            }
        });

        return NextResponse.json(user);
    } catch (error) {
        console.error('Error updating user:', error);
        return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
    }
}

// DELETE user
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const userId = parseInt(id);

        // First, decouple the user from any bookings (user_id and approver_id)
        // We use a transaction to ensure data integrity
        await prisma.$transaction([
            prisma.bookings.updateMany({
                where: { user_id: userId },
                data: { user_id: null }
            }),
            prisma.bookings.updateMany({
                where: { approver_id: userId },
                data: { approver_id: null }
            }),
            prisma.users.delete({
                where: { user_id: userId }
            })
        ]);

        return NextResponse.json({ message: 'User deleted successfully' });
    } catch (error: any) {
        console.error('Error deleting user:', error);

        // Return a more informative error message if it's still a constraint issue
        if (error.code === 'P2003') {
            return NextResponse.json({ error: 'Cannot delete user because they are referenced in other records.' }, { status: 409 });
        }

        return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 });
    }
}
