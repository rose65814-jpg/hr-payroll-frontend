import { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Tag, Typography, Card } from 'antd'; // 引入 AntD 元件

const { Title } = Typography;

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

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
        <Tag color={tag === '核心支柱' ? 'green' : 'red'}>
          {tag}
        </Tag>
      ),
    },
  ];

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const res = await axios.get('https://localhost:7255/api/Employee');
      setEmployees(res.data);
    } catch (err) {
      console.error("連線失敗：", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div style={{ padding: '40px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <Card>
        <Title level={2}>HR 薪資管理系統</Title>
        <Table 
          dataSource={employees} 
          columns={columns} 
          rowKey="id" 
          loading={loading}
        />
      </Card>
    </div>
  );
}

export default App;