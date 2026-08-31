declare namespace Mini {
  namespace GameObjects {
    namespace Humanoids {
      type species = ("dwarf" | "elf" | "goblin" | "halfling" | "human" | "orc");
      namespace Player {
        type weapon<T extends ("shot" | "slash" | "swing" | "thrust" | "twohanded")> = {
          type: T;
          variant: T extends "shot" ? ("bow" | "crossbow" | "slingshot") :
            T extends "slash" ? ("axe" | "dagger" | "sword") : 
            T extends "swing" ? ("whip" | "flail") : 
            T extends "thrust" ? ("pitchfork" | "spear") : 
            ("longsword" | "waraxe")
        };
      }
    }
  }
}