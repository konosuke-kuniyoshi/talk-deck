
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

const isStringArray = (value: unknown): value is string[] =>
    Array.isArray(value) && value.every((item) => typeof item === 'string');

export async function POST(request: NextRequest) {
    try {
        const body: unknown = await request.json();
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
        }

        const requestData = body as Record<string, unknown>;
        const genreIds = requestData.genreIds;
        const cardCount = requestData.cardCount;
        const rawExcludeCardIds = requestData.excludeCardIds;

        if (!isStringArray(genreIds) || genreIds.length === 0) {
            return NextResponse.json(
                { error: 'Genre IDs are required' },
                { status: 400 }
            );
        }

        if (typeof cardCount !== 'number' || !Number.isInteger(cardCount) || cardCount <= 0) {
            return NextResponse.json(
                { error: 'Card count must be greater than 0' },
                { status: 400 }
            );
        }

        if (rawExcludeCardIds !== undefined && !isStringArray(rawExcludeCardIds)) {
            return NextResponse.json(
                { error: 'Excluded card IDs must be strings' },
                { status: 400 }
            );
        }
        const excludeCardIds = rawExcludeCardIds === undefined ? [] : rawExcludeCardIds;

        // ランダムが選択されているか確認
        const isRandom = genreIds.includes('random');

        const whereClause = isRandom
            ? { id: { notIn: excludeCardIds } }
            : {
                genreId: { in: genreIds },
                id: { notIn: excludeCardIds },
            };

        const availableCards = await prisma.card.findMany({
            where: whereClause,
            include: {
                genre: {
                    select: {
                        id: true,
                        name: true,
                        color: true
                    }
                }
            }
        });

        // カードが足りない場合
        if (availableCards.length === 0) {
            return NextResponse.json(
                { error: 'No cards available' },
                { status: 404 }
            );
        }

        if (availableCards.length < cardCount) {
            return NextResponse.json(
                { error: `Only ${availableCards.length} cards available, but ${cardCount} requested` },
                { status: 400 }
            );
        }

        const shuffled = [...availableCards];
        for (let index = shuffled.length - 1; index > 0; index -= 1) {
            const swapIndex = Math.floor(Math.random() * (index + 1));
            [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
        }
        const selectedCards = shuffled.slice(0, cardCount);

        return NextResponse.json(selectedCards, { status: 200 });

    } catch (error) {
        console.error('Failed to draw cards:', error);
        return NextResponse.json(
            { error: 'Failed to draw cards' },
            { status: 500 }
        );
    }
}