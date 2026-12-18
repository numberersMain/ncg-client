import { type CardIdentity, type CardIdentityWithAmount } from "./card";
import { Entity } from "./entity";

export type DeckZone = "main" | "side" | "cmdr" | "cmp";

export class Deck extends Entity {

  name:string = "NOT FILLED YET";
  mainboard:CardIdentityWithAmount[] = [];
  sideboard:CardIdentityWithAmount[] = [];
  commanders:CardIdentityWithAmount[] = [];
  companions:CardIdentityWithAmount[] = [];

  constructor(name:string, id?:string) {
    super(id);
    this.name = name;
  }
}