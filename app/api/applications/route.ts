import { NextRequest, NextResponse } from 'next/server';
import { applicationFormSchema } from '@/lib/validations';
import { sendApplicationEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the form data
    const validatedData = applicationFormSchema.parse(body);
    
    // Send email notification
    await sendApplicationEmail(validatedData);
    
    return NextResponse.json({
      success: true,
      message: 'Application submitted successfully! We will contact you soon.',
      data: validatedData
    });
    
  } catch (error) {
    console.error('Application submission error:', error);
    
    return NextResponse.json({
      success: false,
      message: 'Failed to submit application. Please try again.',
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 400 });
  }
}