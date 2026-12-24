import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardTitle,
  EmptyState,
  SearchInput,
  SelectInput,
  Spinner,
  Textarea,
  TextInput,
} from '../components/ui/index.js'

describe('HireTrack design system', () => {
  it('exposes labeled controls and associates validation messages', () => {
    render(
      <>
        <TextInput
          label="Email address"
          required
          error="Enter a valid email address"
        />
        <SearchInput label="Search candidates" placeholder="Search..." />
        <SelectInput label="Role">
          <option value="recruiter">Recruiter</option>
        </SelectInput>
        <Textarea label="Notes" helperText="Optional details for the hiring team." />
      </>,
    )

    expect(screen.getByRole('textbox', { name: /email address/i })).toHaveAttribute(
      'aria-invalid',
      'true',
    )
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email address')
    expect(screen.getByRole('searchbox', { name: 'Search candidates' })).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: 'Role' })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Notes' })).toHaveAccessibleDescription(
      'Optional details for the hiring team.',
    )
  })

  it('supports button variants, disabled/loading states, and accessible status visuals', () => {
    render(
      <>
        <Button variant="danger" disabled>
          Delete
        </Button>
        <Button loading>Saving</Button>
        <Card>
          <CardTitle>Pipeline summary</CardTitle>
        </Card>
        <Badge variant="success">Active</Badge>
        <Avatar name="Jordan Lee" />
        <Spinner label="Loading applications" />
        <EmptyState
          title="No interviews yet"
          description="Scheduled interviews will appear here."
          action={<Button variant="outline">Schedule interview</Button>}
        />
      </>,
    )

    expect(screen.getByRole('button', { name: 'Delete' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Saving' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Saving' })).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('heading', { name: 'Pipeline summary' })).toBeInTheDocument()
    expect(screen.getByText('Active')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Jordan Lee' })).toHaveTextContent('JL')
    expect(screen.getByRole('status', { name: 'Loading applications' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'No interviews yet' })).toBeInTheDocument()

  })
})
