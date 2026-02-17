import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

// GET all bookings
export async function GET() {
    try {
        const bookings = await prisma.bookings.findMany({
            include: {
                resources: true,
                users_bookings_user_idTousers: true,
                users_bookings_approver_idTousers: true
            },
            orderBy: { created_at: 'desc' }
        });
        return NextResponse.json(bookings);
    } catch (error) {
        console.error('Error fetching bookings:', error);
        return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 });
    }
}

// POST create new booking
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { resource_id, user_id, start_datetime, end_datetime, status, approver_id } = body;

        const booking = await prisma.bookings.create({
            data: {
                resource_id: resource_id ? parseInt(resource_id) : null,
                user_id: user_id ? parseInt(user_id) : null,
                start_datetime: start_datetime ? new Date(start_datetime) : null,
                end_datetime: end_datetime ? new Date(end_datetime) : null,
                status: status || 'Pending',
                approver_id: approver_id ? parseInt(approver_id) : null,
                created_at: new Date()
            }
        });

        return NextResponse.json(booking, { status: 201 });
    } catch (error) {
        console.error('Error creating booking:', error);
        return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 });
    }
}
