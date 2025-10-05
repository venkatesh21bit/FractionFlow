import { NextRequest, NextResponse } from 'next/server';
import { generateRandomProblem } from '@/lib/fractionUtils';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const difficulty = searchParams.get('difficulty') || 'medium';
    const type = searchParams.get('type') || 'fraction';
    const count = parseInt(searchParams.get('count') || '1');

    const problems = [];
    
    for (let i = 0; i < count; i++) {
      if (type === 'fraction') {
        problems.push(generateRandomProblem());
      } else if (type === 'decimal') {
        const decimalValue = Math.random() * 10;
        problems.push({
          id: Math.random().toString(36).substr(2, 9),
          decimal: parseFloat(decimalValue.toFixed(3)),
          type: 'decimal-to-fraction'
        });
      }
    }

    return NextResponse.json({
      problems,
      difficulty,
      type,
      count
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
