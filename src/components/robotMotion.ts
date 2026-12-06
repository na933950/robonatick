export interface RobotMotionSettings {
  /** Slowest randomized travel speed, in pixels per second. */
  minSpeedPxPerSecond: number
  /** Fastest randomized travel speed, in pixels per second. */
  maxSpeedPxPerSecond: number
  /** Easing curve used for robot travel; symmetric curves accelerate/decelerate evenly. */
  moveEasing: string
  /** Multiplier accounting for acceleration and deceleration in travel time. */
  easingDurationFactor: number
  /** Extra time after reaching a destination before the stop animation begins. */
  motionEndBufferMs: number
  /** Shortest randomized pause after the stop animation completes. */
  stopPauseMinMs: number
  /** Longest randomized pause after the stop animation completes. */
  stopPauseMaxMs: number
  /** Duration of each stop animation, in milliseconds. */
  stopAnimationDurationMs: number
  /** Maximum head travel from its lowest position, in rendered CSS pixels. */
  headLiftHeight: number
  /** Probability that a stop triggers one head movement, from 0 to 1. */
  headMoveProbability: number
  /** Fraction of the stop duration used for a full-range head movement. */
  headMoveDurationFraction: number
  /** Visual scheduling margin, in milliseconds, before the stop animation ends. */
  headMoveEndBufferMs: number
  /** Initial wait before the robot starts moving, in milliseconds. */
  initialDelayMs: number
  /** Minimum duration for a movement, in milliseconds. */
  minimumMoveDurationMs: number
  /** Robot width, in pixels, used to constrain travel within its scene. */
  robotWidth: number
  /** Minimum distance between consecutive stop positions, in pixels. */
  minimumTravelDistance: number
}

export const DEFAULT_ROBOT_MOTION_SETTINGS: RobotMotionSettings = {
  // Slowest travel speed in the wide-screen tier; responsive tiers apply unless overridden.
  minSpeedPxPerSecond: 140,
  // Fastest travel speed in the wide-screen tier; responsive tiers apply unless overridden.
  maxSpeedPxPerSecond: 210,
  // Symmetric curve for matched acceleration and deceleration.
  moveEasing: 'cubic-bezier(0.3, 0, 0.7, 1)',
  // Travel-time multiplier to account for easing.
  easingDurationFactor: 1.6,
  // Buffer after travel stops and before stop choreography starts.
  motionEndBufferMs: 50,
  // Minimum idle time after stop choreography completes.
  stopPauseMinMs: 400,
  // Maximum idle time after stop choreography completes.
  stopPauseMaxMs: 1200,
  // Duration of the arm stop animation.
  stopAnimationDurationMs: 2400,
  // Maximum head travel in pixels; 6px is half the head's displayed height.
  headLiftHeight: 6,
  // Chance that a stop includes one head movement.
  headMoveProbability: 0.5,
  // Fraction of the stop duration used for a full-range head movement.
  headMoveDurationFraction: 0.28,
  // Margin for browser frame timing so the head settles before the stop ends.
  headMoveEndBufferMs: 50,
  // Delay before the first movement begins.
  initialDelayMs: 1200,
  // Lower bound for short travel durations.
  minimumMoveDurationMs: 900,
  // SVG robot width in rendered pixels.
  robotWidth: 108,
  // Minimum separation between randomly selected stop positions.
  minimumTravelDistance: 150,
}

export interface RobotSpeedRange {
  minSpeedPxPerSecond: number
  maxSpeedPxPerSecond: number
}

export function getResponsiveRobotSpeedRange(sceneWidth: number): RobotSpeedRange {
  if (sceneWidth <= 480) {
    return { minSpeedPxPerSecond: 65, maxSpeedPxPerSecond: 105 }
  }
  if (sceneWidth <= 768) {
    return { minSpeedPxPerSecond: 95, maxSpeedPxPerSecond: 155 }
  }
  return { minSpeedPxPerSecond: 140, maxSpeedPxPerSecond: 210 }
}

export const MIN_ARM_ROTATION_DEGREES = -35
export const MAX_ARM_ROTATION_DEGREES = 75

const ARM_PIVOT = { x: 62, y: 29 }
const ROBOT_BODY = { left: 20, right: 63, top: 27, bottom: 45 }
const ROBOT_FLOOR_Y = 52
const ARM_MOUNT_CLEARANCE = 5
const ARM_POINTS = [
  { x: 62, y: 29 },
  { x: 71, y: 20 },
  { x: 79, y: 13 },
  { x: 82, y: 9 },
  { x: 84, y: 14 },
] as const

export function chooseRobotTarget(
  current: number,
  maxPosition: number,
  settings: RobotMotionSettings = DEFAULT_ROBOT_MOTION_SETTINGS,
  random: () => number = Math.random,
): number {
  const max = Math.max(0, maxPosition)
  const start = Math.min(Math.max(0, current), max)
  const minDistance = Math.min(settings.minimumTravelDistance, max * 0.3)
  const leftEnd = Math.max(0, start - minDistance)
  const rightStart = Math.min(max, start + minDistance)
  const leftSpace = leftEnd
  const rightSpace = max - rightStart
  const totalSpace = leftSpace + rightSpace
  if (totalSpace <= 0) return start

  const pick = random() * totalSpace
  if (pick < leftSpace) return random() * leftEnd
  return rightStart + random() * rightSpace
}

export function getRobotMoveDurationMs(
  distance: number,
  settings: RobotMotionSettings = DEFAULT_ROBOT_MOTION_SETTINGS,
  random: () => number = Math.random,
): number {
  const speed =
    settings.minSpeedPxPerSecond +
    random() * (settings.maxSpeedPxPerSecond - settings.minSpeedPxPerSecond)
  return Math.max(
    settings.minimumMoveDurationMs,
    (Math.max(0, distance) / speed) * settings.easingDurationFactor * 1000,
  )
}

export function getStopPauseDurationMs(
  settings: RobotMotionSettings = DEFAULT_ROBOT_MOTION_SETTINGS,
  random: () => number = Math.random,
): number {
  return (
    settings.stopPauseMinMs +
    Math.floor(random() * (settings.stopPauseMaxMs - settings.stopPauseMinMs + 1))
  )
}

export interface HeadMovePlan {
  targetPosition: number
  durationMs: number
}

export function chooseHeadTargetPosition(
  currentPosition: number,
  maxPosition: number,
  random: () => number = Math.random,
): number | null {
  const max = Math.max(0, maxPosition)
  const current = Math.min(Math.max(0, currentPosition), max)
  const minimumDistance = max * 0.3
  const lowerEnd = Math.max(0, current - minimumDistance)
  const upperStart = Math.min(max, current + minimumDistance)
  const lowerSpace = lowerEnd
  const upperSpace = max - upperStart
  const totalSpace = lowerSpace + upperSpace
  if (totalSpace <= 0) return null

  const pick = random() * totalSpace
  if (pick < lowerSpace) return random() * lowerEnd
  return upperStart + random() * upperSpace
}

export function getHeadMovePlan(
  currentPosition: number,
  settings: RobotMotionSettings = DEFAULT_ROBOT_MOTION_SETTINGS,
  random: () => number = Math.random,
): HeadMovePlan | null {
  if (random() >= settings.headMoveProbability) return null

  const targetPosition = chooseHeadTargetPosition(
    currentPosition,
    settings.headLiftHeight,
    random,
  )
  if (targetPosition === null) return null

  const range = Math.max(0, settings.headLiftHeight)
  const distance = Math.abs(targetPosition - currentPosition)
  const rawDuration =
    range === 0
      ? 0
      : (distance / range) *
        settings.stopAnimationDurationMs *
        settings.headMoveDurationFraction
  const durationMs = Math.min(
    Math.max(1, settings.stopAnimationDurationMs - settings.headMoveEndBufferMs),
    Math.max(1, Math.round(rawDuration)),
  )
  return { targetPosition, durationMs }
}

function rotatePoint(point: { x: number; y: number }, angle: number) {
  const radians = (angle * Math.PI) / 180
  const x = point.x - ARM_PIVOT.x
  const y = point.y - ARM_PIVOT.y
  return {
    x: ARM_PIVOT.x + x * Math.cos(radians) - y * Math.sin(radians),
    y: ARM_PIVOT.y + x * Math.sin(radians) + y * Math.cos(radians),
  }
}

export function isArmPoseSafe(angle: number): boolean {
  const points = ARM_POINTS.map((point) => rotatePoint(point, angle))
  for (let segment = 0; segment < points.length - 1; segment += 1) {
    const start = points[segment]!
    const end = points[segment + 1]!
    for (let step = 0; step <= 20; step += 1) {
      const progress = step / 20
      const point = {
        x: start.x + (end.x - start.x) * progress,
        y: start.y + (end.y - start.y) * progress,
      }
      const distanceFromMount = Math.hypot(point.x - ARM_PIVOT.x, point.y - ARM_PIVOT.y)
      const intersectsRobotBody =
        distanceFromMount > ARM_MOUNT_CLEARANCE &&
        point.x >= ROBOT_BODY.left &&
        point.x <= ROBOT_BODY.right &&
        point.y >= ROBOT_BODY.top &&
        point.y <= ROBOT_BODY.bottom
      if (intersectsRobotBody || point.y > ROBOT_FLOOR_Y) return false
    }
  }
  return true
}
