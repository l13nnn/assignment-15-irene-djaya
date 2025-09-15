"use client";

import React from 'react';
import { Layout, Menu } from 'antd';

const { Header, Sider, Content, Footer } = Layout;

export default function Pages() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ color: 'white', fontSize: '20px' }}>
        Ant Design Layout
      </Header>

      <Layout>
        <Sider>
          <Menu theme="dark" mode="inline" defaultSelectedKeys={['1']}>
            <Menu.Item key="1">
              Home
            </Menu.Item>
            <Menu.Item key="2">
              About
            </Menu.Item>
            <Menu.Item key="3">
              Contact
            </Menu.Item>
          </Menu>
        </Sider>

        <Layout style={{ padding: '24px' }}>
          <Content style={{ background: 'white', padding: 24 }}>
            <h1>Welcome to the Homepage</h1>
          </Content>

          <Footer style={{ textAlign: 'center' }}>
            ©2025 Created by Irene Djaya
          </Footer>
        </Layout>
      </Layout>
    </Layout>
  );
};