import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

export async function GET() {
    try {
        const [
            usersCount,
            resourcesCount,
            bookingsCount,
            maintenanceCount,
            pendingApprovals,
            activeBookings
        ] = await Promise.all([
            prisma.users.count(),
            prisma.resources.count(),
            prisma.bookings.count(),
            prisma.maintenance.count({
                where: { status: { not: 'Completed' } }
            }),
            prisma.bookings.count({
                where: { status: 'Pending' }
            }),
            prisma.bookings.count({
                where: {
                    status: 'Approved',
                    end_datetime: { gte: new Date() }
                }
            })
        ]);

        return NextResponse.json({
            users: usersCount,
            resources: resourcesCount,
            bookings: bookingsCount,
            maintenance: maintenanceCount,
            pendingApprovals,
            activeBookings
        });
    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
    }
}
