import React, { useState, useMemo } from 'react'
import 'antd/dist/reset.css'
import './App.css'
import {
  Layout,
  Menu,
  Button,
  theme,
  Card,
  Row,
  Col,
  Statistic,
  Progress,
  Table,
  Avatar,
  Tag,
  Space,
  List,
  Form,
  Input,
  Select,
  Switch,
  Empty,
} from 'antd'
import { UserOutlined, SettingOutlined, DashboardOutlined, BellOutlined } from '@ant-design/icons'
import { users as mockUsers, stats as mockStats, activities as mockActivities } from './data/mockData'

const { Header, Sider, Content } = Layout

const DashboardView = ({ stats, activities }) => {
  const statVariants = [
    'stat-blue',
    'stat-purple',
    'stat-green',
    'stat-orange',
  ]

  return (
    <div>
      <Row gutter={16} className="stat-grid">
        {[
          { title: 'Total Users', value: stats.totalUsers },
          { title: 'Active', value: stats.active },
          { title: 'New Signups', value: stats.newSignups },
          { title: 'Revenue', value: `$${stats.revenue}` },
        ].map((s, i) => (
          <Col xs={24} sm={12} md={6} key={s.title}>
            <Card className={`stat-card ${statVariants[i % statVariants.length]}`} bordered={false}>
              <div className="stat-top">
                <div className="stat-title">{s.title}</div>
                <div className="stat-value">{s.value}</div>
              </div>
              <div className="stat-sparkline" aria-hidden>
                {/* tiny sparkline using SVG */}
                <svg viewBox="0 0 100 20" preserveAspectRatio="none">
                  <polyline fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2" points="0,14 20,8 40,12 60,6 80,10 100,4" />
                </svg>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={16} style={{ marginTop: 18 }}>
        <Col xs={24} lg={16}>
          <Card title="User Growth (last 30 days)" className="chart-card">
            <Progress percent={75} status="active" />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Top Contributors" className="top-list-card">
            <List
              dataSource={activities.slice(0, 5)}
              renderItem={(item, idx) => (
                <List.Item className="top-list-item">
                  <List.Item.Meta
                    avatar={<Avatar style={{ backgroundColor: '#7265e6' }}>{item.title.charAt(0)}</Avatar>}
                    title={item.title}
                    description={item.time}
                  />
                  <div className="score">{100 - idx * 10}</div>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

const UsersView = ({ users }) => {
  const columns = useMemo(
    () => [
      {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
        render: (text, record) => (
          <Space>
            <Avatar src={record.avatar} icon={!record.avatar && <UserOutlined />} />
            <div>
              <div>{text}</div>
              <div style={{ fontSize: 12, color: '#888' }}>{record.email}</div>
            </div>
          </Space>
        ),
      },
      { title: 'Role', dataIndex: 'role', key: 'role' },
      {
        title: 'Status',
        dataIndex: 'status',
        key: 'status',
        render: (s) => (s === 'Active' ? <Tag color="green">Active</Tag> : <Tag>Inactive</Tag>),
      },
    ],
    []
  )

  return <Table rowKey="id" columns={columns} dataSource={users} pagination={{ pageSize: 6 }} />
}

const SettingsView = () => {
  const [form] = Form.useForm()
  return (
    <Card title="Settings">
      <Form layout="vertical" form={form} initialValues={{ allowSignups: true, defaultRole: 'user' }}>
        <Form.Item name="siteName" label="Site name">
          <Input />
        </Form.Item>
        <Form.Item name="defaultRole" label="Default role">
          <Select>
            <Select.Option value="user">User</Select.Option>
            <Select.Option value="admin">Admin</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name="allowSignups" label="Allow new signups" valuePropName="checked">
          <Switch />
        </Form.Item>
        <Form.Item>
          <Button type="primary">Save</Button>
        </Form.Item>
      </Form>
    </Card>
  )
}

const App = () => {
  const { token } = theme.useToken()
  const [selected, setSelected] = useState('1')
  const [avatarSrc, setAvatarSrc] = useState('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2ai-89_XHWjGhpQoIjFMnx-yfteA9UwYxMg&s')

  const content = useMemo(() => {
    if (selected === '1') return <DashboardView stats={mockStats} activities={mockActivities} />
    if (selected === '2') return <UsersView users={mockUsers} />
    if (selected === '3') return <SettingsView />
    return null
  }, [selected])

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider breakpoint="lg" collapsedWidth="0">
        <div style={{ height: 68, margin: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="sider-logo">
            <Avatar
              src={avatarSrc}
              size={48}
              shape="circle"
              onError={() => {
                // if file missing or failed to load, clear src to show fallback icon
                setAvatarSrc(null)
                return false
              }}
            >
              {null}
            </Avatar>
          </div>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selected]}
          onClick={(e) => setSelected(e.key)}
          items={[
            { key: '1', icon: <DashboardOutlined />, label: 'Dashboard' },
            { key: '2', icon: <UserOutlined />, label: 'Users' },
            { key: '3', icon: <SettingOutlined />, label: 'Settings' },
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: '0 16px', background: token.colorBgContainer, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 18, fontWeight: 600 }}>Admin Dashboard</div>
          <div>
            <Button style={{ marginRight: 8 }}>Help</Button>
            <Button type="primary">Sign out</Button>
          </div>
        </Header>
        <Content style={{ margin: '24px 16px 0' }}>
          <Card bordered={false} style={{ minHeight: 360 }}>
            {content}
          </Card>
        </Content>
      </Layout>
    </Layout>
  )
}

export default App
