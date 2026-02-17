import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

// GET single booking
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const booking = await prisma.bookings.findUnique({
            where: { booking_id: parseInt(id) },
            include: {
                resources: true,
                users_bookings_user_idTousers: true,
                users_bookings_approver_idTousers: true
            }
        });

        if (!booking) {
            return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
        }

        return NextResponse.json(booking);
    } catch (error) {
        console.error('Error fetching booking:', error);
        return NextResponse.json({ error: 'Failed to fetch booking' }, { status: 500 });
    }
}

// PUT update booking
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { resource_id, user_id, start_datetime, end_datetime, status, approver_id } = body;

        const booking = await prisma.bookings.update({
            where: { booking_id: parseInt(id) },
            data: {
                resource_id: resource_id ? parseInt(resource_id) : null,
                user_id: user_id ? parseInt(user_id) : null,
                start_datetime: start_datetime ? new Date(start_datetime) : null,
                end_datetime: end_datetime ? new Date(end_datetime) : null,
                status,
                approver_id: approver_id ? parseInt(approver_id) : null
            }
        });

        return NextResponse.json(booking);
    } catch (error) {
        console.error('Error updating booking:', error);
        return NextResponse.json({ error: 'Failed to update booking' }, { status: 500 });
    }
}

// DELETE booking
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await prisma.bookings.delete({
            where: { booking_id: parseInt(id) }
        });

        return NextResponse.json({ message: 'Booking deleted successfully' });
    } catch (error) {
        console.error('Error deleting booking:', error);
        return NextResponse.json({ error: 'Failed to delete booking' }, { status: 500 });
    }
}
