import students from '../data';

export async function PUT(req, { params }) {
  const id = parseInt(params.id);
  const index = students.findIndex(s => s.id === id);
  if (index === -1) return Response.json({ error: 'Not found' }, { status: 404 });

  const body = await req.json();
  students[index] = { id, name: body.name, nis: parseInt(body.nis), class: body.class };
  return Response.json(students[index]);
}

export async function DELETE(_, { params }) {
  const id = parseInt(params.id);
  const index = students.findIndex(s => s.id === id);
  if (index === -1) return Response.json({ error: 'Not found' }, { status: 404 });

  const deleted = students.splice(index, 1);
  return Response.json(deleted[0]);
}