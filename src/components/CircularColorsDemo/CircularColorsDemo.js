'use client'
import React from 'react';
import clsx from 'clsx';
import {
  Play,
  Pause,
  RotateCcw,
} from 'react-feather';
import { LayoutGroup, motion } from 'framer-motion';
import Card from '@/components/Card';
import VisuallyHidden from '@/components/VisuallyHidden';

import styles from './CircularColorsDemo.module.css';

const COLORS = [
  { label: 'red', value: 'hsl(348deg 100% 60%)' },
  { label: 'yellow', value: 'hsl(50deg 100% 55%)' },
  { label: 'blue', value: 'hsl(235deg 100% 65%)' },
];

function CircularColorsDemo() {
  const [timeElapsed, setTimeElapsed] = React.useState(0)
  const [isPaused, setIsPaused] = React.useState(true);

  // Increase timeElapsed by 1 every second:  
  let interval;
  React.useEffect(() => {
    if (isPaused) return;
    interval = setInterval(() => {
      setTimeElapsed((prev) => prev + 1)
    }, 1000);
    return () => clearInterval(interval);
  }, [isPaused])

  // Toggle isLoading state
  const handlePause = () => {
    setIsPaused((prev) => !prev);
  }

  // Pause and reset to 0
  const handleReset = () => {
    setIsPaused(true);
    setTimeElapsed(0);
  }


  // COLORS array:
  const selectedColor = COLORS[timeElapsed % COLORS.length];

  return (
    <Card as="section" className={styles.wrapper}>
      <ul className={styles.colorsWrapper}>
        {COLORS.map((color, index) => {
          const isSelected =
            color.value === selectedColor.value;

          return (
            <li
              layout="true"
              className={styles.color}
              key={index}
            >
              {isSelected && (
                <motion.div
                  layoutId={"color-box-border"}
                  className={
                    styles.selectedColorOutline
                  }
                />
              )}
              <div

                className={clsx(
                  styles.colorBox,
                  isSelected &&
                  styles.selectedColorBox
                )}
                style={{
                  backgroundColor: color.value,
                }}
              >
                <VisuallyHidden>
                  {color.label}
                </VisuallyHidden>
              </div>
            </li>
          );
        })}
      </ul>

      <div className={styles.timeWrapper}>
        <dl className={styles.timeDisplay}>
          <dt>Time Elapsed</dt>
          <dd>{timeElapsed}</dd>
        </dl>
        <div className={styles.actions}>
          <button>
            {isPaused ? (
              <>
                <Play onClick={handlePause} />
                <VisuallyHidden>Play</VisuallyHidden>
              </>
            ) : (
              <>
                <Pause onClick={handlePause} />
                <VisuallyHidden>Pause</VisuallyHidden>
              </>
            )}
          </button>
          <button>
            <RotateCcw onClick={handleReset} />
            <VisuallyHidden>Reset</VisuallyHidden>
          </button>
        </div>
      </div>
    </Card>
  );
}

export default CircularColorsDemo;
