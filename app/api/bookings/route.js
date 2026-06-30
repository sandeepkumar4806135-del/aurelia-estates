import { NextResponse } from 'next/server';
import { supabase } from '@/src/lib/supabase';

export async function POST(request) {
  try {
    const body = await request.json();

    const { propertyId, name, email, phone, preferredDate, message } = body;

    // Validate required fields
    if (!propertyId || !name || !email || !phone || !preferredDate) {
      return NextResponse.json(
        { error: 'Missing required fields: propertyId, name, email, phone, preferredDate' },
        { status: 400 }
      );
    }

    // In production, this would insert into a 'bookings' table in Supabase:
    //
    // const { data, error } = await supabase
    //   .from('bookings')
    //   .insert([
    //     {
    //       property_id: propertyId,
    //       customer_name: name,
    //       customer_email: email,
    //       customer_phone: phone,
    //       preferred_date: preferredDate,
    //       message: message || '',
    //       status: 'pending',
    //       created_at: new Date().toISOString(),
    //     },
    //   ])
    //   .select();
    //
    // if (error) {
    //   return NextResponse.json({ error: error.message }, { status: 500 });
    // }

    // Mock success response for development
    console.log('Booking submission received:', {
      propertyId,
      name,
      email,
      phone,
      preferredDate,
      message,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Visit booking request submitted successfully.',
        booking: {
          propertyId,
          customerName: name,
          customerEmail: email,
          preferredDate,
          status: 'pending',
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Booking API error:', error);
    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    );
  }
}