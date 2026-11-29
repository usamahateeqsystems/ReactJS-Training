import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import LoginPage from '../pages/LoginPage.jsx'
import { AUTH_DISABLED, LOCAL_AUTH_SESSION_KEY } from '../api/client.js'

const msalState = vi.hoisted(() => ({
  instance: {
    loginRedirect: vi.fn(),
  },
  accounts: [],
}))

vi.mock('@azure/msal-react', () => ({
  useMsal: () => ({
    instance: msalState.instance,
    accounts: msalState.accounts,
  }),
}))

describe('LoginPage', () => {
  beforeEach(() => {
    msalState.accounts = []
    msalState.instance.loginRedirect.mockReset()
    sessionStorage.clear()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    sessionStorage.clear()
  })

  it('starts Microsoft redirect login or loads local RFO Lead access', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ role: 'RFOLead' }),
    })
    vi.stubGlobal('fetch', fetchMock)
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>,
    )

    const buttonName = AUTH_DISABLED ? 'Continue as RFO Lead' : 'Sign in with Microsoft'
    await user.click(screen.getByRole('button', { name: buttonName }))

    if (AUTH_DISABLED) {
      expect(fetchMock).toHaveBeenCalledOnce()
      expect(fetchMock.mock.calls[0][1].headers.get('Authorization')).toBeNull()
      expect(sessionStorage.getItem(LOCAL_AUTH_SESSION_KEY)).toBe('true')
    } else {
      expect(msalState.instance.loginRedirect).toHaveBeenCalledOnce()
      expect(fetchMock).not.toHaveBeenCalled()
    }
  })

  it('renders the ADIB login experience', () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByText('Sukkuk Personal Finance Dashboard')).toBeInTheDocument()
  })
})
