export type MovementTypes = ("octilinear" | "orthagonal" | "diagonal")
export type short = ("dwarf" | "goblin" | "halfling");
export type species = (short | "elf" | "human" | "orc");

export type AnimationCallback = (
  anim: Phaser.Animations.Animation, 
  frame: Phaser.Animations.AnimationFrame, 
  sprite: Phaser.GameObjects.Sprite
) => void;

export const isShort = (species: species): species is short => {
  return (species === "dwarf" || species === "goblin" || species === "halfling")
}

export type diagonal = ("up_right" | "down_right" | "down_left" | "up_left");
export type orthagonal = ("up" | "right" | "down" | "left");
export type directions = (orthagonal | diagonal);
export type directional<T extends any> = Record<directions, T>

export const isDiagonal = (direction: directions): direction is diagonal => {
  return (direction === "down_left" || direction === "down_right" || direction === "up_left" || direction === "up_right")
}
export const isOrthagonal = (direction: directions): direction is orthagonal => {
  return (direction === "down" || direction === "right" || direction === "left" || direction === "up")
}

export const directionRadians: Record<directions, number> = {
  "right": 0,
  "down_right": parseFloat((Math.PI * 0.25).toPrecision(3)),
  "down": parseFloat((Math.PI * 0.5).toPrecision(3)),
  "down_left": parseFloat((Math.PI * 0.75).toPrecision(3)),
  "left": parseFloat(Math.PI.toPrecision(3)),
  "up_left": -parseFloat((Math.PI * 0.75).toPrecision(3)),
  "up": -parseFloat((Math.PI * 0.5).toPrecision(3)),
  "up_right": -parseFloat((Math.PI * 0.25).toPrecision(3)),
} as const;

export const directionVelocities: Record<directions, { x: number, y: number }> = {
  right: { x: Math.cos(0), y: Math.sin(0) },
  down_right: { x: Math.cos(directionRadians["down_right"]), y: Math.sin(directionRadians["down_right"]) },
  down: { x: Math.cos(directionRadians["down"]), y: Math.sin(directionRadians["down"]) },
  down_left: { x: Math.cos(directionRadians["down_left"]), y: Math.sin(directionRadians["down_left"]) },
  left: { x: Math.cos(directionRadians["left"]), y: Math.sin(directionRadians["left"]) },
  up_left: { x: Math.cos(directionRadians["up_left"]), y: Math.sin(directionRadians["up_left"]) },
  up: { x: Math.cos(directionRadians["up"]), y: Math.sin(directionRadians["up"]) },
  up_right: { x: Math.cos(directionRadians["up_right"]), y: Math.sin(directionRadians["up_right"]) },
}