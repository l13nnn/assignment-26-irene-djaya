import students from './data';

export async function GET() {
  return Response.json(students);
}

export async function POST(req) {
  const body = await req.json();
  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name: body.name,
    nis: parseInt(body.nis),
    class: body.class,
  };
  students.push(newStudent);
  return Response.json(newStudent, { status: 201 });
}