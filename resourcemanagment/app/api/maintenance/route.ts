import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

// GET all maintenance records
export async function GET() {
    try {
        const maintenanceRecords = await prisma.maintenance.findMany({
            include: {
                resources: true
            },
            orderBy: { scheduled_date: 'desc' }
        });
        return NextResponse.json(maintenanceRecords);
    } catch (error) {
        console.error('Error fetching maintenance records:', error);
        return NextResponse.json({ error: 'Failed to fetch maintenance records' }, { status: 500 });
    }
}

// POST create new maintenance record
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { resource_id, maintenance_type, scheduled_date, status, notes } = body;

        const maintenance = await prisma.maintenance.create({
            data: {
                resource_id: resource_id ? parseInt(resource_id) : null,
                maintenance_type,
                scheduled_date: scheduled_date ? new Date(scheduled_date) : null,
                status,
                notes
            }
        });

        return NextResponse.json(maintenance, { status: 201 });
    } catch (error) {
        console.error('Error creating maintenance record:', error);
        return NextResponse.json({ error: 'Failed to create maintenance record' }, { status: 500 });
    }
}
