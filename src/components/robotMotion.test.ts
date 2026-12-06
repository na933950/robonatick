import { createElement } from 'react'
import { act, cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Robot } from './HeroRobot'
import {
  DEFAULT_ROBOT_MOTION_SETTINGS,
  chooseRobotTarget,
  chooseHeadTargetPosition,
  getHeadMovePlan,
  getRobotMoveDurationMs,
  getResponsiveRobotSpeedRange,
  getStopPauseDurationMs,
  MAX_ARM_ROTATION_DEGREES,
  MIN_ARM_ROTATION_DEGREES,
  isArmPoseSafe,
} from './robotMotion'

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe('robot motion planning', () => {
  it('uses bounded speed tiers for narrow, medium, and wide scenes', () => {
    expect(getResponsiveRobotSpeedRange(375)).toEqual({
      minSpeedPxPerSecond: 65,
      maxSpeedPxPerSecond: 105,
    })
    expect(getResponsiveRobotSpeedRange(640)).toEqual({
      minSpeedPxPerSecond: 95,
      maxSpeedPxPerSecond: 155,
    })
    expect(getResponsiveRobotSpeedRange(1024)).toEqual({
      minSpeedPxPerSecond: 140,
      maxSpeedPxPerSecond: 210,
    })
  })

  it('chooses targets within the track and far enough from its current point', () => {
    const cases = [
      { current: 0, max: 692 },
      { current: 346, max: 692 },
      { current: 692, max: 692 },
    ]

    for (const { current, max } of cases) {
      const target = chooseRobotTarget(current, max, DEFAULT_ROBOT_MOTION_SETTINGS, () => 0.5)
      const minimumDistance = Math.min(150, max * 0.3)
      expect(target).toBeGreaterThanOrEqual(0)
      expect(target).toBeLessThanOrEqual(max)
      expect(Math.abs(target - current)).toBeGreaterThanOrEqual(minimumDistance)
    }
  })

  it('caps speed by extending the duration of a move', () => {
    const distance = 500
    const slowDuration = getRobotMoveDurationMs(
      distance,
      DEFAULT_ROBOT_MOTION_SETTINGS,
      () => 0,
    )
    const fastDuration = getRobotMoveDurationMs(
      distance,
      DEFAULT_ROBOT_MOTION_SETTINGS,
      () => 1,
    )

    expect(slowDuration).toBeGreaterThan(fastDuration)
    expect(fastDuration).toBe(
      (distance / DEFAULT_ROBOT_MOTION_SETTINGS.maxSpeedPxPerSecond) *
        DEFAULT_ROBOT_MOTION_SETTINGS.easingDurationFactor *
        1000,
    )
    expect(slowDuration).toBe(
      (distance / DEFAULT_ROBOT_MOTION_SETTINGS.minSpeedPxPerSecond) *
        DEFAULT_ROBOT_MOTION_SETTINGS.easingDurationFactor *
        1000,
    )
    expect(DEFAULT_ROBOT_MOTION_SETTINGS.moveEasing).toBe('cubic-bezier(0.3, 0, 0.7, 1)')
  })

  it('keeps randomized stop pauses within the configured range', () => {
    expect(getStopPauseDurationMs(DEFAULT_ROBOT_MOTION_SETTINGS, () => 0)).toBe(
      DEFAULT_ROBOT_MOTION_SETTINGS.stopPauseMinMs,
    )
    expect(getStopPauseDurationMs(DEFAULT_ROBOT_MOTION_SETTINGS, () => 0.999999)).toBe(
      DEFAULT_ROBOT_MOTION_SETTINGS.stopPauseMaxMs,
    )
  })

  it('chooses a head target at least 30% of its range away, without leaving bounds', () => {
    const range = 100
    const positions = [0, 25, 50, 75, 100]

    for (const current of positions) {
      const target = chooseHeadTargetPosition(current, range, () => 0)
      expect(target).not.toBeNull()
      expect(target).toBeGreaterThanOrEqual(0)
      expect(target).toBeLessThanOrEqual(range)
      expect(Math.abs(target! - current)).toBeGreaterThanOrEqual(range * 0.3)
    }

    expect(chooseHeadTargetPosition(0, 0)).toBeNull()
  })

  it('only plans head movement at the configured chance and schedules it to finish in the stop', () => {
    const settings = {
      ...DEFAULT_ROBOT_MOTION_SETTINGS,
      stopAnimationDurationMs: 1800,
      headLiftHeight: 8,
      headMoveProbability: 0.5,
    }
    expect(getHeadMovePlan(0, settings, () => 0.5)).toBeNull()

    const randomValues = [0, 0, 0]
    const plan = getHeadMovePlan(0, settings, () => randomValues.shift() ?? 0)
    expect(plan).not.toBeNull()
    if (!plan) throw new Error('Expected a head movement plan')
    expect(plan.targetPosition).toBeGreaterThanOrEqual(settings.headLiftHeight * 0.3)
    expect(plan.targetPosition).toBeLessThanOrEqual(settings.headLiftHeight)
    expect(plan.durationMs).toBeGreaterThan(0)
    expect(plan.durationMs + settings.headMoveEndBufferMs).toBeLessThanOrEqual(
      settings.stopAnimationDurationMs,
    )
  })

  it('keeps every arm pose through the stop arc clear of the chassis and floor', () => {
    for (let angle = MIN_ARM_ROTATION_DEGREES; angle <= MAX_ARM_ROTATION_DEGREES; angle += 1) {
      expect(isArmPoseSafe(angle), `arm angle ${angle}deg`).toBe(true)
    }

    expect(isArmPoseSafe(100)).toBe(false)
  })
})

describe('HeroRobot stop sequencing', () => {
  it('exposes an operable pause control for the decorative motion', () => {
    vi.useFakeTimers()
    const { container, getByRole } = render(createElement(Robot))
    const stage = container.querySelector<HTMLElement>('.hero-robot-stage')
    expect(stage).not.toBeNull()
    if (!stage) throw new Error('Hero robot stage was not rendered')
    const pauseButton = getByRole('button', { name: 'Pause robot animation' })

    act(() => pauseButton.click())
    expect(stage).toHaveAttribute('data-paused', 'true')
    expect(pauseButton).toHaveAttribute('aria-pressed', 'true')
    expect(pauseButton).toHaveAccessibleName('Resume robot animation')

    act(() => getByRole('button', { name: 'Resume robot animation' }).click())
    expect(stage).toHaveAttribute('data-paused', 'false')
    expect(getByRole('button', { name: 'Pause robot animation' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  })

  it('finishes the stop motion and pause before beginning the next move', () => {
    vi.useFakeTimers()
    const randomValues = [0, 0, 0, 0, 0, 0, 0]
    vi.spyOn(Math, 'random').mockImplementation(() => randomValues.shift() ?? 0)
    const customSettings = {
      stopAnimationDurationMs: 1800,
      headLiftHeight: 8,
      initialDelayMs: 1200,
      motionEndBufferMs: 50,
    }
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(800)
    const { container } = render(createElement(Robot, { settings: customSettings }))
    const scene = container.querySelector<HTMLElement>('.hero-robot-scene')
    expect(scene).not.toBeNull()
    if (!scene) throw new Error('Hero robot scene was not rendered')
    expect(scene.querySelector('.hero-robot-mover')).toHaveStyle({
      transform: `translate3d(${(800 - DEFAULT_ROBOT_MOTION_SETTINGS.robotWidth) / 2}px, 0, 0)`,
    })

    const mover = scene.querySelector<HTMLElement>('.hero-robot-mover')
    expect(mover).not.toBeNull()
    if (!mover) throw new Error('Hero robot mover was not rendered')
    expect(scene).toHaveAttribute('data-motion-phase', 'paused')
    expect(mover).toHaveAttribute('data-moving', 'false')
    const centeredTransform = mover.style.transform

    act(() => vi.advanceTimersByTime(customSettings.initialDelayMs - 1))
    expect(mover.style.transform).toBe(centeredTransform)
    expect(mover).toHaveAttribute('data-moving', 'false')

    act(() => vi.advanceTimersByTime(1))
    expect(mover.style.transform).not.toBe(centeredTransform)
    expect(mover).toHaveAttribute('data-moving', 'true')

    expect(scene).toHaveAttribute('data-motion-phase', 'moving')
    const moveDurationMs = Number.parseFloat(mover!.style.transitionDuration) * 1000

    act(() => vi.advanceTimersByTime(moveDurationMs + customSettings.motionEndBufferMs - 5))
    expect(scene).toHaveAttribute('data-motion-phase', 'moving')

    act(() => vi.advanceTimersByTime(5))
    expect(scene).toHaveAttribute('data-motion-phase', 'stop-animation')
    expect(scene.querySelector('.robot-arm-stop')).toHaveAttribute('data-active', 'true')
    expect(scene.querySelector('.robot-arm-stop')).toHaveAttribute('data-direction', 'up')
    expect(scene.querySelector('.robot-arm-stop')).toHaveStyle({
      animationDuration: `${customSettings.stopAnimationDurationMs}ms`,
    })
    const headDuration = Number(scene.getAttribute('data-head-move-duration-ms'))
    const headTarget = Number(scene.getAttribute('data-head-position'))
    expect(headTarget).toBeGreaterThanOrEqual(customSettings.headLiftHeight * 0.3)
    expect(headTarget).toBeLessThanOrEqual(customSettings.headLiftHeight)
    expect(headDuration).toBeGreaterThan(0)
    expect(
      headDuration + DEFAULT_ROBOT_MOTION_SETTINGS.headMoveEndBufferMs,
    ).toBeLessThanOrEqual(customSettings.stopAnimationDurationMs)
    expect(scene.querySelector('.robot-head-lift')).toHaveStyle({
      transitionDuration: `${headDuration}ms`,
    })
    expect(scene.querySelector('.robot-neck')).toHaveStyle({
      transitionDuration: `${headDuration}ms`,
    })
    expect(scene).toHaveAttribute('data-head-lift-height', '8')
    expect(scene.querySelector('.robot-neck')).toBeInTheDocument()
    expect(scene.querySelector('.robot-status')).toHaveClass('robot-status-color-1')

    expect(scene).toHaveAttribute('data-motion-phase', 'stop-animation')
    expect(scene).toHaveAttribute('data-head-position', String(headTarget))
    act(() => vi.advanceTimersByTime(customSettings.stopAnimationDurationMs - 1))
    expect(scene).toHaveAttribute('data-motion-phase', 'stop-animation')
    expect(scene.querySelector('.robot-arm-stop')).toHaveAttribute('data-active', 'true')
    expect(scene).toHaveAttribute('data-head-position', String(headTarget))

    act(() => vi.advanceTimersByTime(1))
    expect(scene).toHaveAttribute('data-motion-phase', 'paused')
    expect(scene).toHaveAttribute('data-head-position', String(headTarget))
    const pauseDurationMs = Number(scene.getAttribute('data-pause-duration-ms'))
    expect(pauseDurationMs).toBeGreaterThanOrEqual(DEFAULT_ROBOT_MOTION_SETTINGS.stopPauseMinMs)
    expect(pauseDurationMs).toBeLessThanOrEqual(DEFAULT_ROBOT_MOTION_SETTINGS.stopPauseMaxMs)

    act(() => vi.advanceTimersByTime(pauseDurationMs - 1))
    expect(scene).toHaveAttribute('data-motion-phase', 'paused')
    act(() => vi.advanceTimersByTime(1))
    expect(scene).toHaveAttribute('data-motion-phase', 'moving')
  })
})
