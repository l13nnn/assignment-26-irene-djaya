"use client";

import { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, message, Space } from 'antd';

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [form] = Form.useForm();

  const fetchStudents = async () => {
    setLoading(true);
    const res = await fetch(`/api/students?t=${Date.now()}`, { cache: 'no-cache' });
    const data = await res.json();
    setStudents([...data]);
    setLoading(false);
  };

  const handleAddStudent = async (values) => {
    const res = await fetch('/api/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    if (res.ok) {
      message.success('Student added successfully!');
      form.resetFields();
      setModalOpen(false);
      fetchStudents();
    }
  };

  const handleEditStudent = async (values) => {
    setUpdating(true);
    try {
      const res = await fetch(`/api/${editingStudent.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (res.ok) {
        message.success('Student updated!');
        form.resetFields();
        setEditingStudent(null);
        setModalOpen(false);
        await fetchStudents();
      } else {
        const errorData = await res.json();
        message.error(`Failed to update student: ${errorData.error || 'Unknown error'}`);
      }
    } catch (error) {
      message.error('An error occurred while updating the student.');
      console.error('Update error:', error);
    } finally {
      setUpdating(false);
    }
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    form.setFieldsValue(student);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    const res = await fetch(`/api/${id}`, { method: 'DELETE' });

    if (res.ok) {
      message.success("Student deleted!");
      fetchStudents();
    }
  };

  const handleSubmit = (values) => {
    if (editingStudent) {
      handleEditStudent(values);
    } else {
      handleAddStudent(values);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <>
      <Button
        type="primary"
        onClick={() => {
          setEditingStudent(null);
          form.resetFields();
          setModalOpen(true);
        }}
        style={{ marginBottom: 16 }}
      >
        Add New Student
      </Button>

      <Table
        dataSource={students}
        rowKey="id"
        loading={loading}
        columns={[
          { title: 'ID', dataIndex: 'id' },
          { title: 'Name', dataIndex: 'name' },
          { title: 'Nis', dataIndex: 'nis' },
          { title: 'Class', dataIndex: 'class' },
          {
            title: 'Actions',
            render: (_, record) => (
              <Space>
                <Button type="primary" onClick={() => openEditModal(record)}>
                  Edit
                </Button>
                <Button danger onClick={() => handleDelete(record.id)} loading={deleting}>
                  Delete
                </Button>
              </Space>
            ),
          },
        ]}
      />

      <Modal
        title={editingStudent ? "Edit Student" : "Add New Student"}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="nis" label="NIS" rules={[{ required: true }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="class" label="Class" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              {editingStudent ? "Update" : "Submit"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}