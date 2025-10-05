import { NextRequest, NextResponse } from 'next/server';
import { FractionCalculator } from '@/lib/fractionUtils';

export async function POST(request: NextRequest) {
  try {
    const { value, convertTo } = await request.json();

    if (value === undefined || !convertTo) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      );
    }

    let result: any;
    let steps: string[] = [];

    if (convertTo === 'decimal') {
      // Convert fraction to decimal
      const { numerator, denominator } = value;
      const decimal = FractionCalculator.toDecimal(value);
      
      steps = [
        `Converting fraction to decimal: ${numerator}/${denominator}`,
        `Divide numerator by denominator: ${numerator} ÷ ${denominator}`,
        `Result: ${decimal}`
      ];
      
      result = {
        decimal,
        percentage: (decimal * 100).toFixed(2) + '%',
        repeating: isRepeatingDecimal(decimal)
      };
    } else if (convertTo === 'fraction') {
      // Convert decimal to fraction
      const fraction = FractionCalculator.fromDecimal(value);
      
      steps = [
        `Converting decimal to fraction: ${value}`,
        `Express as fraction with appropriate denominator`,
        `Simplify: ${fraction.numerator}/${fraction.denominator}`
      ];
      
      result = {
        fraction,
        mixed: FractionCalculator.toMixed(fraction),
        isProper: FractionCalculator.isProper(fraction)
      };
    } else if (convertTo === 'percentage') {
      // Convert to percentage
      let percentage: number;
      if (typeof value === 'number') {
        percentage = value * 100;
      } else {
        percentage = FractionCalculator.toDecimal(value) * 100;
      }
      
      steps = [
        `Converting to percentage`,
        `Multiply by 100: ${typeof value === 'number' ? value : `${value.numerator}/${value.denominator}`} × 100`,
        `Result: ${percentage.toFixed(2)}%`
      ];
      
      result = {
        percentage: percentage.toFixed(2) + '%',
        decimal: percentage / 100
      };
    }

    return NextResponse.json({
      result,
      steps,
      originalValue: value,
      convertedTo: convertTo
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function isRepeatingDecimal(decimal: number): boolean {
  const str = decimal.toString();
  return str.includes('e') || str.length > 10; // Simple check for repeating/very long decimals
}
