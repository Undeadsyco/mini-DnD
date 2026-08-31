import { diagonal, directionRadians, directions, MovementTypes, orthagonal, species } from "../../types";

export const getDirections: Record<MovementTypes, Function> = {
  "octilinear": (radians: number): directions => {
    if (radians === 0) return "right"
    else if (radians === directionRadians["down_right"]) return "down_right"
    else if (radians === directionRadians["down"]) return "down"
    else if (radians === directionRadians["down_left"]) return "down_left"
    else if (radians === directionRadians["left"]) return "left"
    else if (radians === directionRadians["up_left"]) return "up_left"
    else if (radians === directionRadians["up"]) return "up"
    else return "up_right"
  },
  "diagonal": (radians: number): diagonal => {
    if (radians === directionRadians["up_left"]) return "up_left";
    else if (radians < directionRadians["right"]) return "up_right"
    else if (radians <= directionRadians["down"]) return "down_right";
    else return "down_left";
  },
  "orthagonal": (radians: number): orthagonal => {
    if (radians >= directionRadians["up_left"] && radians <= directionRadians["up_right"]) return "up";
    else if (radians >= directionRadians["up_right"] && radians <= directionRadians["down_right"]) return "right";
    else if (radians > directionRadians["down_right"] && radians < directionRadians["down_left"]) return "down";
    else return "left";
  }
}

export const mapDirVariants = (callback: (direction: directions) => void, type?: ("diagonal" | "orthagonal")) => {
  if (type === "diagonal") (["down_right", "down_left", "up_right", "up_left"] as diagonal[]).forEach((direction) => callback(direction));
  else if (type === "orthagonal") (["down", "left", "right", "up"] as orthagonal[]).forEach((direction) => callback(direction));
  else (["down_right", "down_left", "up_right", "up_left", "down", "left", "right", "up"] as diagonal[]).forEach((direction) => callback(direction));
}

export const mapSpeciesVariants = (callback: (species: species) => void) => {
  (["dwarf", "elf", "goblin", "halfling", "human", "orc"] as species[]).forEach((species) => callback(species))
}