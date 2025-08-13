import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Todo from '../src/components/Todo'
import axios from 'axios'

vi.mock('axios')
describe('<Todo />', () => {
  let container
  const todo = {
    id: '1',
    text: 'Test Todo',
    done: false
  }
  test('renders the todo text', () => {
    container = render(
      <Todo todo={todo} />
    ).container
    const todoText = screen.getByText('Test Todo')
    expect(todoText).toBeInTheDocument()
  })
  test('renders the delete button', () => {
    container = render(
      <Todo todo={todo} />
    ).container
    const deleteButton = screen.getByTestId('delete-1')
    expect(deleteButton).toBeInTheDocument()
  })
  test('renders the set as done button', () => {
    container = render(
      <Todo todo={todo} />
    ).container
    const doneButton = screen.getByTestId('complete-1')
    expect(doneButton).toBeInTheDocument()
  })
  test('calls deleteTodo when delete button is clicked', async () => {
    const mockHandler = vi.fn()
    container = render(
      <Todo todo={todo} deleteTodo={mockHandler} />
    ).container
    const deleteButton = screen.getByTestId('delete-1')
    const user = userEvent.setup()
    await user.click(deleteButton)
    expect(mockHandler.mock.calls).toHaveLength(1)
  })
  test('calls completeTodo when set as done button is clicked', async () => {
    const mockHandler = vi.fn()
    container = render(
      <Todo todo={todo} completeTodo={mockHandler} />
    ).container
    const doneButton = screen.getByTestId('complete-1')
    const user = userEvent.setup()
    await user.click(doneButton)
    expect(mockHandler.mock.calls).toHaveLength(1)
  })
  test('renders the todo as done', () => {
    const doneTodo = {
      id: '2',
      text: 'Completed Todo',
      done: true
    }
    render(<Todo todo={doneTodo} />)
    const doneText = screen.getByText('This todo is done')
    expect(doneText).toBeInTheDocument()
  })
})