import React from 'react'
import { render, fireEvent } from '@testing-library/react'
import Exercise from './components/Exercise/Exercise'

test.each([
  ['+', 10], ['-', 6], ['*', 16], ['/', 4],
])('grades 8 %s 2 once and locks the answer', (action, answer) => {
  const onCorrect = jest.fn()
  const onError = jest.fn()
  const { container, getByText } = render(
    <Exercise exercise={{ leftOperand: 8, rightOperand: 2, action }}
      onCorrect={onCorrect} onError={onError} />,
  )
  const input = container.querySelector('input')
  fireEvent.change(input, { target: { value: String(answer) } })
  const button = getByText('Answer')
  fireEvent.click(button)
  expect(getByText('Correct')).toBeTruthy()
  expect(button.disabled).toBe(true)
  expect(input.disabled).toBe(true)
  button.click()
  expect(onCorrect).toHaveBeenCalledTimes(1)
  expect(onError).not.toHaveBeenCalled()
})

test('reports an incorrect result without awarding credit', () => {
  const onCorrect = jest.fn()
  const onError = jest.fn()
  const { container, getByText } = render(
    <Exercise exercise={{ leftOperand: 3, rightOperand: 2, action: '-' }}
      onCorrect={onCorrect} onError={onError} />,
  )
  fireEvent.change(container.querySelector('input'), { target: { value: '5' } })
  fireEvent.click(getByText('Answer'))
  expect(getByText('Incorrect')).toBeTruthy()
  expect(onError).toHaveBeenCalledTimes(1)
  expect(onCorrect).not.toHaveBeenCalled()
})
