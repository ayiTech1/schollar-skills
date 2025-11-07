import { NextRequest, NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/validations';
import { sendContactEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the form data
    const validatedData = contactFormSchema.parse(body);
    
    // Send email notification
    await sendContactEmail(validatedData);
    
    return NextResponse.json({
      success: true,
      message: 'Message sent successfully! We will get back to you soon.',
      data: validatedData
    });
    
  } catch (error) {
    console.error('Contact form submission error:', error);
    
    return NextResponse.json({
      success: false,
      message: 'Failed to send message. Please try again.',
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 400 });
  }
}