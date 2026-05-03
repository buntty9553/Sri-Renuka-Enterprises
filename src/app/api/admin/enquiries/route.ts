import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '@/lib/db';
import { Enquiry } from '@/models';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  try {
    // Verify authentication
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    const verified = verifyToken(token);

    if (!verified) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    await connectDB();

    // Get all enquiries
    const enquiries = await Enquiry.find({}).sort({ createdAt: -1 });

    return NextResponse.json(
      {
        success: true,
        data: enquiries,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Admin API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch enquiries',
      },
      { status: 500 }
    );
  }
}
