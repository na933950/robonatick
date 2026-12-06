import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('RoboNatick site', () => {
  it('introduces all three teams, links the newsletter signup, and offers mobile navigation', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute(
      'href',
      '#main-content',
    )
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Footer navigation' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Build what moves you.' })).toBeInTheDocument()
    expect(
      Array.from(document.querySelectorAll('.team-row h3'), (heading) => heading.textContent),
    ).toEqual(['Lightning Hawks', 'Cyber Hawks', 'RedHawks'])
    expect(
      screen.queryByAltText('RoboNatick with team numbers 3737, 5436, and 6032'),
    ).toBeNull()
    expect(
      screen.getByRole('img', { name: 'RoboNatick teams 3737, 5436, and 6032' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Ray Salemi')).toBeInTheDocument()
    expect(screen.getByText('Paul Baim')).toBeInTheDocument()
    expect(screen.getByText('Gopa Mukherjee')).toBeInTheDocument()
    expect(screen.getByText('Clark Clements')).toBeInTheDocument()
    expect(screen.getByText('RoboStorm 11.2')).toBeInTheDocument()
    expect(screen.getByText('Shamrock Showdown')).toBeInTheDocument()
    expect(screen.getByText('Cognex')).toBeInTheDocument()
    expect(screen.getByText('SendCutSend')).toBeInTheDocument()
    const supporterLinks = [
      ['Cognex', 'https://www.cognex.com/'],
      ['MathWorks', 'https://www.mathworks.com/'],
      ['Natick Educational Foundation', 'https://www.natickeducationfoundation.org/'],
      ['Gene Haas Foundation', 'https://www.ghaasfoundation.org/'],
      ['SendCutSend', 'https://sendcutsend.com/'],
      ['OSH Cut', 'https://oshcut.com/'],
    ] as const
    for (const [name, url] of supporterLinks) {
      expect(screen.getByRole('link', { name: new RegExp(name) })).toHaveAttribute('href', url)
      expect(screen.getByRole('link', { name: new RegExp(name) })).toHaveAttribute(
        'target',
        '_blank',
      )
    }
    expect(document.querySelector('.hero-robot-scene')).toHaveAttribute('aria-hidden', 'true')
    expect(document.querySelector('.hero-robot-scene')).not.toContainElement(
      screen.getByRole('button', { name: 'Pause robot animation' }),
    )
    expect(document.querySelectorAll('.hero-robot animate').length).toBe(0)
    expect(document.querySelectorAll('.hero-robot .robot-wheel').length).toBe(2)
    expect(document.querySelectorAll('.hero-robot .robot-status').length).toBe(2)
    expect(
      screen
        .getAllByRole('img', {
          name: 'A RoboNatick robot demonstration at Natick Days',
        })
        .every((image) =>
          image.getAttribute('src')?.includes('natick-days-robot-demonstration.jpg'),
        ),
    ).toBe(true)
    expect(screen.getByRole('link', { name: /sign up for the newsletter/i })).toHaveAttribute(
      'href',
      'https://forms.gle/cRVqiHK3hPo1Tb1LA',
    )

    const toggle = screen.getByRole('button', { name: 'Open navigation menu' })
    fireEvent.click(toggle)
    const primaryNavigation = screen.getByRole('navigation', { name: 'Primary navigation' })
    expect(within(primaryNavigation).getByRole('link', { name: 'Teams' })).toHaveAttribute(
      'href',
      '#teams',
    )
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    const header = document.querySelector('.site-header')
    expect(header).not.toHaveClass('site-header-scrolled')
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 80 })
    fireEvent.scroll(window)
    expect(header).toHaveClass('site-header-scrolled')
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 })
    fireEvent.scroll(window)
    expect(header).not.toHaveClass('site-header-scrolled')
  })
})
