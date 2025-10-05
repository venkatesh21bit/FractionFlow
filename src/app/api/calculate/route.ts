import { NextRequest, NextResponse } from 'next/server';
import { FractionCalculator } from '@/lib/fractionUtils';
import { Fraction } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const { fraction1, fraction2, operation } = await request.json();

    if (!fraction1 || !fraction2 || !operation) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      );
    }

    let result: Fraction;
    let steps: string[] = [];

    switch (operation) {
      case 'add':
        result = FractionCalculator.add(fraction1, fraction2);
        steps = [
          `Adding fractions: ${fraction1.numerator}/${fraction1.denominator} + ${fraction2.numerator}/${fraction2.denominator}`,
          `Find common denominator: LCM of ${fraction1.denominator} and ${fraction2.denominator} = ${FractionCalculator.lcm(fraction1.denominator, fraction2.denominator)}`,
          `Convert to equivalent fractions and add numerators`,
          `Simplify the result: ${result.numerator}/${result.denominator}`
        ];
        break;
      case 'subtract':
        result = FractionCalculator.subtract(fraction1, fraction2);
        steps = [
          `Subtracting fractions: ${fraction1.numerator}/${fraction1.denominator} - ${fraction2.numerator}/${fraction2.denominator}`,
          `Find common denominator: LCM of ${fraction1.denominator} and ${fraction2.denominator} = ${FractionCalculator.lcm(fraction1.denominator, fraction2.denominator)}`,
          `Convert to equivalent fractions and subtract numerators`,
          `Simplify the result: ${result.numerator}/${result.denominator}`
        ];
        break;
      case 'multiply':
        result = FractionCalculator.multiply(fraction1, fraction2);
        steps = [
          `Multiplying fractions: ${fraction1.numerator}/${fraction1.denominator} × ${fraction2.numerator}/${fraction2.denominator}`,
          `Multiply numerators: ${fraction1.numerator} × ${fraction2.numerator} = ${fraction1.numerator * fraction2.numerator}`,
          `Multiply denominators: ${fraction1.denominator} × ${fraction2.denominator} = ${fraction1.denominator * fraction2.denominator}`,
          `Simplify the result: ${result.numerator}/${result.denominator}`
        ];
        break;
      case 'divide':
        result = FractionCalculator.divide(fraction1, fraction2);
        steps = [
          `Dividing fractions: ${fraction1.numerator}/${fraction1.denominator} ÷ ${fraction2.numerator}/${fraction2.denominator}`,
          `Multiply by reciprocal: ${fraction1.numerator}/${fraction1.denominator} × ${fraction2.denominator}/${fraction2.numerator}`,
          `Multiply numerators and denominators`,
          `Simplify the result: ${result.numerator}/${result.denominator}`
        ];
        break;
      default:
        return NextResponse.json(
          { error: 'Invalid operation' },
          { status: 400 }
        );
    }

    return NextResponse.json({
      result,
      steps,
      decimal: FractionCalculator.toDecimal(result),
      isSimplified: FractionCalculator.equals(result, FractionCalculator.simplify(result))
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
