import { useState } from 'react';
import {
  Heading,
  TextInput,
  Checkbox,
  Button,
  Flex,
  InstUISettingsProvider,
  View,
  Text,
  List,
  ScreenReaderContent,
} from '@instructure/ui/v11_7';
import { dark } from '@instructure/ui-themes';
import TabsSection from './components/TabsSection';

type FilterType = 'all' | 'active' | 'completed';
type Todo = { id: string; completed: boolean; text: string };

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 'a', text: 'sample TODO', completed: false },
  ]);
  const [newTodoText, setNewTodoText] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;
    const newTodo: Todo = {
      text: newTodoText.trim(),
      completed: false,
      id: Math.random().toString(),
    };
    setTodos([newTodo, ...todos]);
    setNewTodoText('');
  };

  const toggleTodo = (id: string, completed: boolean) => {
    try {
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, completed: !completed } : todo
        )
      );
    } catch (error) {
      console.error('Error toggling todo:', error);
    }
  };

  const deleteTodo = (id: string) => {
    try {
      setTodos(todos.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const startEditing = (todo: any) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id: string) => {
    if (!editText.trim()) {
      deleteTodo(id);
      setEditingId(null);
      return;
    }

    try {
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, text: editText.trim() } : todo
        )
      );
      setEditingId(null);
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const clearCompleted = () => {
    try {
      setTodos(todos.filter((todo) => !todo.completed));
    } catch (error) {
      console.error('Error clearing completed:', error);
    }
  };

  const toggleAll = () => {
    const allCompleted = todos.every((t) => t.completed);

    try {
      setTodos(todos.map((todo) => ({ ...todo, completed: !allCompleted })));
    } catch (error) {
      console.error('Error toggling all:', error);
    }
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <InstUISettingsProvider theme={dark}>
      <View
        as="div"
        padding="large"
        width="100%"
        margin="0 auto"
        background="primary"
      >
        <View as="div" padding="medium" background="primary" shadow="resting">
          <Heading level="h1" margin="0 0 medium 0">
            Todos
          </Heading>

          <form onSubmit={addTodo}>
            <Flex gap="small" alignItems="end">
              {todos.length > 0 && (
                <Flex.Item shouldShrink>
                  <Checkbox
                    label={
                      <ScreenReaderContent>
                        Toggle all todos
                      </ScreenReaderContent>
                    }
                    checked={todos.every((t) => t.completed)}
                    onChange={toggleAll}
                  />
                </Flex.Item>
              )}
              <Flex.Item shouldGrow>
                <TextInput
                  renderLabel={
                    <ScreenReaderContent>New todo</ScreenReaderContent>
                  }
                  placeholder="What needs to be done?"
                  value={newTodoText}
                  onChange={(e) => setNewTodoText(e.target.value)}
                  size="large"
                />
              </Flex.Item>
            </Flex>
          </form>

          {todos.length > 0 && (
            <View as="div" margin="medium 0 0 0">
              <List isUnstyled delimiter="solid">
                {filteredTodos.map((todo) => (
                  <List.Item key={todo.id} padding="small 0">
                    {editingId === todo.id ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          saveEdit(todo.id);
                        }}
                      >
                        <TextInput
                          renderLabel={
                            <ScreenReaderContent>Edit todo</ScreenReaderContent>
                          }
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          onBlur={() => saveEdit(todo.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Escape') cancelEdit();
                          }}
                          autoFocus
                        />
                      </form>
                    ) : (
                      <Flex gap="small" alignItems="center">
                        <Flex.Item shouldShrink>
                          <Checkbox
                            label={
                              <ScreenReaderContent>
                                Complete todo
                              </ScreenReaderContent>
                            }
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo.id, todo.completed)}
                          />
                        </Flex.Item>
                        <Flex.Item
                          shouldGrow
                          onClick={() => startEditing(todo)}
                          style={{ cursor: 'pointer' }}
                        >
                          <Text
                            weight={todo.completed ? 'light' : 'normal'}
                            color={todo.completed ? 'secondary' : 'primary'}
                            style={{
                              textDecoration: todo.completed
                                ? 'line-through'
                                : 'none',
                            }}
                          >
                            {todo.text}
                          </Text>
                        </Flex.Item>
                        <Flex.Item shouldShrink>
                          <Button
                            onClick={() => deleteTodo(todo.id)}
                            size="small"
                          >
                            ✕
                          </Button>
                        </Flex.Item>
                      </Flex>
                    )}
                  </List.Item>
                ))}
              </List>

              <View as="div" margin="medium 0 0 0" padding="small 0">
                <Flex justifyItems="space-between" alignItems="center">
                  <Flex.Item>
                    <Text size="small">
                      {activeCount} {activeCount === 1 ? 'item' : 'items'} left
                    </Text>
                  </Flex.Item>
                  <Flex.Item>
                    <Flex gap="x-small">
                      <Flex.Item>
                        <Button
                          size="small"
                          color={filter === 'all' ? 'primary' : 'secondary'}
                          style={{ cursor: 'pointer' }}
                          onClick={() => setFilter('all')}
                        >
                          All
                        </Button>
                      </Flex.Item>
                      <Flex.Item>
                        <Button
                          size="small"
                          color={filter === 'active' ? 'primary' : 'secondary'}
                          style={{ cursor: 'pointer' }}
                          onClick={() => setFilter('active')}
                        >
                          Active
                        </Button>
                      </Flex.Item>
                      <Flex.Item>
                        <Button
                          size="small"
                          color={
                            filter === 'completed' ? 'primary' : 'secondary'
                          }
                          style={{ cursor: 'pointer' }}
                          onClick={() => setFilter('completed')}
                        >
                          Completed
                        </Button>
                      </Flex.Item>
                    </Flex>
                  </Flex.Item>
                  <Flex.Item>
                    {completedCount > 0 && (
                      <Button
                        size="small"
                        style={{ cursor: 'pointer' }}
                        onClick={clearCompleted}
                      >
                        Clear completed
                      </Button>
                    )}
                  </Flex.Item>
                </Flex>
              </View>
            </View>
          )}
        </View>

        <View as="div" margin="medium 0 0 0" textAlign="center">
          <Text size="small">Double-click to edit a todo</Text>
        </View>

        <TabsSection />
      </View>
    </InstUISettingsProvider>
  );
}
