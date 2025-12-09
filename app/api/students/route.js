import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'app/api/students/students.json');

export async function GET() {
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  return Response.json(data, {
    headers: { 'Cache-Control': 'no-cache' },
  });
}

export async function POST(req) {
  const body = await req.json();
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const newStudent = {
    id: data.length ? data[data.length - 1].id + 1 : 1,
    name: body.name,
    nis: parseInt(body.nis),
    class: body.class,
  };
  data.push(newStudent);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  return Response.json(newStudent, { status: 201 });
}