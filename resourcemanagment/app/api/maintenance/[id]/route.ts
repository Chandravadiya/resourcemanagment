import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

// GET single maintenance record
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const maintenance = await prisma.maintenance.findUnique({
            where: { maintenance_id: parseInt(id) },
            include: { resources: true }
        });

        if (!maintenance) {
            return NextResponse.json({ error: 'Maintenance record not found' }, { status: 404 });
        }

        return NextResponse.json(maintenance);
    } catch (error) {
        console.error('Error fetching maintenance record:', error);
        return NextResponse.json({ error: 'Failed to fetch maintenance record' }, { status: 500 });
    }
}

// PUT update maintenance record
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { resource_id, maintenance_type, scheduled_date, status, notes } = body;

        const maintenance = await prisma.maintenance.update({
            where: { maintenance_id: parseInt(id) },
            data: {
                resource_id: resource_id ? parseInt(resource_id) : null,
                maintenance_type,
                scheduled_date: scheduled_date ? new Date(scheduled_date) : null,
                status,
                notes
            }
        });

        return NextResponse.json(maintenance);
    } catch (error) {
        console.error('Error updating maintenance record:', error);
        return NextResponse.json({ error: 'Failed to update maintenance record' }, { status: 500 });
    }
}

// DELETE maintenance record
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await prisma.maintenance.delete({
            where: { maintenance_id: parseInt(id) }
        });

        return NextResponse.json({ message: 'Maintenance record deleted successfully' });
    } catch (error) {
        console.error('Error deleting maintenance record:', error);
        return NextResponse.json({ error: 'Failed to delete maintenance record' }, { status: 500 });
    }
}
