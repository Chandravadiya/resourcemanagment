import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

// GET all cupboards with shelves
export async function GET() {
    try {
        const cupboards = await prisma.cupboards.findMany({
            include: {
                shelves: true,
                resources: {
                    include: {
                        buildings: true
                    }
                }
            },
            orderBy: { cupboard_id: 'desc' }
        });
        return NextResponse.json(cupboards);
    } catch (error) {
        console.error('Error fetching cupboards:', error);
        return NextResponse.json({ error: 'Failed to fetch cupboards' }, { status: 500 });
    }
}

// POST create new cupboard with shelves
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { cupboard_name, resource_id, total_shelves, shelves } = body;

        // Create cupboard
        const cupboard = await prisma.cupboards.create({
            data: {
                cupboard_name,
                resource_id: resource_id ? parseInt(resource_id) : null,
                total_shelves: total_shelves ? parseInt(total_shelves) : null
            }
        });

        // Create shelves if provided
        if (shelves && Array.isArray(shelves) && shelves.length > 0) {
            await prisma.shelves.createMany({
                data: shelves.map((shelf: { shelf_number: number; capacity: number; description: string }) => ({
                    cupboard_id: cupboard.cupboard_id,
                    shelf_number: shelf.shelf_number,
                    capacity: shelf.capacity ? parseInt(String(shelf.capacity)) : null,
                    description: shelf.description || null
                }))
            });
        }

        // Fetch the created cupboard with shelves
        const createdCupboard = await prisma.cupboards.findUnique({
            where: { cupboard_id: cupboard.cupboard_id },
            include: { shelves: true }
        });

        return NextResponse.json(createdCupboard, { status: 201 });
    } catch (error) {
        console.error('Error creating cupboard:', error);
        return NextResponse.json({ error: 'Failed to create cupboard' }, { status: 500 });
    }
}
