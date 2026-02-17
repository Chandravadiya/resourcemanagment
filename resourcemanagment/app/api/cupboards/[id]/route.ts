import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

// GET single cupboard
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const cupboard = await prisma.cupboards.findUnique({
            where: { cupboard_id: parseInt(id) },
            include: {
                shelves: true,
                resources: {
                    include: {
                        buildings: true
                    }
                }
            }
        });

        if (!cupboard) {
            return NextResponse.json({ error: 'Cupboard not found' }, { status: 404 });
        }

        return NextResponse.json(cupboard);
    } catch (error) {
        console.error('Error fetching cupboard:', error);
        return NextResponse.json({ error: 'Failed to fetch cupboard' }, { status: 500 });
    }
}

// PUT update cupboard and its shelves
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { cupboard_name, resource_id, total_shelves, shelves } = body;

        // Update cupboard
        const cupboard = await prisma.cupboards.update({
            where: { cupboard_id: parseInt(id) },
            data: {
                cupboard_name,
                resource_id: resource_id ? parseInt(resource_id) : null,
                total_shelves: total_shelves ? parseInt(total_shelves) : null
            }
        });

        // Update shelves if provided
        if (shelves && Array.isArray(shelves)) {
            // Delete existing shelves
            await prisma.shelves.deleteMany({
                where: { cupboard_id: parseInt(id) }
            });

            // Create new shelves
            if (shelves.length > 0) {
                await prisma.shelves.createMany({
                    data: shelves.map((shelf: { shelf_number: number; capacity: number; description: string }) => ({
                        cupboard_id: cupboard.cupboard_id,
                        shelf_number: shelf.shelf_number,
                        capacity: shelf.capacity ? parseInt(String(shelf.capacity)) : null,
                        description: shelf.description || null
                    }))
                });
            }
        }

        // Fetch updated cupboard with shelves
        const updatedCupboard = await prisma.cupboards.findUnique({
            where: { cupboard_id: cupboard.cupboard_id },
            include: { shelves: true }
        });

        return NextResponse.json(updatedCupboard);
    } catch (error) {
        console.error('Error updating cupboard:', error);
        return NextResponse.json({ error: 'Failed to update cupboard' }, { status: 500 });
    }
}

// DELETE cupboard (and its shelves due to cascade)
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        // Delete shelves first
        await prisma.shelves.deleteMany({
            where: { cupboard_id: parseInt(id) }
        });

        // Then delete cupboard
        await prisma.cupboards.delete({
            where: { cupboard_id: parseInt(id) }
        });

        return NextResponse.json({ message: 'Cupboard deleted successfully' });
    } catch (error) {
        console.error('Error deleting cupboard:', error);
        return NextResponse.json({ error: 'Failed to delete cupboard' }, { status: 500 });
    }
}
