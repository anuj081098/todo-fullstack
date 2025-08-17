import dbConnect from '../../../lib/dbConnect';
import User from '../../../lib/models/User';
import bcrypt from 'bcryptjs';

export async function POST(req) {
  await dbConnect();
  const { username, password } = await req.json();
  if (!username || !password) {
    return new Response('Missing fields', { status: 400 });
  }
  const existing = await User.findOne({ username });
  if (existing) {
    return new Response('User exists', { status: 409 });
  }
  const hashed = bcrypt.hashSync(password, 10);
  const user = await User.create({ username, password: hashed });
  return Response.json({ success: true, user: { id: user._id, username: user.username } });
}
