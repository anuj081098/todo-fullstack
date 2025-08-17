import dbConnect from '../../../../lib/dbConnect';
import Item from '../../../../lib/models/Item';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../../../utils/authOptions';

export async function GET(req, { params }) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }
  const item = await Item.findOne({ _id: params.id, owner: session.user.id });
  if (!item) {
    return new Response('Not found', { status: 404 });
  }
  return Response.json(item);
}

export async function PUT(req, { params }) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }
  const body = await req.json();
  const item = await Item.findOneAndUpdate({ _id: params.id, owner: session.user.id }, body, { new: true });
  if (!item) {
    return new Response('Not found', { status: 404 });
  }
  return Response.json(item);
}

export async function DELETE(req, { params }) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }
  const item = await Item.findOneAndDelete({ _id: params.id, owner: session.user.id });
  if (!item) {
    return new Response('Not found', { status: 404 });
  }
  return Response.json({ success: true });
}
