import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import {
  Avatar,
  Badge,
  BodyText,
  Button,
  Card,
  CardTitle,
  Caption,
  EmptyState,
  PageHeading,
  SearchInput,
  SelectInput,
  Spinner,
  Subheading,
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
        <TextInput label="Password" type="password" showPasswordToggle disabled />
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
    expect(screen.getByRole('button', { name: 'Show password' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Saving' })).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('heading', { name: 'Pipeline summary' })).toBeInTheDocument()
    expect(screen.getByText('Active')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Jordan Lee' })).toHaveTextContent('JL')
    expect(screen.getByRole('status', { name: 'Loading applications' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'No interviews yet' })).toBeInTheDocument()

  })

  it('provides semantic, responsive typography variants', () => {
    render(
      <>
        <PageHeading>Recruitment overview</PageHeading>
        <Subheading as="h2">Open roles</Subheading>
        <BodyText muted>Review your team&apos;s progress.</BodyText>
        <Caption as="p">Updated just now</Caption>
      </>,
    )

    expect(screen.getByRole('heading', { name: 'Recruitment overview', level: 1 }))
      .toHaveClass('type-page-heading', 'max-[480px]:text-2xl')
    expect(screen.getByRole('heading', { name: 'Open roles', level: 2 }))
      .toHaveClass('type-subheading')
    expect(screen.getByText("Review your team's progress.")).toHaveClass('type-body-muted')
    expect(screen.getByText('Updated just now')).toHaveClass('type-caption')
  })
})
