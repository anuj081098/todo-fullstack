import dbConnect from '../../../lib/dbConnect';
import Item from '../../../lib/models/Item';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../../utils/authOptions';

export async function GET(req) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }
  const items = await Item.find({ owner: session.user.id });
  return Response.json(items);
}

export async function POST(req) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }
  const body = await req.json();
  const item = await Item.create({ ...body, owner: session.user.id });
  return Response.json(item);
}
