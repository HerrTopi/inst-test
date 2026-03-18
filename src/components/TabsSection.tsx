import { useState } from 'react';
import {
  Tabs,
  DateInput,
  Menu,
  Table,
  View,
  Text,
  Button,
} from '@instructure/ui/v11_7';

export default function TabsSection() {
  const [singleSelection, setSingleSelection] = useState(['itemOne'])

  const handleSingleSelect = (e, newSelected) => {
    setSingleSelection(newSelected)
  }
  const [selectedTab, setSelectedTab] = useState<string>('date');
  const [selectedDate, setSelectedDate] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <View as="div" padding="medium" background="primary" shadow="resting" margin="large 0 0 0">
      <Tabs
        onRequestTabChange={(_event, { index }) => {
          const tabIds = ['date', 'menu', 'table'];
          setSelectedTab(tabIds[index]);
        }}
      >
        <Tabs.Panel
          id="datePanel"
          renderTitle="Date Picker"
          isSelected={selectedTab === 'date'}
        >
          <View as="div" padding="medium">
            <DateInput
              renderLabel="Select a Date"
              value={selectedDate}
              onChange={(_event, data) => setSelectedDate(data.value || '')}
              placeholder="MM/DD/YYYY"
            />
            {selectedDate && (
              <View as="div" margin="small 0 0 0">
                <Text>Selected date: {selectedDate}</Text>
              </View>
            )}
          </View>
        </Tabs.Panel>

        <Tabs.Panel
          id="menuPanel"
          renderTitle="Menu"
          isSelected={selectedTab === 'menu'}
        >
          <View as="div" padding="medium">
            <Menu
              trigger={
                <Button onClick={() => setMenuOpen(!menuOpen)}>
                  Open Menu
                </Button>
              }
              show={menuOpen}
              onToggle={(show) => setMenuOpen(show)}
            >
              <Menu.Item value="home">Home</Menu.Item>
              <Menu.Item value="dashboard">Dashboard</Menu.Item>
              <Menu.Item value="settings">Settings</Menu.Item>
              <Menu.Group label="Select One" 
                selected={singleSelection}
                onSelect={handleSingleSelect}>
                <Menu.Item value="itemOne">Item 1</Menu.Item>
                <Menu.Item value="itemTwo">Item 2</Menu.Item>
              </Menu.Group>
              <Menu.Separator />
              <Menu.Separator />
              <Menu.Item value="help">Help</Menu.Item>
              <Menu.Item value="about">About</Menu.Item>
            </Menu>
          </View>
        </Tabs.Panel>

        <Tabs.Panel
          id="tablePanel"
          renderTitle="Data Table"
          isSelected={selectedTab === 'table'}
        >
          <View as="div" padding="medium">
            <Table caption="Sample Data Table">
              <Table.Head>
                <Table.Row>
                  <Table.ColHeader id="name">Name</Table.ColHeader>
                  <Table.ColHeader id="email">Email</Table.ColHeader>
                  <Table.ColHeader id="role">Role</Table.ColHeader>
                  <Table.ColHeader id="status">Status</Table.ColHeader>
                </Table.Row>
              </Table.Head>
              <Table.Body>
                <Table.Row>
                  <Table.Cell>John Smith</Table.Cell>
                  <Table.Cell>john.smith@example.com</Table.Cell>
                  <Table.Cell>Administrator</Table.Cell>
                  <Table.Cell>Active</Table.Cell>
                </Table.Row>
                <Table.Row>
                  <Table.Cell>Sarah Johnson</Table.Cell>
                  <Table.Cell>sarah.j@example.com</Table.Cell>
                  <Table.Cell>Developer</Table.Cell>
                  <Table.Cell>Active</Table.Cell>
                </Table.Row>
                <Table.Row>
                  <Table.Cell>Mike Davis</Table.Cell>
                  <Table.Cell>mike.davis@example.com</Table.Cell>
                  <Table.Cell>Designer</Table.Cell>
                  <Table.Cell>Away</Table.Cell>
                </Table.Row>
                <Table.Row>
                  <Table.Cell>Emily Brown</Table.Cell>
                  <Table.Cell>emily.b@example.com</Table.Cell>
                  <Table.Cell>Manager</Table.Cell>
                  <Table.Cell>Active</Table.Cell>
                </Table.Row>
                <Table.Row>
                  <Table.Cell>Alex Wilson</Table.Cell>
                  <Table.Cell>alex.wilson@example.com</Table.Cell>
                  <Table.Cell>Developer</Table.Cell>
                  <Table.Cell>Offline</Table.Cell>
                </Table.Row>
              </Table.Body>
            </Table>
          </View>
        </Tabs.Panel>
      </Tabs>
    </View>
  );
}
