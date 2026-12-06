import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import {
  DEFAULT_ROBOT_MOTION_SETTINGS,
  type RobotMotionSettings,
  chooseRobotTarget,
  getHeadMovePlan,
  getRobotMoveDurationMs,
  getResponsiveRobotSpeedRange,
  getStopPauseDurationMs,
} from './robotMotion'
import './HeroRobot.css'

type MotionPhase = 'moving' | 'stop-animation' | 'paused'
type RobotProps = { settings?: Partial<RobotMotionSettings> }

const ROBOT_VIEWBOX_HEIGHT = 60
const ROBOT_DISPLAY_HEIGHT = 74
const ROBOT_NECK_LENGTH = 3
const EMPTY_SETTINGS: Partial<RobotMotionSettings> = {}
const HEAD_MOVE_EASING = 'cubic-bezier(0.42, 0, 0.58, 1)'

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
  )
}

export function Robot({ settings: overrides = EMPTY_SETTINGS }: RobotProps) {
  const settings = useMemo(
    () => ({ ...DEFAULT_ROBOT_MOTION_SETTINGS, ...overrides }),
    [overrides],
  )
  const sceneRef = useRef<HTMLDivElement>(null)
  const moverRef = useRef<HTMLDivElement>(null)
  const initializedRef = useRef(false)
  const startedRef = useRef(false)
  const positionRef = useRef(0)
  const headPositionRef = useRef(0)
  const [position, setPosition] = useState(0)
  const [moveDuration, setMoveDuration] = useState(5)
  const [pauseDuration, setPauseDuration] = useState(0)
  const [headPosition, setHeadPosition] = useState(0)
  const [headMoveDuration, setHeadMoveDuration] = useState(0)
  const [phase, setPhase] = useState<MotionPhase>('paused')
  const [isPaused, setIsPaused] = useState(prefersReducedMotion)
  const [statusColor, setStatusColor] = useState(0)
  const [armDirection, setArmDirection] = useState(1)

  useLayoutEffect(() => {
    let timer: number
    let active = true
    if (!sceneRef.current) return
    if (!initializedRef.current) {
      const initialPosition = Math.max(
        0,
        (sceneRef.current.clientWidth - settings.robotWidth) / 2,
      )
      positionRef.current = initialPosition
      setPosition(initialPosition)
      initializedRef.current = true
    }

    if (isPaused) {
      setPhase('paused')
      return
    }

    function startMove() {
      if (!active || !sceneRef.current) return

      const maxPosition = Math.max(0, sceneRef.current.clientWidth - settings.robotWidth)
      const current = Math.min(positionRef.current, maxPosition)
      const target = chooseRobotTarget(current, maxPosition, settings)
      const responsiveSpeed = getResponsiveRobotSpeedRange(sceneRef.current.clientWidth)
      const movementSettings = {
        ...settings,
        minSpeedPxPerSecond:
          overrides.minSpeedPxPerSecond ?? responsiveSpeed.minSpeedPxPerSecond,
        maxSpeedPxPerSecond:
          overrides.maxSpeedPxPerSecond ?? responsiveSpeed.maxSpeedPxPerSecond,
      }
      const duration =
        getRobotMoveDurationMs(Math.abs(target - current), movementSettings) / 1000

      setPhase('moving')
      startedRef.current = true
      setMoveDuration(duration)
      positionRef.current = target
      setPosition(target)

      timer = window.setTimeout(
        startStopAnimation,
        duration * 1000 + settings.motionEndBufferMs,
      )
    }

    function startStopAnimation() {
      if (!active) return

      setPhase('stop-animation')
      setArmDirection((direction) => direction * -1)
      setStatusColor((color) => (color + 1) % 3)
      const headPlan = getHeadMovePlan(headPositionRef.current, settings)
      if (headPlan) {
        setHeadMoveDuration(headPlan.durationMs)
        headPositionRef.current = headPlan.targetPosition
        setHeadPosition(headPlan.targetPosition)
      }

      timer = window.setTimeout(() => {
        if (!active) return
        setPhase('paused')
        const pause = getStopPauseDurationMs()
        setPauseDuration(pause)
        timer = window.setTimeout(startMove, pause)
      }, settings.stopAnimationDurationMs)
    }

    timer = window.setTimeout(startMove, startedRef.current ? 0 : settings.initialDelayMs)
    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [isPaused, overrides.maxSpeedPxPerSecond, overrides.minSpeedPxPerSecond, settings])

  useEffect(() => {
    const preference = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!preference) return

    const updatePreference = (event: MediaQueryListEvent) => {
      if (event.matches) setIsPaused(true)
    }
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  function toggleMotion() {
    if (!isPaused && sceneRef.current && moverRef.current) {
      const sceneLeft = sceneRef.current.getBoundingClientRect().left
      const currentX = moverRef.current.getBoundingClientRect().left - sceneLeft
      const maxPosition = Math.max(0, sceneRef.current.clientWidth - settings.robotWidth)
      const frozenPosition = Math.min(maxPosition, Math.max(0, currentX))
      positionRef.current = frozenPosition
      setPosition(frozenPosition)
    }
    setIsPaused((paused) => !paused)
  }

  const neckScale =
    1 + headPosition / (ROBOT_DISPLAY_HEIGHT / ROBOT_VIEWBOX_HEIGHT) / ROBOT_NECK_LENGTH

  return (
    <div className="hero-robot-stage" data-paused={isPaused}>
      <div
        className="hero-robot-scene"
        ref={sceneRef}
        aria-hidden="true"
        data-motion-phase={phase}
        data-stop-animation-duration-ms={settings.stopAnimationDurationMs}
        data-pause-duration-ms={pauseDuration}
        data-head-lift-height={settings.headLiftHeight}
        data-head-position={headPosition}
        data-head-move-duration-ms={headMoveDuration}
      >
        <div
          className="hero-robot-mover"
          ref={moverRef}
          data-moving={phase === 'moving'}
          style={{
            transform: `translate3d(${position}px, 0, 0)`,
            transitionDuration: `${moveDuration}s`,
            transitionTimingFunction: settings.moveEasing,
          }}
        >
          <svg className="hero-robot" viewBox="0 0 96 60" fill="none">
            <ellipse className="robot-shadow" cx="47" cy="53" rx="27" ry="3" />
            <g className="robot-treads">
              <rect x="17" y="41" width="50" height="10" rx="5" />
              <g className="robot-wheel robot-wheel-front">
                <circle cx="25" cy="46" r="3" />
                <path d="M25 43v6m-2.6-4.5 5.2 3m0-3-5.2 3" />
              </g>
              <circle className="robot-wheel-hub" cx="37" cy="46" r="2" />
              <circle className="robot-wheel-hub" cx="49" cy="46" r="2" />
              <g className="robot-wheel robot-wheel-rear">
                <circle cx="61" cy="46" r="3" />
                <path d="M61 43v6m-2.6-4.5 5.2 3m0-3-5.2 3" />
              </g>
            </g>
            <g className="robot-chassis">
              <rect x="20" y="27" width="43" height="18" rx="5" />
              <rect className="robot-panel" x="27" y="32" width="27" height="7" rx="2" />
              <circle
                className={`robot-status robot-status-color-${statusColor}`}
                cx="32"
                cy="35.5"
                r="2.2"
              />
              <circle
                className={`robot-status robot-status-second robot-status-color-${statusColor}`}
                cx="38"
                cy="35.5"
                r="2.2"
              />
              <path d="M47 35.5h4" />
            </g>
            <path
              className="robot-neck"
              d="M39 27v-3"
              style={{
                transform: `scaleY(${neckScale})`,
                transitionDuration: `${headMoveDuration}ms`,
                transitionTimingFunction: HEAD_MOVE_EASING,
              }}
            />
            <g
              className="robot-head-lift"
              style={{
                transform: `translateY(-${headPosition}px)`,
                transitionDuration: `${headMoveDuration}ms`,
                transitionTimingFunction: HEAD_MOVE_EASING,
              }}
            >
              <g className="robot-head">
                <rect x="29" y="10" width="23" height="15" rx="5" />
                <path className="robot-face" d="M33 16.5h15" />
                <circle className="robot-eye" cx="36" cy="17" r="1.7" />
                <circle className="robot-eye" cx="45" cy="17" r="1.7" />
                <path className="robot-antenna" d="M40.5 10V6" />
                <circle className="robot-antenna-tip" cx="40.5" cy="5" r="2" />
              </g>
            </g>
            <g className="robot-arm">
              <g
                className="robot-arm-stop"
                data-direction={armDirection > 0 ? 'down' : 'up'}
                data-active={phase === 'stop-animation'}
                style={{ animationDuration: `${settings.stopAnimationDurationMs}ms` }}
              >
                <circle className="robot-joint" cx="62" cy="29" r="3.5" />
                <path className="robot-arm-segment" d="m63 28 8-8" />
                <circle className="robot-joint robot-elbow" cx="71" cy="19" r="2.5" />
                <path className="robot-arm-segment robot-forearm" d="m72 18 7-5" />
                <g className="robot-gripper">
                  <path d="m79 13 3-4m-3 4 5 1" />
                </g>
              </g>
            </g>
          </svg>
        </div>
      </div>
      <button
        className="robot-motion-toggle"
        type="button"
        aria-label={`${isPaused ? 'Resume' : 'Pause'} robot animation`}
        aria-pressed={isPaused}
        onClick={toggleMotion}
      >
        {isPaused ? (
          <Play size={14} aria-hidden="true" />
        ) : (
          <Pause size={14} aria-hidden="true" />
        )}
        <span>{isPaused ? 'Resume robot' : 'Pause robot'}</span>
      </button>
    </div>
  )
}
