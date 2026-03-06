import { useState, useEffect } from 'react';
import axios from 'axios';
import {Table, Tag, Typography, Card, Input, Space, Button, Modal, Form, message } from 'antd';


const { Title } = Typography;
const { Search } = Input;
function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  // 定義表格的欄位 (Columns)
  const columns = [
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '月薪',
      dataIndex: 'monthlySalary',
      key: 'monthlySalary',
      render: (salary) => `${salary.toLocaleString()} 元`, // 加上千分位與單位
    },
    {
      title: '年薪',
      dataIndex: 'yearlySalary',
      key: 'yearlySalary',
      render: (salary) => `${salary.toLocaleString()} 元`, // 加上千分位與單位
    },
    {
      title: '標籤',
      dataIndex: 'tag',
      key: 'tag',
      render: (tag) => (
        <Tag color={tag === '核心支柱' ? 'black' : 'red'}>
          {tag}
        </Tag>
      ),
    },
  ];

  const fetchEmployees = async (name ="") => 
    {
    setLoading(true);
      const url = name
        ?`https://localhost:7056/api/Employee/search?name=${name}` 
        : `https://localhost:7056/api/Employee`;

        console.log("正在請求網址:", url);
        try 
        {
        const res = await axios.get(url);
        console.log("後端回傳資料:", res.data); // 👈 檢查後端有沒有吐資料回來
        setEmployees(res.data);
        } 
        catch (err) 
        {
        console.error("API 連線失敗，詳細原因：", err.response || err);
        setEmployees([]);
        } 
        finally
        {
          setLoading(false);
        }
    };
  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleAdd = async (values)=>{
    try{
      await axios.post('https://localhost:7056/api/Employee',values);
      message.success('新增成功');
      setIsModalOpen(false);
      form.resetFields();
      fetchEmployees();
    }
    catch(err){
      message.error('失敗,檢查連線');
    }

    };

  return (
    <div style={{ padding: '40px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <Card>
        <Space orientation="vertical" style={{ width: '100%' }} size="large">
          <Title level={2}>HR 員工搜尋系統</Title>
          <Button type="primary" onClick={() => setIsModalOpen(true)}>
          + 新增員工
          </Button>
          <Search
            placeholder="請輸入員工姓名..."
            allowClear
            enterButton="搜尋"
            size="large"
            onSearch={(value) => fetchEmployees(value)} // 當按下搜尋或 Enter 時觸發
          />
        <Table 
          dataSource={employees} 
          columns={columns} 
          rowKey="id" 
          loading={loading}
        />
        </Space>
      </Card>
      <Modal 
      title="新增員工資料" 
      open={isModalOpen} 
      onOk={() => form.submit()} // 按下確定時提交表單
      onCancel={() => setIsModalOpen(false)}
      okText="確認"
      cancelText="取消"
    >
      <Form form={form} layout="vertical" onFinish={handleAdd}>
        <Form.Item name="name" label="姓名" rules={[{ required: true, message: '請輸入姓名' }]}>
          <Input placeholder="例如：張小明" />
        </Form.Item>
        <Form.Item name="monthlySalary" label="月薪" rules={[{ required: true, message: '請輸入月薪' }]}>
          <Input type="number" placeholder="例如：4500" />
        </Form.Item>
      </Form>
    </Modal>
    </div>
  );
};

export default App;