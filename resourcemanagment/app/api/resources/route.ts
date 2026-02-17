import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

// GET all resources
export async function GET() {
    try {
        const resources = await prisma.resources.findMany({
            include: {
                buildings: true,
                resource_types: true
            },
            orderBy: { resource_id: 'desc' }
        });
        return NextResponse.json(resources);
    } catch (error) {
        console.error('Error fetching resources:', error);
        return NextResponse.json({ error: 'Failed to fetch resources' }, { status: 500 });
    }
}

// POST create new resource
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { resource_name, resource_type_id, building_id, floor_number, description } = body;

        const resource = await prisma.resources.create({
            data: {
                resource_name,
                resource_type_id: resource_type_id ? parseInt(resource_type_id) : null,
                building_id: building_id ? parseInt(building_id) : null,
                floor_number: floor_number ? parseInt(floor_number) : null,
                description
            }
        });

        return NextResponse.json(resource, { status: 201 });
    } catch (error) {
        console.error('Error creating resource:', error);
        return NextResponse.json({ error: 'Failed to create resource' }, { status: 500 });
    }
}
