import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'app/api/students/students.json');

export async function PUT(req, { params }) {
  const referer = req.headers.get('referer');
  if (!referer || !referer.includes('localhost')) {
    return Response.json({ error: 'Access denied' }, { status: 403 });
  }

  const { id } = await params;
  const studentId = parseInt(id);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const index = data.findIndex(s => s.id === studentId);
  if (index === -1) return Response.json({ error: 'Not found' }, { status: 404 });

  const body = await req.json();
  data[index] = { id: studentId, name: body.name, nis: parseInt(body.nis), class: body.class };
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log('Updated students:', data);
  return Response.json(data[index]);
}

export async function DELETE(req, { params }) {
  const referer = req.headers.get('referer');
  if (!referer || !referer.includes('localhost')) {
    return Response.json({ error: 'Access denied' }, { status: 403 });
  }

  const { id } = await params;
  const studentId = parseInt(id);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const index = data.findIndex(s => s.id === studentId);
  if (index === -1) return Response.json({ error: 'Not found' }, { status: 404 });

  const deleted = data.splice(index, 1);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  return Response.json(deleted[0]);
}